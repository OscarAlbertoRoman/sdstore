import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { getActiveProducts, getCategories } from "@/lib/data/products";
import { siteConfig } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productos, categorias, posts] = await Promise.all([
    getActiveProducts(),
    getCategories(),
    Promise.resolve(getAllBlogPosts()),
  ]);

  const estaticas: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/productos`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/blog`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteConfig.url}/contacto`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/legal/terminos`, changeFrequency: "yearly", priority: 0.1 },
    { url: `${siteConfig.url}/legal/privacidad`, changeFrequency: "yearly", priority: 0.1 },
    { url: `${siteConfig.url}/legal/reembolsos`, changeFrequency: "yearly", priority: 0.1 },
  ];

  const productosSitemap: MetadataRoute.Sitemap = productos.map((producto) => ({
    url: `${siteConfig.url}/productos/${producto.slug}`,
    lastModified: producto.fechaActualizacion,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoriasSitemap: MetadataRoute.Sitemap = categorias.map((categoria) => ({
    url: `${siteConfig.url}/categorias/${encodeURIComponent(categoria.toLowerCase())}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const blogSitemap: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.fecha,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...estaticas, ...productosSitemap, ...categoriasSitemap, ...blogSitemap];
}
