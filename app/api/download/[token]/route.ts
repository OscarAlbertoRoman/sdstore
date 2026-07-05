import { Readable } from "node:stream";
import { NextRequest, NextResponse } from "next/server";
import { withErrorHandling } from "@/lib/api-utils";
import { tokenEsValido } from "@/lib/downloads";
import { findDownloadToken, registerDownloadUse } from "@/lib/data/orders";
import { getProductById } from "@/lib/data/products";
import { obtenerArchivoDrive } from "@/lib/google-drive";
import { getClientIp, rateLimit } from "@/lib/security";

interface RouteParams {
  params: Promise<{ token: string }>;
}

export const GET = withErrorHandling(async (req: NextRequest, { params }: RouteParams) => {
  if (!rateLimit(`download:${getClientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const { token } = await params;
  const resultado = await findDownloadToken(token);
  if (!resultado) {
    return NextResponse.json({ error: "Enlace de descarga inválido." }, { status: 404 });
  }

  const { orden, descarga } = resultado;
  if (orden.estado !== "approved") {
    return NextResponse.json({ error: "Esta orden todavía no fue aprobada." }, { status: 403 });
  }
  if (!tokenEsValido(descarga)) {
    return NextResponse.json({ error: "El enlace de descarga venció o alcanzó el límite de usos." }, { status: 410 });
  }

  const producto = await getProductById(descarga.productId);
  if (!producto) {
    return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 });
  }

  try {
    const archivo = await obtenerArchivoDrive(producto.archivoGoogleDriveId);
    await registerDownloadUse(orden.id, token);

    const webStream = Readable.toWeb(archivo.stream) as ReadableStream;

    return new NextResponse(webStream, {
      headers: {
        "Content-Type": archivo.mimeType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(archivo.nombre)}"`,
        ...(archivo.tamanio ? { "Content-Length": archivo.tamanio } : {}),
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Error descargando archivo de Drive", err);
    return NextResponse.json({ error: "No se pudo generar la descarga. Contactanos por soporte." }, { status: 502 });
  }
});
