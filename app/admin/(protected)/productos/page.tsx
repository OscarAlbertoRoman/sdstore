import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductsTable } from "@/components/admin/products-table";
import { getAllProducts } from "@/lib/data/products";

export default async function AdminProductosPage() {
  const productos = await getAllProducts();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Productos</h1>
        <Button render={<Link href="/admin/productos/nuevo" />} nativeButton={false}>
          <Plus className="size-4" />
          Nuevo producto
        </Button>
      </div>

      <ProductsTable productos={productos} />
    </div>
  );
}
