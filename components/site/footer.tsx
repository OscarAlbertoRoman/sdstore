import Link from "next/link";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/site/social-icons";
import { siteConfig } from "@/lib/site-config";

export function Footer({ categorias }: { categorias: string[] }) {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground text-sm font-bold">
                {siteConfig.nombre.slice(0, 1)}
              </span>
              <span className="text-lg">{siteConfig.nombre}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">{siteConfig.descripcion}</p>
            <div className="mt-6 max-w-sm">
              <NewsletterForm />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Enlaces rápidos</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/productos" className="hover:text-foreground">Productos</Link></li>
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/contacto" className="hover:text-foreground">Contacto</Link></li>
              <li><Link href="/favoritos" className="hover:text-foreground">Favoritos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Categorías</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {categorias.slice(0, 6).map((categoria) => (
                <li key={categoria}>
                  <Link href={`/categorias/${encodeURIComponent(categoria.toLowerCase())}`} className="hover:text-foreground">
                    {categoria}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/legal/terminos" className="hover:text-foreground">Términos y condiciones</Link></li>
              <li><Link href="/legal/privacidad" className="hover:text-foreground">Política de privacidad</Link></li>
              <li><Link href="/legal/reembolsos" className="hover:text-foreground">Política de reembolsos</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.nombre}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-3">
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
      </div>
    </footer>
  );
}
