import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de reembolsos",
  description: `Política de reembolsos de ${siteConfig.nombre}.`,
};

export default function ReembolsosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Política de reembolsos</h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p>
          Por tratarse de productos digitales de entrega inmediata, no se aceptan devoluciones ni reembolsos una
          vez generado el enlace de descarga, salvo en los siguientes casos:
        </p>
        <ul>
          <li>El archivo entregado está dañado, incompleto o no corresponde al producto comprado.</li>
          <li>Se realizó un cobro duplicado por error del sistema.</li>
          <li>El enlace de descarga nunca llegó a generarse por un problema técnico de nuestra parte.</li>
        </ul>
        <p>
          Si te encontrás en alguna de estas situaciones, escribinos por el formulario de contacto dentro de los
          7 días posteriores a la compra, indicando tu número de orden.
        </p>
      </div>
    </div>
  );
}
