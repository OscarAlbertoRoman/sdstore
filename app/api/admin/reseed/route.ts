import { NextResponse } from "next/server";
import { withErrorHandling } from "@/lib/api-utils";
import { requireAdminOrResponse } from "@/lib/auth";
import { reseedCollectionFromLocalFile } from "@/lib/storage";

const SEED_COLLECTIONS = ["products", "coupons", "testimonials", "faq"];

/**
 * Sobreescribe en Blob las colecciones que tienen datos semilla en el repo
 * con el contenido de `data/*.json`. Uso pensado para un Blob store recién
 * conectado que quedó vacío (ver reseedCollectionFromLocalFile). Es
 * destructivo para cambios hechos desde el panel sobre esas colecciones, así
 * que solo el admin autenticado puede dispararlo.
 */
export const POST = withErrorHandling(async () => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const resultados: Record<string, boolean> = {};
  for (const collection of SEED_COLLECTIONS) {
    resultados[collection] = await reseedCollectionFromLocalFile(collection);
  }

  return NextResponse.json({ ok: true, resultados });
});
