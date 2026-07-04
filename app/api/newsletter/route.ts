import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addSuscriptorNewsletter } from "@/lib/data/site-content";
import { getClientIp, rateLimit } from "@/lib/security";

const schema = z.object({ email: z.string().email() });

export async function POST(req: NextRequest) {
  if (!rateLimit(`newsletter:${getClientIp(req)}`, 5, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, probá más tarde." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Email inválido." }, { status: 400 });
  }

  await addSuscriptorNewsletter(parsed.data.email);
  return NextResponse.json({ ok: true });
}
