import { readCollection, writeCollection } from "@/lib/storage";
import type { Product } from "@/lib/types";

const COLLECTION = "products";

export async function getAllProducts(): Promise<Product[]> {
  return readCollection<Product[]>(COLLECTION, []);
}

export async function getActiveProducts(): Promise<Product[]> {
  const products = await getAllProducts();
  return products.filter((p) => p.activo);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getAllProducts();
  return products.find((p) => p.id === id) ?? null;
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const products = await getActiveProducts();
  return products.filter((p) => p.destacado).slice(0, limit);
}

export async function getBestSellingProducts(limit = 6): Promise<Product[]> {
  const products = await getActiveProducts();
  return [...products].sort((a, b) => b.ventas - a.ventas).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const products = await getActiveProducts();
  return products
    .filter((p) => p.id !== product.id && p.categoria === product.categoria)
    .slice(0, limit);
}

export async function getCategories(): Promise<string[]> {
  const products = await getActiveProducts();
  return Array.from(new Set(products.map((p) => p.categoria))).sort();
}

export async function createProduct(product: Product): Promise<void> {
  const products = await getAllProducts();
  products.push(product);
  await writeCollection(COLLECTION, products);
}

export async function updateProduct(id: string, patch: Partial<Product>): Promise<Product | null> {
  const products = await getAllProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...patch };
  await writeCollection(COLLECTION, products);
  return products[index];
}

export async function deleteProduct(id: string): Promise<void> {
  const products = await getAllProducts();
  await writeCollection(COLLECTION, products.filter((p) => p.id !== id));
}

export async function incrementProductSales(id: string, cantidad: number): Promise<void> {
  const products = await getAllProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return;
  products[index].ventas += cantidad;
  await writeCollection(COLLECTION, products);
}

interface ProductFilters {
  categoria?: string;
  busqueda?: string;
  orden?: "recientes" | "precio_asc" | "precio_desc" | "ventas";
  pagina?: number;
  porPagina?: number;
}

export async function searchProducts(filters: ProductFilters) {
  let products = await getActiveProducts();

  if (filters.categoria) {
    products = products.filter((p) => p.categoria === filters.categoria);
  }

  if (filters.busqueda) {
    const q = filters.busqueda.toLowerCase();
    products = products.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcionCorta.toLowerCase().includes(q) ||
        p.etiquetas.some((tag) => tag.toLowerCase().includes(q))
    );
  }

  switch (filters.orden) {
    case "precio_asc":
      products.sort((a, b) => a.precio - b.precio);
      break;
    case "precio_desc":
      products.sort((a, b) => b.precio - a.precio);
      break;
    case "ventas":
      products.sort((a, b) => b.ventas - a.ventas);
      break;
    default:
      products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  const porPagina = filters.porPagina ?? 12;
  const pagina = filters.pagina ?? 1;
  const total = products.length;
  const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
  const inicio = (pagina - 1) * porPagina;
  const pageItems = products.slice(inicio, inicio + porPagina);

  return { items: pageItems, total, totalPaginas, pagina };
}
