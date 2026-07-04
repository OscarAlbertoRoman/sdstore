import { siteConfig } from "@/lib/site-config";

/**
 * `monto` está en unidades enteras de la moneda (igual que espera la API de
 * Mercado Pago, que no usa centavos como Stripe), no en centavos.
 */
export function formatPrice(monto: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: siteConfig.moneda,
    maximumFractionDigits: 0,
  }).format(monto);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("es-AR", { dateStyle: "long" }).format(new Date(iso));
}
