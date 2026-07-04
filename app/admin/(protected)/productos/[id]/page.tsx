import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getProductById } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditarProductoPage({ params }: PageProps) {
  const { id } = await params;
  const producto = await getProductById(id);
  if (!producto) notFound();

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Editar producto</h1>
      <ProductForm producto={producto} />
    </div>
  );
}
