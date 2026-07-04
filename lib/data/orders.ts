import { readCollection, writeCollection } from "@/lib/storage";
import type { DescargaToken, Orden } from "@/lib/types";

const COLLECTION = "orders";

export async function getAllOrders(): Promise<Orden[]> {
  return readCollection<Orden[]>(COLLECTION, []);
}

export async function getOrderById(id: string): Promise<Orden | null> {
  const orders = await getAllOrders();
  return orders.find((o) => o.id === id) ?? null;
}

export async function getOrderByPreferenceId(preferenceId: string): Promise<Orden | null> {
  const orders = await getAllOrders();
  return orders.find((o) => o.mercadoPagoPreferenceId === preferenceId) ?? null;
}

export async function createOrder(order: Orden): Promise<void> {
  const orders = await getAllOrders();
  orders.push(order);
  await writeCollection(COLLECTION, orders);
}

export async function updateOrder(id: string, patch: Partial<Orden>): Promise<Orden | null> {
  const orders = await getAllOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;
  orders[index] = { ...orders[index], ...patch, updatedAt: new Date().toISOString() };
  await writeCollection(COLLECTION, orders);
  return orders[index];
}

export async function findDownloadToken(token: string): Promise<{ orden: Orden; descarga: DescargaToken } | null> {
  const orders = await getAllOrders();
  for (const orden of orders) {
    const descarga = orden.descargas.find((d) => d.token === token);
    if (descarga) return { orden, descarga };
  }
  return null;
}

export async function registerDownloadUse(ordenId: string, token: string): Promise<void> {
  const orders = await getAllOrders();
  const orden = orders.find((o) => o.id === ordenId);
  if (!orden) return;
  const descarga = orden.descargas.find((d) => d.token === token);
  if (!descarga) return;
  descarga.usosRealizados += 1;
  await writeCollection(COLLECTION, orders);
}

export async function getSalesStats() {
  const orders = await getAllOrders();
  const aprobadas = orders.filter((o) => o.estado === "approved");
  const totalVentas = aprobadas.reduce((sum, o) => sum + o.total, 0);
  const ventasPorProducto = new Map<string, number>();
  for (const orden of aprobadas) {
    for (const item of orden.items) {
      ventasPorProducto.set(item.productId, (ventasPorProducto.get(item.productId) ?? 0) + item.cantidad);
    }
  }
  return {
    totalOrdenes: orders.length,
    ordenesAprobadas: aprobadas.length,
    totalVentas,
    ventasPorProducto,
  };
}
