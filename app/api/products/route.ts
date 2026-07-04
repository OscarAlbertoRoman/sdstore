import { NextResponse } from "next/server";
import { getActiveProducts } from "@/lib/data/products";

export async function GET() {
  const productos = await getActiveProducts();
  return NextResponse.json({ productos });
}
