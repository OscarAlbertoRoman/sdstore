import { Star } from "lucide-react";
import { getTestimonios } from "@/lib/data/site-content";

export async function Testimonials() {
  const testimonios = await getTestimonios();
  if (testimonios.length === 0) return null;

  return (
    <section className="bg-muted/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Lo que dicen nuestros clientes</h2>
          <p className="mt-2 text-muted-foreground">Personas reales, resultados reales.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonios.map((testimonio) => (
            <figure key={testimonio.id} className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < Math.round(testimonio.puntuacion)
                        ? "size-4 fill-amber-400 text-amber-400"
                        : "size-4 text-muted-foreground/30"
                    }
                  />
                ))}
              </div>
              <blockquote className="text-sm text-foreground/90">“{testimonio.contenido}”</blockquote>
              <figcaption className="mt-auto text-sm">
                <span className="font-medium">{testimonio.autorNombre}</span>
                {testimonio.autorCargo && (
                  <span className="text-muted-foreground"> · {testimonio.autorCargo}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
