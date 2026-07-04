"use client";

import { motion } from "framer-motion";
import { Download, RefreshCw, ShieldCheck, Headset } from "lucide-react";

const beneficios = [
  {
    icon: Download,
    titulo: "Entrega inmediata",
    descripcion: "Apenas se confirma el pago, recibís el enlace de descarga por email y en la web.",
  },
  {
    icon: ShieldCheck,
    titulo: "Pago 100% seguro",
    descripcion: "Todas las compras se procesan con Mercado Pago, sin que veamos tus datos de tarjeta.",
  },
  {
    icon: RefreshCw,
    titulo: "Actualizaciones incluidas",
    descripcion: "Si el producto se actualiza, tu enlace de descarga siempre te da la última versión.",
  },
  {
    icon: Headset,
    titulo: "Soporte directo",
    descripcion: "¿Alguna duda con tu compra? Escribinos por WhatsApp o email y te respondemos rápido.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {beneficios.map((beneficio, index) => (
          <motion.div
            key={beneficio.titulo}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="flex flex-col items-start gap-3 rounded-2xl border border-border/60 p-6"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <beneficio.icon className="size-5" />
            </span>
            <h3 className="font-semibold">{beneficio.titulo}</h3>
            <p className="text-sm text-muted-foreground">{beneficio.descripcion}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
