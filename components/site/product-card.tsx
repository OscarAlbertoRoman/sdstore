"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/site/cart-provider";
import { useFavorites } from "@/components/site/favorites-provider";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { toast } from "sonner";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { agregar } = useCart();
  const { esFavorito, alternar } = useFavorites();
  const favorito = esFavorito(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-shadow hover:shadow-md"
    >
      <Link href={`/productos/${product.slug}`} className="relative block aspect-4/3 overflow-hidden bg-muted">
        <Image
          src={product.imagen}
          alt={product.nombre}
          fill
          unoptimized
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.destacado && (
          <Badge className="absolute top-3 left-3 bg-brand text-brand-foreground">Destacado</Badge>
        )}
      </Link>

      <button
        onClick={() => alternar(product.id)}
        aria-label={favorito ? "Quitar de favoritos" : "Agregar a favoritos"}
        className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
      >
        <Heart className={cn("size-4", favorito && "fill-brand text-brand")} />
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="font-normal">
            {product.categoria}
          </Badge>
          {product.ratingPromedio > 0 && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              {product.ratingPromedio}
            </span>
          )}
        </div>

        <Link href={`/productos/${product.slug}`}>
          <h3 className="line-clamp-1 font-semibold tracking-tight hover:underline">{product.nombre}</h3>
        </Link>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.descripcionCorta}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">{formatPrice(product.precio)}</span>
            {product.precioAnterior && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.precioAnterior)}
              </span>
            )}
          </div>
          <Button
            size="icon-sm"
            aria-label="Agregar al carrito"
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
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
