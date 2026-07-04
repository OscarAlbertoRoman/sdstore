"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  if (!siteConfig.whatsappNumero) return null;

  const mensaje = encodeURIComponent(`Hola, tengo una consulta sobre ${siteConfig.nombre}.`);

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumero}?text=${mensaje}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-7" fill="currentColor" />
    </a>
  );
}
