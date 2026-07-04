"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/components/site/cart-provider";
import { formatPrice } from "@/lib/format";

export default function CarritoPage() {
  const { items, subtotal, actualizarCantidad, quitar } = useCart();
  const [cuponCodigo, setCuponCodigo] = useState("");
  const [descuento, setDescuento] = useState(0);
  const [cuponAplicado, setCuponAplicado] = useState<string | null>(null);
  const [validandoCupon, setValidandoCupon] = useState(false);
  const [procesando, setProcesando] = useState(false);

  async function validarCupon() {
    if (!cuponCodigo) return;
    setValidandoCupon(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo: cuponCodigo, subtotal }),
      });
      const data = await res.json();
      if (!data.valido) {
        toast.error(data.error ?? "Cupón inválido");
        setDescuento(0);
        setCuponAplicado(null);
        return;
      }
      setDescuento(data.descuento);
      setCuponAplicado(data.codigo);
      toast.success("¡Cupón aplicado!");
    } finally {
      setValidandoCupon(false);
    }
  }

  async function finalizarCompra() {
    setProcesando(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, cantidad: i.cantidad })),
          cuponCodigo: cuponAplicado ?? undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.initPoint) throw new Error(data.error ?? "No se pudo iniciar el pago");
      window.location.href = data.initPoint;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo iniciar la compra");
      setProcesando(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <ShoppingBag className="size-12 text-muted-foreground/40" />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Tu carrito está vacío</h1>
        <p className="mt-2 text-muted-foreground">Agregá productos desde el catálogo para verlos acá.</p>
        <Button className="mt-6" render={<Link href="/productos" />} nativeButton={false}>
          Ver productos
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Tu carrito</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col divide-y divide-border/60">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-4 py-5">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                <Image src={item.imagen} alt={item.nombre} fill unoptimized className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/productos/${item.slug}`} className="font-medium hover:underline">
                    {item.nombre}
                  </Link>
                  <button
                    onClick={() => quitar(item.productId)}
                    aria-label="Quitar del carrito"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon-xs"
                      variant="outline"
                      onClick={() => actualizarCantidad(item.productId, item.cantidad - 1)}
                      aria-label="Restar"
                    >
                      <Minus className="size-3" />
                    </Button>
                    <span className="w-6 text-center text-sm">{item.cantidad}</span>
                    <Button
                      size="icon-xs"
                      variant="outline"
                      onClick={() => actualizarCantidad(item.productId, item.cantidad + 1)}
                      aria-label="Sumar"
                    >
                      <Plus className="size-3" />
                    </Button>
                  </div>
                  <span className="font-medium">{formatPrice(item.precio * item.cantidad)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-border/60 p-6">
          <h2 className="font-semibold">Resumen</h2>

          <div className="mt-4 flex gap-2">
            <Input
              placeholder="Código de cupón"
              value={cuponCodigo}
              onChange={(e) => setCuponCodigo(e.target.value.toUpperCase())}
            />
            <Button variant="outline" onClick={validarCupon} disabled={validandoCupon}>
              {validandoCupon ? <Loader2 className="size-4 animate-spin" /> : "Aplicar"}
            </Button>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {descuento > 0 && (
              <div className="flex justify-between text-brand">
                <span>Descuento ({cuponAplicado})</span>
                <span>-{formatPrice(descuento)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-border/60 pt-2 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(Math.max(0, subtotal - descuento))}</span>
            </div>
          </div>

          <Button size="lg" className="mt-6 h-11 w-full" disabled={procesando} onClick={finalizarCompra}>
            {procesando && <Loader2 className="size-4 animate-spin" />}
            Finalizar compra
          </Button>
        </div>
      </div>
    </div>
  );
}
