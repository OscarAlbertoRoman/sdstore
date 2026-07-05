import { NextRequest, NextResponse } from "next/server";
import { WebhookSignatureValidator, InvalidWebhookSignatureError } from "mercadopago";
import { withErrorHandling } from "@/lib/api-utils";
import { crearTokensDescarga } from "@/lib/downloads";
import { registerCouponUse } from "@/lib/data/coupons";
import { upsertCustomerAfterPurchase } from "@/lib/data/customers";
import { getOrderById, updateOrder } from "@/lib/data/orders";
import { incrementProductSales } from "@/lib/data/products";
import { enviarEmailConfirmacionCompra } from "@/lib/email/resend";
import { obtenerPago } from "@/lib/mercadopago";
import { siteConfig } from "@/lib/site-config";
import type { EstadoOrden } from "@/lib/types";

function mapEstadoPago(status: string | undefined): EstadoOrden {
  switch (status) {
    case "approved":
      return "approved";
    case "rejected":
      return "rejected";
    case "cancelled":
    case "refunded":
    case "charged_back":
      return "cancelled";
    default:
      return "pending";
  }
}

export const POST = withErrorHandling(async (req: NextRequest) => {
  const url = new URL(req.url);
  const dataId = url.searchParams.get("data.id") ?? url.searchParams.get("id");
  const type = url.searchParams.get("type") ?? url.searchParams.get("topic");

  const webhookSecret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (webhookSecret) {
    try {
      WebhookSignatureValidator.validate({
        xSignature: req.headers.get("x-signature"),
        xRequestId: req.headers.get("x-request-id"),
        dataId,
        secret: webhookSecret,
        toleranceSeconds: 300,
      });
    } catch (err) {
      if (err instanceof InvalidWebhookSignatureError) {
        console.error("Firma de webhook de Mercado Pago inválida", err.reason);
        return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
      }
      throw err;
    }
  }

  if (type !== "payment" || !dataId) {
    return NextResponse.json({ received: true });
  }

  const payment = await obtenerPago(dataId).catch((err) => {
    console.error("Error consultando el pago en Mercado Pago", err);
    return null;
  });

  if (!payment || !payment.external_reference) {
    return NextResponse.json({ received: true });
  }

  const orden = await getOrderById(payment.external_reference);
  if (!orden) {
    console.error(`Orden no encontrada para external_reference ${payment.external_reference}`);
    return NextResponse.json({ received: true });
  }

  if (orden.estado === "approved") {
    return NextResponse.json({ received: true });
  }

  const nuevoEstado = mapEstadoPago(payment.status);

  if (nuevoEstado !== "approved") {
    await updateOrder(orden.id, {
      estado: nuevoEstado,
      mercadoPagoPaymentId: String(payment.id),
    });
    return NextResponse.json({ received: true });
  }

  const clienteEmail = payment.payer?.email ?? "";
  const clienteNombre = [payment.payer?.first_name, payment.payer?.last_name].filter(Boolean).join(" ") || "Cliente";
  const descargas = crearTokensDescarga(orden.items);

  const ordenActualizada = await updateOrder(orden.id, {
    estado: "approved",
    mercadoPagoPaymentId: String(payment.id),
    clienteEmail,
    clienteNombre,
    descargas,
  });

  if (!ordenActualizada) {
    return NextResponse.json({ received: true });
  }

  for (const item of orden.items) {
    await incrementProductSales(item.productId, item.cantidad);
  }

  if (clienteEmail) {
    await upsertCustomerAfterPurchase({
      email: clienteEmail,
      nombre: clienteNombre,
      ordenId: orden.id,
      montoOrden: orden.total,
    });
  }

  if (orden.cuponAplicado) {
    await registerCouponUse(orden.cuponAplicado);
  }

  const enlacesDescarga = descargas.map((descarga) => {
    const item = orden.items.find((i) => i.productId === descarga.productId);
    return {
      nombre: item?.nombre ?? "producto",
      url: `${siteConfig.url}/api/download/${descarga.token}`,
    };
  });

  if (clienteEmail) {
    await enviarEmailConfirmacionCompra(ordenActualizada, enlacesDescarga).catch((err) =>
      console.error("Error enviando email de confirmación", err)
    );
  }

  return NextResponse.json({ received: true });
});
