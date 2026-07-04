"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { siteConfig } from "@/lib/site-config";
import type { Product, ProductFormat } from "@/lib/types";

const FORMATOS: ProductFormat[] = ["PDF", "ZIP", "PSD", "MP4", "Figma", "Notion", "Otro"];

interface ProductFormProps {
  producto?: Product;
}

function toLineas(items: string[]): string {
  return items.join("\n");
}

function fromLineas(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function ProductForm({ producto }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nombre: producto?.nombre ?? "",
    slug: producto?.slug ?? "",
    descripcionCorta: producto?.descripcionCorta ?? "",
    descripcionCompleta: producto?.descripcionCompleta ?? "",
    contenidoIncluido: toLineas(producto?.contenidoIncluido ?? []),
    requisitos: toLineas(producto?.requisitos ?? []),
    precio: producto?.precio ?? 0,
    precioAnterior: producto?.precioAnterior ?? undefined,
    categoria: producto?.categoria ?? siteConfig.categorias[0],
    imagen: producto?.imagen ?? "",
    imagenesAdicionales: toLineas(producto?.imagenesAdicionales ?? []),
    archivoGoogleDriveId: producto?.archivoGoogleDriveId ?? "",
    fechaActualizacion: producto?.fechaActualizacion ?? new Date().toISOString().slice(0, 10),
    tamanio: producto?.tamanio ?? "",
    formato: producto?.formato ?? "PDF",
    etiquetas: toLineas(producto?.etiquetas ?? []),
    destacado: producto?.destacado ?? false,
    activo: producto?.activo ?? true,
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const body = {
      ...form,
      precio: Number(form.precio),
      precioAnterior: form.precioAnterior ? Number(form.precioAnterior) : undefined,
      contenidoIncluido: fromLineas(form.contenidoIncluido),
      requisitos: fromLineas(form.requisitos),
      imagenesAdicionales: fromLineas(form.imagenesAdicionales),
      etiquetas: fromLineas(form.etiquetas),
    };

    try {
      const res = await fetch(producto ? `/api/admin/products/${producto.id}` : "/api/admin/products", {
        method: producto ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "No se pudo guardar el producto.");

      toast.success(producto ? "Producto actualizado" : "Producto creado");
      router.push("/admin/productos");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 pb-16">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label>Nombre</Label>
          <Input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
        </div>
        <div className="grid gap-1.5">
          <Label>Slug</Label>
          <Input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-1.5">
        <Label>Descripción corta</Label>
        <Textarea
          required
          rows={2}
          value={form.descripcionCorta}
          onChange={(e) => setForm({ ...form, descripcionCorta: e.target.value })}
        />
      </div>

      <div className="grid gap-1.5">
        <Label>Descripción completa</Label>
        <Textarea
          required
          rows={4}
          value={form.descripcionCompleta}
          onChange={(e) => setForm({ ...form, descripcionCompleta: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label>Contenido incluido (una línea por ítem)</Label>
          <Textarea
            rows={4}
            value={form.contenidoIncluido}
            onChange={(e) => setForm({ ...form, contenidoIncluido: e.target.value })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Requisitos (una línea por ítem)</Label>
          <Textarea
            rows={4}
            value={form.requisitos}
            onChange={(e) => setForm({ ...form, requisitos: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="grid gap-1.5">
          <Label>Precio</Label>
          <Input
            type="number"
            required
            min={0}
            value={form.precio}
            onChange={(e) => setForm({ ...form, precio: Number(e.target.value) })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Precio anterior (opcional)</Label>
          <Input
            type="number"
            min={0}
            value={form.precioAnterior ?? ""}
            onChange={(e) => setForm({ ...form, precioAnterior: e.target.value ? Number(e.target.value) : undefined })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Categoría</Label>
          <Select value={form.categoria} onValueChange={(v) => v && setForm({ ...form, categoria: v })}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {siteConfig.categorias.map((categoria) => (
                <SelectItem key={categoria} value={categoria}>
                  {categoria}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label>Imagen principal (ruta o URL)</Label>
          <Input required value={form.imagen} onChange={(e) => setForm({ ...form, imagen: e.target.value })} />
        </div>
        <div className="grid gap-1.5">
          <Label>Imágenes adicionales (una por línea)</Label>
          <Textarea
            rows={2}
            value={form.imagenesAdicionales}
            onChange={(e) => setForm({ ...form, imagenesAdicionales: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label>ID de archivo en Google Drive</Label>
          <Input
            required
            value={form.archivoGoogleDriveId}
            onChange={(e) => setForm({ ...form, archivoGoogleDriveId: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            El ID que aparece en la URL de Drive, no un enlace público. El archivo debe estar compartido con la
            cuenta de servicio configurada.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label>Formato</Label>
            <Select value={form.formato} onValueChange={(v) => setForm({ ...form, formato: v as ProductFormat })}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FORMATOS.map((formato) => (
                  <SelectItem key={formato} value={formato}>
                    {formato}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label>Tamaño</Label>
            <Input
              required
              placeholder="4.2 MB"
              value={form.tamanio}
              onChange={(e) => setForm({ ...form, tamanio: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label>Fecha de actualización</Label>
          <Input
            type="date"
            required
            value={form.fechaActualizacion.slice(0, 10)}
            onChange={(e) => setForm({ ...form, fechaActualizacion: e.target.value })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Etiquetas (una por línea)</Label>
          <Textarea rows={2} value={form.etiquetas} onChange={(e) => setForm({ ...form, etiquetas: e.target.value })} />
        </div>
      </div>

      <div className="flex gap-8">
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={form.destacado} onCheckedChange={(v) => setForm({ ...form, destacado: v })} />
          Destacado
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={form.activo} onCheckedChange={(v) => setForm({ ...form, activo: v })} />
          Activo (visible en la tienda)
        </label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          {producto ? "Guardar cambios" : "Crear producto"}
        </Button>
      </div>
    </form>
  );
}
