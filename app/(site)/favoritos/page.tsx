"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/site/product-grid";
import { useFavorites } from "@/components/site/favorites-provider";
import type { Product } from "@/lib/types";

export default function FavoritosPage() {
  const { favoritos } = useFavorites();
  const [productos, setProductos] = useState<Product[] | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProductos(data.productos));
  }, []);

  const favoritosProductos = productos?.filter((p) => favoritos.includes(p.id)) ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Tus favoritos</h1>
      <p className="mt-2 text-muted-foreground">Los productos que guardaste para más adelante.</p>

      <div className="mt-8">
        {productos === null ? (
          <p className="text-sm text-muted-foreground">Cargando...</p>
        ) : favoritosProductos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20 text-center">
            <Heart className="size-10 text-muted-foreground/40" />
            <p className="mt-4 text-lg font-medium">Todavía no tenés favoritos</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Tocá el corazón en cualquier producto para guardarlo acá.
            </p>
          </div>
        ) : (
          <ProductGrid products={favoritosProductos} />
        )}
      </div>
    </div>
  );
}
