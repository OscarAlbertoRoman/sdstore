import { readCollection, writeCollection } from "@/lib/storage";
import type { MensajeContacto, PreguntaFrecuente, SuscriptorNewsletter, Testimonio } from "@/lib/types";

export async function getTestimonios(): Promise<Testimonio[]> {
  return readCollection<Testimonio[]>("testimonials", []);
}

export async function getPreguntasFrecuentes(): Promise<PreguntaFrecuente[]> {
  return readCollection<PreguntaFrecuente[]>("faq", []);
}

export async function addSuscriptorNewsletter(email: string): Promise<void> {
  const suscriptores = await readCollection<SuscriptorNewsletter[]>("newsletter", []);
  if (suscriptores.some((s) => s.email.toLowerCase() === email.toLowerCase())) return;
  suscriptores.push({ email, createdAt: new Date().toISOString() });
  await writeCollection("newsletter", suscriptores);
}

export async function addMensajeContacto(mensaje: MensajeContacto): Promise<void> {
  const mensajes = await readCollection<MensajeContacto[]>("contact-messages", []);
  mensajes.push(mensaje);
  await writeCollection("contact-messages", mensajes);
}
