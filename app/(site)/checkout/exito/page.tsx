import Link from "next/link";
import { CheckCircle2, Clock, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClearCartOnMount } from "@/components/site/clear-cart-on-mount";
import { getOrderById } from "@/lib/data/orders";
import { formatPrice } from "@/lib/format";

interface PageProps {
  searchParams: Promise<{ orden?: string }>;
}

export default async function CheckoutExitoPage({ searchParams }: PageProps) {
  const { orden: ordenId } = await searchParams;
  const orden = ordenId ? await getOrderById(ordenId) : null;

  if (!orden) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold tracking-tight">No encontramos tu orden</h1>
        <p className="mt-2 text-muted-foreground">
          Si ya realizaste el pago, revisá tu email para ver la confirmación.
        </p>
        <Button className="mt-6" render={<Link href="/productos" />} nativeButton={false}>
          Volver a productos
        </Button>
      </div>
    );
  }

  const aprobada = orden.estado === "approved";

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6 lg:px-8">
      <ClearCartOnMount />
      {aprobada ? (
        <CheckCircle2 className="mx-auto size-14 text-brand" />
      ) : (
        <Clock className="mx-auto size-14 text-amber-500" />
      )}

      <h1 className="mt-6 text-2xl font-semibold tracking-tight">
        {aprobada ? "¡Pago aprobado!" : "Pago pendiente de confirmación"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {aprobada
          ? "Ya te enviamos un email con los enlaces de descarga. También podés descargar tu compra acá abajo."
          : "En cuanto Mercado Pago confirme el pago, te enviaremos un email con los enlaces de descarga."}
      </p>

      <p className="mt-6 text-sm text-muted-foreground">Total de la orden: {formatPrice(orden.total)}</p>

      {aprobada && orden.descargas.length > 0 && (
        <div className="mt-8 flex flex-col gap-2">
          {orden.descargas.map((descarga) => {
            const item = orden.items.find((i) => i.productId === descarga.productId);
            return (
              <Button key={descarga.token} variant="outline" render={<a href={`/api/download/${descarga.token}`} />} nativeButton={false}>
                <Download className="size-4" />
                Descargar {item?.nombre ?? "producto"}
              </Button>
            );
          })}
        </div>
      )}

      <Button className="mt-8" variant="ghost" render={<Link href="/productos" />} nativeButton={false}>
        Seguir comprando
      </Button>
    </div>
  );
}
