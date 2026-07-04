import { Resend } from "resend";
import { PurchaseConfirmationEmail } from "@/lib/email/purchase-confirmation";
import { siteConfig } from "@/lib/site-config";
import type { Orden } from "@/lib/types";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export async function enviarEmailConfirmacionCompra(
  orden: Orden,
  enlacesDescarga: { nombre: string; url: string }[]
) {
  const resend = getResendClient();
  if (!resend) {
    console.warn("RESEND_API_KEY no configurado: se omite el envío del email de confirmación.");
    return;
  }

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || `${siteConfig.nombre} <ventas@resend.dev>`,
    to: orden.clienteEmail,
    subject: `Tu compra en ${siteConfig.nombre} fue aprobada`,
    react: PurchaseConfirmationEmail({ orden, enlacesDescarga }),
  });
}

export async function enviarNotificacionContacto(mensaje: { nombre: string; email: string; mensaje: string }) {
  const resend = getResendClient();
  const destino = process.env.RESEND_FROM_EMAIL;
  if (!resend || !destino) return;

  await resend.emails.send({
    from: destino,
    to: destino,
    replyTo: mensaje.email,
    subject: `Nuevo mensaje de contacto de ${mensaje.nombre}`,
    text: `${mensaje.mensaje}\n\nDe: ${mensaje.nombre} <${mensaje.email}>`,
  });
}
