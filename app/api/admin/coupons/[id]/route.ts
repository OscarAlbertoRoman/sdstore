import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { requireAdminOrResponse } from "@/lib/auth";
import { deleteCoupon, updateCoupon } from "@/lib/data/coupons";

const schema = z.object({
  codigo: z.string().min(2).max(50).optional(),
  tipo: z.enum(["porcentaje", "monto_fijo"]).optional(),
  valor: z.number().min(0).optional(),
  activo: z.boolean().optional(),
  usosMaximos: z.number().int().min(1).nullable().optional(),
  fechaExpiracion: z.string().nullable().optional(),
  productosAplicables: z.array(z.string()).optional(),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export const PATCH = withErrorHandling(async (req: NextRequest, { params }: RouteParams) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos." }, { status: 400 });
  }

  // Los campos nullable sólo se tocan si vinieron explícitamente en el body:
  // así un patch parcial (ej. sólo { activo }) no borra código/usos/expiración existentes.
  const { codigo, usosMaximos, fechaExpiracion, ...resto } = parsed.data;
  const cupon = await updateCoupon(id, {
    ...resto,
    ...(codigo !== undefined ? { codigo: codigo.toUpperCase() } : {}),
    ...(usosMaximos !== undefined ? { usosMaximos: usosMaximos ?? undefined } : {}),
    ...(fechaExpiracion !== undefined ? { fechaExpiracion: fechaExpiracion ?? undefined } : {}),
  });
  if (!cupon) return NextResponse.json({ error: "Cupón no encontrado." }, { status: 404 });
  return NextResponse.json({ cupon });
});

export const DELETE = withErrorHandling(async (_req: NextRequest, { params }: RouteParams) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  await deleteCoupon(id);
  return NextResponse.json({ ok: true });
});
