import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/site/social-icons";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Escribinos tus dudas sobre los productos de ${siteConfig.nombre}.`,
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Hablemos</h1>
          <p className="mt-3 text-muted-foreground">
            ¿Tenés dudas sobre un producto, un problema con tu descarga o una idea para proponernos? Escribinos.
          </p>

          <div className="mt-8 flex flex-col gap-4 text-sm">
            {siteConfig.whatsappNumero && (
              <a
                href={`https://wa.me/${siteConfig.whatsappNumero}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground"
              >
                <MessageCircle className="size-5" />
                WhatsApp
              </a>
            )}
            <a href="mailto:hola@tudominio.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
              <Mail className="size-5" />
              hola@tudominio.com
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            <a href={siteConfig.redes.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-foreground">
              <InstagramIcon className="size-5" />
            </a>
            <a href={siteConfig.redes.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground">
              <LinkedinIcon className="size-5" />
            </a>
            <a href={siteConfig.redes.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="text-muted-foreground hover:text-foreground">
              <YoutubeIcon className="size-5" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 p-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
