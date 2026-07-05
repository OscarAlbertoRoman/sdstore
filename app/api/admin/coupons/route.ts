import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { requireAdminOrResponse } from "@/lib/auth";
import { createCoupon, getAllCoupons } from "@/lib/data/coupons";
import type { Cupon } from "@/lib/types";

const schema = z.object({
  codigo: z.string().min(2).max(50),
  tipo: z.enum(["porcentaje", "monto_fijo"]),
  valor: z.number().min(0),
  activo: z.boolean().default(true),
  usosMaximos: z.number().int().min(1).optional(),
  fechaExpiracion: z.string().optional(),
  productosAplicables: z.array(z.string()).optional(),
});

export const GET = withErrorHandling(async () => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const cupones = await getAllCoupons();
  return NextResponse.json({ cupones });
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const unauthorized = await requireAdminOrResponse();
  if (unauthorized) return unauthorized;

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos." }, { status: 400 });
  }

  const cupones = await getAllCoupons();
  if (cupones.some((c) => c.codigo.toLowerCase() === parsed.data.codigo.toLowerCase())) {
    return NextResponse.json({ error: "Ya existe un cupón con ese código." }, { status: 409 });
  }

  const cupon: Cupon = {
    id: crypto.randomUUID(),
    ...parsed.data,
    codigo: parsed.data.codigo.toUpperCase(),
    usosRealizados: 0,
    createdAt: new Date().toISOString(),
  };

  await createCoupon(cupon);
  return NextResponse.json({ cupon }, { status: 201 });
});
