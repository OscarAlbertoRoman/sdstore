"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, type ChangeEvent, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const opcionesOrden = [
  { value: "recientes", label: "Más recientes" },
  { value: "ventas", label: "Más vendidos" },
  { value: "precio_asc", label: "Precio: menor a mayor" },
  { value: "precio_desc", label: "Precio: mayor a menor" },
];

export function ProductFilters({ categorias }: { categorias: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [busqueda, setBusqueda] = useState(searchParams.get("q") ?? "");
  const [, startTransition] = useTransition();

  function actualizarParam(nombre: string, valor: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (valor && valor !== "todas") params.set(nombre, valor);
    else params.delete(nombre);
    params.delete("pagina");
    startTransition(() => router.push(`/productos?${params.toString()}`));
  }

  function handleBuscar(e: FormEvent) {
    e.preventDefault();
    actualizarParam("q", busqueda || null);
  }

  function handleBusquedaChange(e: ChangeEvent<HTMLInputElement>) {
    setBusqueda(e.target.value);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <form onSubmit={handleBuscar} className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={busqueda}
          onChange={handleBusquedaChange}
          placeholder="Buscar productos..."
          className="pl-9"
        />
      </form>

      <Select defaultValue={searchParams.get("categoria") ?? "todas"} onValueChange={(v) => actualizarParam("categoria", v)}>
        <SelectTrigger className="w-full sm:w-48">
          <SelectValue placeholder="Categoría" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todas">Todas las categorías</SelectItem>
          {categorias.map((categoria) => (
            <SelectItem key={categoria} value={categoria}>
              {categoria}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select defaultValue={searchParams.get("orden") ?? "recientes"} onValueChange={(v) => actualizarParam("orden", v)}>
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Ordenar por" />
        </SelectTrigger>
        <SelectContent>
          {opcionesOrden.map((opcion) => (
            <SelectItem key={opcion.value} value={opcion.value}>
              {opcion.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
