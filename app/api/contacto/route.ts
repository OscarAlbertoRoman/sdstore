import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { addMensajeContacto } from "@/lib/data/site-content";
import { enviarNotificacionContacto } from "@/lib/email/resend";
import { getClientIp, rateLimit, sanitizeText } from "@/lib/security";

const schema = z.object({
  nombre: z.string().min(2).max(100),
  email: z.string().email(),
  mensaje: z.string().min(10).max(2000),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  if (!rateLimit(`contacto:${getClientIp(req)}`, 5, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Revisá los datos del formulario." }, { status: 400 });
  }

  const nombre = sanitizeText(parsed.data.nombre, 100);
  const mensaje = sanitizeText(parsed.data.mensaje);

  await addMensajeContacto({
    id: crypto.randomUUID(),
    nombre,
    email: parsed.data.email,
    mensaje,
    createdAt: new Date().toISOString(),
  });

  await enviarNotificacionContacto({ nombre, email: parsed.data.email, mensaje }).catch((err) =>
    console.error("Error enviando notificación de contacto", err)
  );

  return NextResponse.json({ ok: true });
});
