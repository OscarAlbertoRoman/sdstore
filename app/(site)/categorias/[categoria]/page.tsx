import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/site/product-grid";
import { getActiveProducts, getCategories } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ categoria: string }>;
}

export async function generateStaticParams() {
  const categorias = await getCategories();
  return categorias.map((categoria) => ({ categoria: categoria.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoria } = await params;
  return {
    title: `Categoría: ${decodeURIComponent(categoria)}`,
    description: `Productos digitales de la categoría ${decodeURIComponent(categoria)}.`,
  };
}

export default async function CategoriaPage({ params }: PageProps) {
  const { categoria } = await params;
  const nombreCategoria = decodeURIComponent(categoria);
  const productos = await getActiveProducts();
  const categorias = await getCategories();

  const categoriaReal = categorias.find((c) => c.toLowerCase() === nombreCategoria.toLowerCase());
  if (!categoriaReal) notFound();

  const filtrados = productos.filter((p) => p.categoria === categoriaReal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">{categoriaReal}</h1>
        <p className="mt-2 text-muted-foreground">
          {filtrados.length} producto{filtrados.length === 1 ? "" : "s"} en esta categoría
        </p>
      </div>
      <ProductGrid products={filtrados} />
    </div>
  );
}
