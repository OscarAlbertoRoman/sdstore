import { ProductForm } from "@/components/admin/product-form";

export default function AdminNuevoProductoPage() {
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Nuevo producto</h1>
      <ProductForm />
    </div>
  );
}
