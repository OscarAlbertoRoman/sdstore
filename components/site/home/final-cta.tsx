import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-8 py-16 text-center text-brand-foreground sm:px-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Empezá a trabajar más rápido hoy
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-brand-foreground/85">
          Sumate a quienes ya usan los productos de {siteConfig.nombre} para ahorrar horas de trabajo cada semana.
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="mt-8 h-11 px-6"
          nativeButton={false}
          render={<Link href="/productos" />}
        >
          Ver productos
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  );
}
