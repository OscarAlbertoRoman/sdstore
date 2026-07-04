import { MercadoPagoConfig, Preference, Payment } from "mercadopago";
import { siteConfig } from "@/lib/site-config";
import type { Orden } from "@/lib/types";

function getConfig(): MercadoPagoConfig {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!accessToken) {
    throw new Error("MERCADOPAGO_ACCESS_TOKEN no está configurado.");
  }
  return new MercadoPagoConfig({ accessToken });
}

export async function crearPreferencia(orden: Orden): Promise<{ id: string; initPoint: string }> {
  const preference = new Preference(getConfig());

  // Cuando hay un cupón aplicado, MercadoPago no soporta líneas de descuento
  // (unit_price negativo) de forma confiable: se colapsa todo en un único
  // ítem por el total ya descontado, para garantizar que se cobre exactamente
  // `orden.total`. Sin cupón, se listan los productos itemizados.
  const items =
    orden.descuento && orden.descuento > 0
      ? [
          {
            id: orden.id,
            title: `Compra en ${siteConfig.nombre} (${orden.items.length} producto${orden.items.length === 1 ? "" : "s"})`,
            unit_price: orden.total,
            quantity: 1,
            currency_id: siteConfig.moneda,
          },
        ]
      : orden.items.map((item) => ({
          id: item.productId,
          title: item.nombre,
          unit_price: item.precioUnitario,
          quantity: item.cantidad,
          currency_id: siteConfig.moneda,
        }));

  const response = await preference.create({
    body: {
      items,
      external_reference: orden.id,
      back_urls: {
        success: `${siteConfig.url}/checkout/exito?orden=${orden.id}`,
        pending: `${siteConfig.url}/checkout/exito?orden=${orden.id}`,
        failure: `${siteConfig.url}/checkout/error?orden=${orden.id}`,
      },
      auto_return: "approved",
      notification_url: `${siteConfig.url}/api/webhooks/mercadopago`,
      statement_descriptor: siteConfig.nombre,
    },
  });

  const initPoint = response.init_point ?? response.sandbox_init_point;
  if (!response.id || !initPoint) {
    throw new Error("Mercado Pago no devolvió una preferencia válida.");
  }

  return { id: response.id, initPoint };
}

export async function obtenerPago(paymentId: string) {
  const payment = new Payment(getConfig());
  return payment.get({ id: paymentId });
}
