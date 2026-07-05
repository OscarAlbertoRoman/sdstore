import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { calcularDescuento, getCouponByCode, isCouponValid } from "@/lib/data/coupons";
import { createOrder, updateOrder } from "@/lib/data/orders";
import { getProductById } from "@/lib/data/products";
import { crearPreferencia } from "@/lib/mercadopago";
import { getClientIp, rateLimit } from "@/lib/security";
import type { Orden, OrdenItem } from "@/lib/types";

const schema = z.object({
  items: z
    .array(z.object({ productId: z.string().min(1), cantidad: z.number().int().min(1).max(20) }))
    .min(1)
    .max(20),
  cuponCodigo: z.string().max(50).optional(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  if (!rateLimit(`checkout:${getClientIp(req)}`, 10, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos de compra inválidos." }, { status: 400 });
  }

  const items: OrdenItem[] = [];
  for (const item of parsed.data.items) {
    const producto = await getProductById(item.productId);
    if (!producto || !producto.activo) {
      return NextResponse.json({ error: `Producto no disponible: ${item.productId}` }, { status: 400 });
    }
    items.push({
      productId: producto.id,
      nombre: producto.nombre,
      precioUnitario: producto.precio,
      cantidad: item.cantidad,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.precioUnitario * item.cantidad, 0);

  let descuento = 0;
  let cuponAplicado: string | undefined;
  if (parsed.data.cuponCodigo) {
    const cupon = await getCouponByCode(parsed.data.cuponCodigo);
    if (!cupon || !isCouponValid(cupon)) {
      return NextResponse.json({ error: "El cupón no es válido." }, { status: 400 });
    }
    descuento = calcularDescuento(cupon, subtotal);
    cuponAplicado = cupon.codigo;
  }

  const now = new Date().toISOString();
  const orden: Orden = {
    id: crypto.randomUUID(),
    items,
    total: Math.max(0, subtotal - descuento),
    cuponAplicado,
    descuento,
    estado: "pending",
    clienteEmail: "",
    clienteNombre: "",
    descargas: [],
    createdAt: now,
    updatedAt: now,
  };

  await createOrder(orden);

  try {
    const { id: preferenceId, initPoint } = await crearPreferencia(orden);
    await updateOrder(orden.id, { mercadoPagoPreferenceId: preferenceId });
    return NextResponse.json({ initPoint, ordenId: orden.id });
  } catch (err) {
    await updateOrder(orden.id, { estado: "cancelled" });
    console.error("Error creando preferencia de Mercado Pago", err);
    return NextResponse.json({ error: "No se pudo iniciar el pago. Probá de nuevo." }, { status: 502 });
  }
});
