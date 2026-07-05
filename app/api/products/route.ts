import { NextResponse } from "next/server";
import { withErrorHandling } from "@/lib/api-utils";
import { getActiveProducts } from "@/lib/data/products";

export const GET = withErrorHandling(async () => {
  const productos = await getActiveProducts();
  return NextResponse.json({ productos });
});
