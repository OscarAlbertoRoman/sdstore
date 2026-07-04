"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-brand/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-full border border-border/60 bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground"
        >
          Entrega inmediata · Pago seguro con Mercado Pago
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
        >
          Productos digitales que aceleran tu trabajo
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground text-balance"
        >
          Plantillas, prompts de IA, kits de diseño y automatizaciones listas para descargar y usar hoy mismo,
          creadas por {siteConfig.nombre}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Button size="lg" className="h-11 px-6" nativeButton={false} render={<Link href="/productos" />}>
            Ver productos
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 px-6"
            nativeButton={false}
            render={<Link href="#beneficios" />}
          >
            Más información
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
