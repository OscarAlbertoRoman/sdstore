"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface CartItem {
  productId: string;
  nombre: string;
  slug: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

interface CartContextValue {
  items: CartItem[];
  cantidadTotal: number;
  subtotal: number;
  agregar: (item: Omit<CartItem, "cantidad">) => void;
  quitar: (productId: string) => void;
  actualizarCantidad: (productId: string, cantidad: number) => void;
  vaciar: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sdstore:cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // localStorage no disponible o datos corruptos: se ignora y arranca vacío
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const cantidadTotal = items.reduce((sum, i) => sum + i.cantidad, 0);
    const subtotal = items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);

    return {
      items,
      cantidadTotal,
      subtotal,
      agregar: (item) =>
        setItems((prev) => {
          const existente = prev.find((i) => i.productId === item.productId);
          if (existente) {
            return prev.map((i) => (i.productId === item.productId ? { ...i, cantidad: i.cantidad + 1 } : i));
          }
          return [...prev, { ...item, cantidad: 1 }];
        }),
      quitar: (productId) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
      actualizarCantidad: (productId, cantidad) =>
        setItems((prev) =>
          cantidad <= 0
            ? prev.filter((i) => i.productId !== productId)
            : prev.map((i) => (i.productId === productId ? { ...i, cantidad } : i))
        ),
      vaciar: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
