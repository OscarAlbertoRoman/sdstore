import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { calcularDescuento, getCouponByCode, isCouponValid } from "@/lib/data/coupons";
import { getClientIp, rateLimit } from "@/lib/security";

const schema = z.object({ codigo: z.string().min(1).max(50), subtotal: z.number().min(0) });

export const POST = withErrorHandling(async (req: NextRequest) => {
  if (!rateLimit(`cupon:${getClientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ valido: false, error: "Datos inválidos." }, { status: 400 });
  }

  const cupon = await getCouponByCode(parsed.data.codigo);
  if (!cupon || !isCouponValid(cupon)) {
    return NextResponse.json({ valido: false, error: "El cupón no es válido o venció." });
  }

  const descuento = calcularDescuento(cupon, parsed.data.subtotal);
  return NextResponse.json({ valido: true, descuento, codigo: cupon.codigo });
});
