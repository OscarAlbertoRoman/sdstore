import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { requireAdminOrResponse } from "@/lib/auth";
import { createProduct, getAllProducts } from "@/lib/data/products";
import type { Product } from "@/lib/types";

const productSchema = z.object({
  nombre: z.string().min(2).max(150),
  slug: z
    .string()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "El slug debe ser minúsculas, números y guiones."),
  descripcionCorta: z.string().min(5).max(300),
  descripcionCompleta: z.string().min(5).max(5000),
  contenidoIncluido: z.array(z.string().min(1)).default([]),
  requisitos: z.array(z.string().min(1)).default([]),
  precio: z.number().min(0),
  precioAnterior: z.number().min(0).optional(),
  categoria: z.string().min(1),
  imagen: z.string().min(1),
  imagenesAdicionales: z.array(z.string()).default([]),
  archivoGoogleDriveId: z.string().min(1),
  fechaActualizacion: z.string().min(1),
  tamanio: z.string().min(1),
  formato: z.enum(["PDF", "ZIP", "PSD", "MP4", "Figma", "Notion", "Otro"]),
  etiquetas: z.array(z.string()).default([]),
  destacado: z.boolean().default(false),
  activo: z.boolean().default(true),
});

export const GET = withErrorHandling(async () => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const productos = await getAllProducts();
  return NextResponse.json({ productos });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const parsed = productSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos." }, { status: 400 });
  }

  const productos = await getAllProducts();
  if (productos.some((p) => p.slug === parsed.data.slug)) {
    return NextResponse.json({ error: "Ya existe un producto con ese slug." }, { status: 409 });
  }

  const producto: Product = {
    id: crypto.randomUUID(),
    ...parsed.data,
    ventas: 0,
    ratingPromedio: 0,
    createdAt: new Date().toISOString(),
  };

  await createProduct(producto);
  return NextResponse.json({ producto }, { status: 201 });
});
