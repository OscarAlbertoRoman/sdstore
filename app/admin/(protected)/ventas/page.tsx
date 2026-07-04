import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getAllOrders } from "@/lib/data/orders";
import { formatDate, formatPrice } from "@/lib/format";
import type { EstadoOrden } from "@/lib/types";

const ESTADO_LABEL: Record<EstadoOrden, string> = {
  approved: "Aprobada",
  pending: "Pendiente",
  rejected: "Rechazada",
  cancelled: "Cancelada",
};

const ESTADO_VARIANT: Record<EstadoOrden, "default" | "secondary" | "destructive"> = {
  approved: "default",
  pending: "secondary",
  rejected: "destructive",
  cancelled: "destructive",
};

export default async function AdminVentasPage() {
  const ordenes = (await getAllOrders()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Ventas</h1>

      {ordenes.length === 0 ? (
        <p className="text-sm text-muted-foreground">Todavía no hay órdenes registradas.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Productos</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ordenes.map((orden) => (
              <TableRow key={orden.id}>
                <TableCell>{formatDate(orden.createdAt)}</TableCell>
                <TableCell>{orden.clienteEmail || "—"}</TableCell>
                <TableCell>{orden.items.map((i) => i.nombre).join(", ")}</TableCell>
                <TableCell>{formatPrice(orden.total)}</TableCell>
                <TableCell>
                  <Badge variant={ESTADO_VARIANT[orden.estado]}>{ESTADO_LABEL[orden.estado]}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
