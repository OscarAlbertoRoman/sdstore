"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { useCart } from "@/components/site/cart-provider";
import { useFavorites } from "@/components/site/favorites-provider";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const enlaces = [
  { href: "/productos", label: "Productos" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

export function Header({ categorias }: { categorias: string[] }) {
  const pathname = usePathname();
  const { cantidadTotal } = useCart();
  const { favoritos } = useFavorites();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground text-sm font-bold">
            {siteConfig.nombre.slice(0, 1)}
          </span>
          <span className="text-lg">{siteConfig.nombre}</span>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Categorías</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[280px] gap-1 p-2">
                  {categorias.map((categoria) => (
                    <li key={categoria}>
                      <NavigationMenuLink
                        render={<Link href={`/categorias/${encodeURIComponent(categoria.toLowerCase())}`} />}
                      >
                        {categoria}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {enlaces.map((enlace) => (
              <NavigationMenuItem key={enlace.href}>
                <NavigationMenuLink active={pathname === enlace.href} render={<Link href={enlace.href} />}>
                  {enlace.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Buscar productos"
            nativeButton={false}
            render={<Link href="/productos" />}
          >
            <Search className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Favoritos"
            nativeButton={false}
            render={<Link href="/favoritos" />}
          >
            <Heart className="size-5" />
            {favoritos.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-medium text-brand-foreground">
                {favoritos.length}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Carrito"
            nativeButton={false}
            render={<Link href="/carrito" />}
          >
            <ShoppingCart className="size-5" />
            {cantidadTotal > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-medium text-brand-foreground">
                {cantidadTotal}
              </span>
            )}
          </Button>
          <ThemeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú" />}
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>Menú</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                <Link
                  href="/productos"
                  onClick={() => setOpen(false)}
                  className={cn("rounded-md px-3 py-2 text-sm hover:bg-muted", pathname === "/productos" && "bg-muted")}
                >
                  Productos
                </Link>
                <p className="px-3 pt-3 pb-1 text-xs font-medium uppercase text-muted-foreground">
                  Categorías
                </p>
                {categorias.map((categoria) => (
                  <Link
                    key={categoria}
                    href={`/categorias/${encodeURIComponent(categoria.toLowerCase())}`}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    {categoria}
                  </Link>
                ))}
                <div className="my-2 h-px bg-border" />
                {enlaces.slice(1).map((enlace) => (
                  <Link
                    key={enlace.href}
                    href={enlace.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    {enlace.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
