import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Términos y condiciones de uso de ${siteConfig.nombre}.`,
};

export default function TerminosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Términos y condiciones</h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p>
          Al comprar en {siteConfig.nombre} aceptás los siguientes términos. Te recomendamos leerlos con atención
          antes de completar una compra.
        </p>
        <h2>1. Productos digitales</h2>
        <p>
          Todos los productos ofrecidos son archivos digitales de entrega inmediata. No se realizan envíos físicos
          de ningún tipo.
        </p>
        <h2>2. Licencia de uso</h2>
        <p>
          Al comprar un producto, obtenés una licencia de uso personal o comercial (según se indique en la
          página de cada producto) para vos o tu empresa. No está permitida la reventa o redistribución de los
          archivos originales.
        </p>
        <h2>3. Pagos</h2>
        <p>
          Los pagos se procesan a través de Mercado Pago. {siteConfig.nombre} no almacena datos de tarjetas ni
          información financiera sensible.
        </p>
        <h2>4. Disponibilidad de descargas</h2>
        <p>
          Los enlaces de descarga tienen una vigencia limitada por motivos de seguridad. Si tu enlace vence,
          podés solicitar uno nuevo contactándonos.
        </p>
      </div>
    </div>
  );
}
