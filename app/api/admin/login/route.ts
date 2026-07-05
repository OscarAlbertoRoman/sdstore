import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { withErrorHandling } from "@/lib/api-utils";
import { createAdminSession, verifyAdminPassword } from "@/lib/auth";
import { getClientIp, rateLimit } from "@/lib/security";

const schema = z.object({ password: z.string().min(1) });

export const POST = withErrorHandling(async (req: NextRequest) => {
  if (!rateLimit(`admin-login:${getClientIp(req)}`, 5, 60_000)) {
    return NextResponse.json({ error: "Demasiados intentos. Probá de nuevo en un minuto." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Contraseña requerida." }, { status: 400 });
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    return NextResponse.json({ error: "Contraseña incorrecta." }, { status: 401 });
  }

  await createAdminSession();
  return NextResponse.json({ ok: true });
});
