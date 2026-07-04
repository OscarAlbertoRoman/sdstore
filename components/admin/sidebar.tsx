"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, Package, Settings, Tag, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const enlaces = [
  { href: "/admin", label: "Panel", icon: LayoutDashboard },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/ventas", label: "Ventas", icon: Wallet },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
  { href: "/admin/cupones", label: "Cupones", icon: Tag },
  { href: "/admin/configuracion", label: "Configuración", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function cerrarSesion() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-border/60 bg-muted/20 p-4">
      <div className="flex items-center gap-2 px-2 py-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground text-sm font-bold">
          {siteConfig.nombre.slice(0, 1)}
        </span>
        <span className="font-semibold">{siteConfig.nombre}</span>
      </div>

      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {enlaces.map((enlace) => {
          const activo = pathname === enlace.href;
          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                activo && "bg-muted text-foreground"
              )}
            >
              <enlace.icon className="size-4" />
              {enlace.label}
            </Link>
          );
        })}
      </nav>

      <Button variant="ghost" className="justify-start gap-2.5" onClick={cerrarSesion}>
        <LogOut className="size-4" />
        Cerrar sesión
      </Button>
    </aside>
  );
}
