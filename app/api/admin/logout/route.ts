import { NextResponse } from "next/server";
import { withErrorHandling } from "@/lib/api-utils";
import { destroyAdminSession } from "@/lib/auth";

export const POST = withErrorHandling(async () => {
  await destroyAdminSession();
  return NextResponse.json({ ok: true });
});
