"use client";

import { useState } from "react";
import { Loader2, Share2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/site/cart-provider";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function BuyBox({ product }: { product: Product }) {
  const { agregar } = useCart();
  const [comprandoAhora, setComprandoAhora] = useState(false);

  async function comprarAhora() {
    setComprandoAhora(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ productId: product.id, cantidad: 1 }] }),
      });
      const data = await res.json();
      if (!res.ok || !data.initPoint) throw new Error(data.error ?? "No se pudo iniciar el pago");
      window.location.href = data.initPoint;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo iniciar la compra");
      setComprandoAhora(false);
    }
  }

  async function compartir() {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: product.nombre, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    toast.success("Enlace copiado al portapapeles");
  }

  return (
    <div className="rounded-2xl border border-border/60 p-6">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-semibold">{formatPrice(product.precio)}</span>
        {product.precioAnterior && (
          <span className="text-lg text-muted-foreground line-through">{formatPrice(product.precioAnterior)}</span>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <Button size="lg" className="h-11" disabled={comprandoAhora} onClick={comprarAhora}>
          {comprandoAhora ? <Loader2 className="size-4 animate-spin" /> : null}
          Comprar ahora
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-11"
          onClick={() => {
            agregar({
              productId: product.id,
              nombre: product.nombre,
              slug: product.slug,
              precio: product.precio,
              imagen: product.imagen,
            });
            toast.success("Agregado al carrito");
          }}
        >
          <ShoppingCart className="size-4" />
          Agregar al carrito
        </Button>
        <Button size="sm" variant="ghost" onClick={compartir}>
          <Share2 className="size-4" />
          Compartir
        </Button>
      </div>
    </div>
  );
}
