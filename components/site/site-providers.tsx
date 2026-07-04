"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/components/site/cart-provider";
import { FavoritesProvider } from "@/components/site/favorites-provider";

export function SiteProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </CartProvider>
  );
}
