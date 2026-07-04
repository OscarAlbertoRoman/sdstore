import { Package, ShoppingBag, Users, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllCustomers } from "@/lib/data/customers";
import { getSalesStats } from "@/lib/data/orders";
import { getAllProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";

export default async function AdminDashboardPage() {
  const [stats, productos, clientes] = await Promise.all([
    getSalesStats(),
    getAllProducts(),
    getAllCustomers(),
  ]);

  const topProductos = Array.from(stats.ventasPorProducto.entries())
    .map(([productId, cantidad]) => ({
      producto: productos.find((p) => p.id === productId),
      cantidad,
    }))
    .filter((entry) => entry.producto)
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 5);

  const tarjetas = [
    { label: "Ventas totales", valor: formatPrice(stats.totalVentas), icon: Wallet },
    { label: "Órdenes aprobadas", valor: stats.ordenesAprobadas, icon: ShoppingBag },
    { label: "Clientes", valor: clientes.length, icon: Users },
    { label: "Productos activos", valor: productos.filter((p) => p.activo).length, icon: Package },
  ];

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight">Panel</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tarjetas.map((tarjeta) => (
          <Card key={tarjeta.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{tarjeta.label}</CardTitle>
              <tarjeta.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{tarjeta.valor}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Productos más vendidos</CardTitle>
        </CardHeader>
        <CardContent>
          {topProductos.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no hay ventas registradas.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border/60">
              {topProductos.map((entry) => (
                <li key={entry.producto!.id} className="flex items-center justify-between py-3 text-sm">
                  <span>{entry.producto!.nombre}</span>
                  <span className="text-muted-foreground">{entry.cantidad} vendidos</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
