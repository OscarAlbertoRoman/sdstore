import { readCollection, writeCollection } from "@/lib/storage";
import type { Cupon } from "@/lib/types";

const COLLECTION = "coupons";

export async function getAllCoupons(): Promise<Cupon[]> {
  return readCollection<Cupon[]>(COLLECTION, []);
}

export async function getCouponByCode(codigo: string): Promise<Cupon | null> {
  const coupons = await getAllCoupons();
  return coupons.find((c) => c.codigo.toLowerCase() === codigo.toLowerCase()) ?? null;
}

export function isCouponValid(cupon: Cupon): boolean {
  if (!cupon.activo) return false;
  if (cupon.fechaExpiracion && new Date(cupon.fechaExpiracion) < new Date()) return false;
  if (cupon.usosMaximos != null && cupon.usosRealizados >= cupon.usosMaximos) return false;
  return true;
}

export function calcularDescuento(cupon: Cupon, subtotal: number): number {
  if (cupon.tipo === "porcentaje") return Math.round(subtotal * (cupon.valor / 100));
  return Math.min(cupon.valor, subtotal);
}

export async function createCoupon(cupon: Cupon): Promise<void> {
  const coupons = await getAllCoupons();
  coupons.push(cupon);
  await writeCollection(COLLECTION, coupons);
}

export async function updateCoupon(id: string, patch: Partial<Cupon>): Promise<Cupon | null> {
  const coupons = await getAllCoupons();
  const index = coupons.findIndex((c) => c.id === id);
  if (index === -1) return null;
  coupons[index] = { ...coupons[index], ...patch };
  await writeCollection(COLLECTION, coupons);
  return coupons[index];
}

export async function deleteCoupon(id: string): Promise<void> {
  const coupons = await getAllCoupons();
  await writeCollection(COLLECTION, coupons.filter((c) => c.id !== id));
}

export async function registerCouponUse(codigo: string): Promise<void> {
  const coupons = await getAllCoupons();
  const cupon = coupons.find((c) => c.codigo.toLowerCase() === codigo.toLowerCase());
  if (!cupon) return;
  cupon.usosRealizados += 1;
  await writeCollection(COLLECTION, coupons);
}
