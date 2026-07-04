import { readCollection, writeCollection } from "@/lib/storage";
import type { Cliente } from "@/lib/types";

const COLLECTION = "customers";

export async function getAllCustomers(): Promise<Cliente[]> {
  return readCollection<Cliente[]>(COLLECTION, []);
}

export async function getCustomerByEmail(email: string): Promise<Cliente | null> {
  const customers = await getAllCustomers();
  return customers.find((c) => c.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function upsertCustomerAfterPurchase(params: {
  email: string;
  nombre: string;
  ordenId: string;
  montoOrden: number;
}): Promise<Cliente> {
  const customers = await getAllCustomers();
  const index = customers.findIndex((c) => c.email.toLowerCase() === params.email.toLowerCase());

  if (index === -1) {
    const nuevo: Cliente = {
      id: crypto.randomUUID(),
      email: params.email,
      nombre: params.nombre,
      ordenesIds: [params.ordenId],
      totalGastado: params.montoOrden,
      createdAt: new Date().toISOString(),
    };
    customers.push(nuevo);
    await writeCollection(COLLECTION, customers);
    return nuevo;
  }

  customers[index].ordenesIds.push(params.ordenId);
  customers[index].totalGastado += params.montoOrden;
  await writeCollection(COLLECTION, customers);
  return customers[index];
}
