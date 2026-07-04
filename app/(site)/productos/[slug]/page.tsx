import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/components/site/product/gallery";
import { BuyBox } from "@/components/site/product/buy-box";
import { ReviewsSection } from "@/components/site/product/reviews-section";
import { ProductGrid } from "@/components/site/product-grid";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const productos = await getAllProducts();
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const producto = await getProductBySlug(slug);
  if (!producto) return {};

  return {
    title: producto.nombre,
    description: producto.descripcionCorta,
    openGraph: {
      title: producto.nombre,
      description: producto.descripcionCorta,
      images: [{ url: producto.imagen }],
    },
  };
}

export default async function ProductoPage({ params }: PageProps) {
  const { slug } = await params;
  const producto = await getProductBySlug(slug);
  if (!producto || !producto.activo) notFound();

  const relacionados = await getRelatedProducts(producto);
  const imagenes = [producto.imagen, ...producto.imagenesAdicionales];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: producto.nombre,
    description: producto.descripcionCorta,
    image: `${siteConfig.url}${producto.imagen}`,
    offers: {
      "@type": "Offer",
      price: producto.precio,
      priceCurrency: siteConfig.moneda,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/productos/${producto.slug}`,
    },
    ...(producto.ratingPromedio > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: producto.ratingPromedio,
        reviewCount: Math.max(producto.ventas, 1),
      },
    }),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <ProductGallery imagenes={imagenes} nombre={producto.nombre} />

          <div className="mt-10">
            <Badge variant="secondary">{producto.categoria}</Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">{producto.nombre}</h1>
            <p className="mt-3 text-muted-foreground">{producto.descripcionCompleta}</p>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted-foreground">Formato</p>
                <p className="text-sm font-medium">{producto.formato}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tamaño</p>
                <p className="text-sm font-medium">{producto.tamanio}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Actualizado</p>
                <p className="text-sm font-medium">{formatDate(producto.fechaActualizacion)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ventas</p>
                <p className="text-sm font-medium">{producto.ventas}+</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-semibold">Qué incluye</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {producto.contenidoIncluido.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brand">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="font-semibold">Requisitos</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {producto.requisitos.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brand">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <ReviewsSection productId={producto.id} />
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:h-fit">
          <BuyBox product={producto} />
        </div>
      </div>

      {relacionados.length > 0 && (
        <div className="mt-20">
          <h2 className="text-xl font-semibold tracking-tight">Productos relacionados</h2>
          <div className="mt-6">
            <ProductGrid products={relacionados} />
          </div>
        </div>
      )}
    </div>
  );
}
