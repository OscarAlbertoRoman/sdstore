import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { createReview } from "@/lib/data/reviews";
import { getProductById } from "@/lib/data/products";
import { getClientIp, rateLimit, sanitizeText } from "@/lib/security";

const schema = z.object({
  productId: z.string().min(1),
  autorNombre: z.string().min(2).max(80),
  puntuacion: z.number().min(1).max(5),
  comentario: z.string().min(5).max(1000),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  if (!rateLimit(`reviews:${getClientIp(req)}`, 5, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const producto = await getProductById(parsed.data.productId);
  if (!producto) {
    return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 });
  }

  await createReview({
    id: crypto.randomUUID(),
    productId: parsed.data.productId,
    autorNombre: sanitizeText(parsed.data.autorNombre, 80),
    puntuacion: parsed.data.puntuacion,
    comentario: sanitizeText(parsed.data.comentario),
    aprobado: false,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
});
