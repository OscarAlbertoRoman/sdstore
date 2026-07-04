"use client";

import { useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Cupon, TipoDescuento } from "@/lib/types";

const FORM_INICIAL = { codigo: "", tipo: "porcentaje" as TipoDescuento, valor: 10, usosMaximos: "" };

export function CouponsManager({ cupones: cuponesIniciales }: { cupones: Cupon[] }) {
  const [cupones, setCupones] = useState(cuponesIniciales);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(FORM_INICIAL);

  async function crearCupon() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          codigo: form.codigo,
          tipo: form.tipo,
          valor: Number(form.valor),
          usosMaximos: form.usosMaximos ? Number(form.usosMaximos) : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "No se pudo crear el cupón.");

      setCupones((prev) => [...prev, data.cupon]);
      toast.success("Cupón creado");
      setOpen(false);
      setForm(FORM_INICIAL);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al crear el cupón");
    } finally {
      setLoading(false);
    }
  }

  async function alternarActivo(cupon: Cupon) {
    const res = await fetch(`/api/admin/coupons/${cupon.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activo: !cupon.activo }),
    });
    if (!res.ok) {
      toast.error("No se pudo actualizar el cupón.");
      return;
    }
    setCupones((prev) => prev.map((c) => (c.id === cupon.id ? { ...c, activo: !c.activo } : c)));
  }

  async function eliminarCupon(cupon: Cupon) {
    if (!confirm(`¿Eliminar el cupón ${cupon.codigo}?`)) return;
    const res = await fetch(`/api/admin/coupons/${cupon.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("No se pudo eliminar el cupón.");
      return;
    }
    setCupones((prev) => prev.filter((c) => c.id !== cupon.id));
    toast.success("Cupón eliminado");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Cupones</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button />}>
            <Plus className="size-4" />
            Nuevo cupón
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo cupón</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="grid gap-1.5">
                <Label>Código</Label>
                <Input
                  value={form.codigo}
                  onChange={(e) => setForm({ ...form, codigo: e.target.value.toUpperCase() })}
                  placeholder="VERANO20"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-1.5">
                  <Label>Tipo</Label>
                  <Select value={form.tipo} onValueChange={(v) => setForm({ ...form, tipo: v as TipoDescuento })}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="porcentaje">Porcentaje</SelectItem>
                      <SelectItem value="monto_fijo">Monto fijo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-1.5">
                  <Label>Valor</Label>
                  <Input
                    type="number"
                    min={0}
                    value={form.valor}
                    onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label>Usos máximos (opcional)</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.usosMaximos}
                  onChange={(e) => setForm({ ...form, usosMaximos: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={crearCupon} disabled={loading || !form.codigo}>
                {loading && <Loader2 className="size-4 animate-spin" />}
                Crear cupón
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {cupones.length === 0 ? (
        <p className="text-sm text-muted-foreground">Todavía no hay cupones creados.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Descuento</TableHead>
              <TableHead>Usos</TableHead>
              <TableHead>Activo</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cupones.map((cupon) => (
              <TableRow key={cupon.id}>
                <TableCell className="font-medium">
                  <Badge variant="outline">{cupon.codigo}</Badge>
                </TableCell>
                <TableCell>{cupon.tipo === "porcentaje" ? `${cupon.valor}%` : `$${cupon.valor}`}</TableCell>
                <TableCell>
                  {cupon.usosRealizados}
                  {cupon.usosMaximos ? ` / ${cupon.usosMaximos}` : ""}
                </TableCell>
                <TableCell>
                  <Switch checked={cupon.activo} onCheckedChange={() => alternarActivo(cupon)} />
                </TableCell>
                <TableCell className="text-right">
                  <Button size="icon-sm" variant="ghost" aria-label="Eliminar" onClick={() => eliminarCupon(cupon)}>
                    <Trash2 className="size-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
