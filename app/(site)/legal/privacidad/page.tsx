import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Política de privacidad de ${siteConfig.nombre}.`,
};

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Política de privacidad</h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <h2>Qué datos recopilamos</h2>
        <p>
          Recopilamos tu nombre y email cuando completás una compra, te suscribís al newsletter o nos escribís por
          el formulario de contacto. Durante el pago, Mercado Pago procesa los datos de tu método de pago; nosotros
          nunca accedemos a esa información.
        </p>
        <h2>Para qué usamos tus datos</h2>
        <ul>
          <li>Enviarte el enlace de descarga de tu compra.</li>
          <li>Responder tus consultas de soporte.</li>
          <li>Enviarte novedades, solo si te suscribiste voluntariamente al newsletter.</li>
        </ul>
        <h2>Con quién compartimos tus datos</h2>
        <p>
          No vendemos ni compartimos tus datos con terceros, salvo los proveedores necesarios para operar el
          servicio: Mercado Pago (pagos), Resend (envío de emails) y Google Drive (almacenamiento de archivos).
        </p>
        <h2>Tus derechos</h2>
        <p>
          Podés solicitar la eliminación de tus datos personales en cualquier momento escribiéndonos por el
          formulario de contacto.
        </p>
      </div>
    </div>
  );
}
