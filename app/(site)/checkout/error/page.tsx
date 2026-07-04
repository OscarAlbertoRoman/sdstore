import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutErrorPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6 lg:px-8">
      <XCircle className="mx-auto size-14 text-destructive" />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">El pago no pudo procesarse</h1>
      <p className="mt-2 text-muted-foreground">
        Tu pago fue rechazado o cancelado. Podés volver a tu carrito e intentar de nuevo con otro medio de pago.
      </p>
      <Button className="mt-8" render={<Link href="/carrito" />} nativeButton={false}>
        Volver al carrito
      </Button>
    </div>
  );
}
