import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { requireAdminOrResponse } from "@/lib/auth";
import { deleteProduct, getProductById, updateProduct } from "@/lib/data/products";

const patchSchema = z.object({
  nombre: z.string().min(2).max(150).optional(),
  slug: z
    .string()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .optional(),
  descripcionCorta: z.string().min(5).max(300).optional(),
  descripcionCompleta: z.string().min(5).max(5000).optional(),
  contenidoIncluido: z.array(z.string().min(1)).optional(),
  requisitos: z.array(z.string().min(1)).optional(),
  precio: z.number().min(0).optional(),
  precioAnterior: z.number().min(0).nullable().optional(),
  categoria: z.string().min(1).optional(),
  imagen: z.string().min(1).optional(),
  imagenesAdicionales: z.array(z.string()).optional(),
  archivoGoogleDriveId: z.string().min(1).optional(),
  fechaActualizacion: z.string().min(1).optional(),
  tamanio: z.string().min(1).optional(),
  formato: z.enum(["PDF", "ZIP", "PSD", "MP4", "Figma", "Notion", "Otro"]).optional(),
  etiquetas: z.array(z.string()).optional(),
  destacado: z.boolean().optional(),
  activo: z.boolean().optional(),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export const GET = withErrorHandling(async (_req: NextRequest, { params }: RouteParams) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const producto = await getProductById(id);
  if (!producto) return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 });
  return NextResponse.json({ producto });
});

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: RouteParams) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos." }, { status: 400 });
  }

  // `precioAnterior` solo se toca si vino explícitamente en el body: así un
  // patch parcial (ej. sólo { activo }) no borra el precio anterior existente.
  const { precioAnterior, ...resto } = parsed.data;
  const producto = await updateProduct(id, {
    ...resto,
    ...(precioAnterior !== undefined ? { precioAnterior: precioAnterior ?? undefined } : {}),
  });
  if (!producto) return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 });
  return NextResponse.json({ producto });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: RouteParams) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  await deleteProduct(id);
  return NextResponse.json({ ok: true });
});
