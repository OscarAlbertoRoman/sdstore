import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

function buildHref(params: URLSearchParams, pagina: number) {
  const next = new URLSearchParams(params);
  next.set("pagina", String(pagina));
  return `/productos?${next.toString()}`;
}

export function CatalogPagination({
  paginaActual,
  totalPaginas,
  searchParams,
}: {
  paginaActual: number;
  totalPaginas: number;
  searchParams: Record<string, string | undefined>;
}) {
  if (totalPaginas <= 1) return null;

  const params = new URLSearchParams(
    Object.entries(searchParams).filter(([, v]) => v != null) as [string, string][]
  );
  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <Pagination className="mt-12">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={buildHref(params, Math.max(1, paginaActual - 1))}
            aria-disabled={paginaActual === 1}
            className={paginaActual === 1 ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>
        {paginas.map((pagina) => (
          <PaginationItem key={pagina}>
            <PaginationLink href={buildHref(params, pagina)} isActive={pagina === paginaActual}>
              {pagina}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href={buildHref(params, Math.min(totalPaginas, paginaActual + 1))}
            aria-disabled={paginaActual === totalPaginas}
            className={paginaActual === totalPaginas ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
