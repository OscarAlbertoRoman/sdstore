import type { Metadata } from "next";
import { CatalogPagination } from "@/components/site/catalog-pagination";
import { ProductFilters } from "@/components/site/product-filters";
import { ProductGrid } from "@/components/site/product-grid";
import { getCategories, searchProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Productos",
  description: "Explorá todos nuestros productos digitales: plantillas, prompts de IA, kits de diseño y más.",
};

interface PageProps {
  searchParams: Promise<{ q?: string; categoria?: string; orden?: string; pagina?: string }>;
}

export default async function ProductosPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const [categorias, resultado] = await Promise.all([
    getCategories(),
    searchProducts({
      busqueda: params.q,
      categoria: params.categoria,
      orden: params.orden as never,
      pagina: params.pagina ? Number(params.pagina) : 1,
    }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Productos</h1>
        <p className="mt-2 text-muted-foreground">
          {resultado.total} producto{resultado.total === 1 ? "" : "s"} disponible{resultado.total === 1 ? "" : "s"}
        </p>
      </div>

      <ProductFilters categorias={categorias} />

      <div className="mt-8">
        <ProductGrid products={resultado.items} />
      </div>

      <CatalogPagination
        paginaActual={resultado.pagina}
        totalPaginas={resultado.totalPaginas}
        searchParams={params}
      />
    </div>
  );
}
