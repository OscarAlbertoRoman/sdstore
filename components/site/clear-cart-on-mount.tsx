"use client";

import { useEffect } from "react";
import { useCart } from "@/components/site/cart-provider";

export function ClearCartOnMount() {
  const { vaciar } = useCart();

  useEffect(() => {
    vaciar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
