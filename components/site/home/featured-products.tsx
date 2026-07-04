import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/site/product-grid";
import { Button } from "@/components/ui/button";
import { getFeaturedProducts } from "@/lib/data/products";

export async function FeaturedProducts() {
  const productos = await getFeaturedProducts(8);
  if (productos.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Productos destacados</h2>
          <p className="mt-2 text-muted-foreground">Los favoritos de nuestra comunidad, seleccionados a mano.</p>
        </div>
        <Button
          variant="ghost"
          className="hidden sm:inline-flex"
          nativeButton={false}
          render={<Link href="/productos" />}
        >
          Ver todos
          <ArrowRight className="size-4" />
        </Button>
      </div>

      <div className="mt-10">
        <ProductGrid products={productos} />
      </div>
    </section>
  );
}
