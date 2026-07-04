import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getAllCustomers } from "@/lib/data/customers";
import { formatDate, formatPrice } from "@/lib/format";

export default async function AdminClientesPage() {
  const clientes = (await getAllCustomers()).sort((a, b) => b.totalGastado - a.totalGastado);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>

      {clientes.length === 0 ? (
        <p className="text-sm text-muted-foreground">Todavía no hay clientes registrados.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Órdenes</TableHead>
              <TableHead>Total gastado</TableHead>
              <TableHead>Cliente desde</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clientes.map((cliente) => (
              <TableRow key={cliente.id}>
                <TableCell className="font-medium">{cliente.nombre}</TableCell>
                <TableCell>{cliente.email}</TableCell>
                <TableCell>{cliente.ordenesIds.length}</TableCell>
                <TableCell>{formatPrice(cliente.totalGastado)}</TableCell>
                <TableCell>{formatDate(cliente.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
