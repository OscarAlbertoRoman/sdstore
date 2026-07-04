import { ProductGrid } from "@/components/site/product-grid";
import { getBestSellingProducts } from "@/lib/data/products";

export async function BestSellers() {
  const productos = await getBestSellingProducts(4);
  const conVentas = productos.filter((p) => p.ventas > 0);
  if (conVentas.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Los más vendidos</h2>
        <p className="mt-2 text-muted-foreground">Lo que más eligen quienes ya compraron.</p>
      </div>

      <div className="mt-10">
        <ProductGrid products={conVentas} />
      </div>
    </section>
  );
}
