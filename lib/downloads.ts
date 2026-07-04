import type { DescargaToken, OrdenItem } from "@/lib/types";

const EXPIRY_DAYS = 7;
const MAX_USES = 5;

export function crearTokensDescarga(items: OrdenItem[]): DescargaToken[] {
  const expiraEn = new Date();
  expiraEn.setDate(expiraEn.getDate() + EXPIRY_DAYS);

  return items.map((item) => ({
    token: crypto.randomUUID(),
    productId: item.productId,
    expiraEn: expiraEn.toISOString(),
    usosMaximos: MAX_USES,
    usosRealizados: 0,
  }));
}

export function tokenEsValido(descarga: DescargaToken): boolean {
  if (new Date(descarga.expiraEn) < new Date()) return false;
  if (descarga.usosRealizados >= descarga.usosMaximos) return false;
  return true;
}
