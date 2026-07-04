"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface FavoritesContextValue {
  favoritos: string[];
  esFavorito: (productId: string) => boolean;
  alternar: (productId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const STORAGE_KEY = "sdstore:favorites";

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setFavoritos(JSON.parse(raw));
    } catch {
      // localStorage no disponible o datos corruptos: se ignora y arranca vacío
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
  }, [favoritos, hydrated]);

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoritos,
      esFavorito: (productId) => favoritos.includes(productId),
      alternar: (productId) =>
        setFavoritos((prev) =>
          prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
        ),
    }),
    [favoritos]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites debe usarse dentro de <FavoritesProvider>");
  return ctx;
}
