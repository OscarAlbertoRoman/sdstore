"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductsTable({ productos }: { productos: Product[] }) {
  const router = useRouter();
  const [items, setItems] = useState(productos);

  async function toggleActivo(producto: Product) {
    const res = await fetch(`/api/admin/products/${producto.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activo: !producto.activo }),
    });
    if (!res.ok) {
      toast.error("No se pudo actualizar el producto.");
      return;
    }
    setItems((prev) => prev.map((p) => (p.id === producto.id ? { ...p, activo: !p.activo } : p)));
  }

  async function eliminar(producto: Product) {
    if (!confirm(`¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`)) return;
    const res = await fetch(`/api/admin/products/${producto.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("No se pudo eliminar el producto.");
      return;
    }
    setItems((prev) => prev.filter((p) => p.id !== producto.id));
    toast.success("Producto eliminado");
    router.refresh();
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Producto</TableHead>
          <TableHead>Categoría</TableHead>
          <TableHead>Precio</TableHead>
          <TableHead>Ventas</TableHead>
          <TableHead>Activo</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((producto) => (
          <TableRow key={producto.id}>
            <TableCell className="font-medium">
              {producto.nombre}
              {producto.destacado && (
                <Badge variant="secondary" className="ml-2 font-normal">
                  Destacado
                </Badge>
              )}
            </TableCell>
            <TableCell>{producto.categoria}</TableCell>
            <TableCell>{formatPrice(producto.precio)}</TableCell>
            <TableCell>{producto.ventas}</TableCell>
            <TableCell>
              <Switch checked={producto.activo} onCheckedChange={() => toggleActivo(producto)} />
            </TableCell>
            <TableCell className="flex justify-end gap-1 text-right">
              <Button
                size="icon-sm"
                variant="ghost"
                nativeButton={false}
                render={<Link href={`/admin/productos/${producto.id}`} />}
                aria-label="Editar"
              >
                <Pencil className="size-4" />
              </Button>
              <Button size="icon-sm" variant="ghost" aria-label="Eliminar" onClick={() => eliminar(producto)}>
                <Trash2 className="size-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
