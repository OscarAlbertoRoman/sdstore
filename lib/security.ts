import { NextRequest } from "next/server";

const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Rate limiter en memoria por proceso. Suficiente para una sola instancia;
 * en un despliegue serverless multi-instancia el límite es "por instancia",
 * no global — es una barrera básica contra abuso, no una garantía dura.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export function sanitizeText(input: string, maxLength = 2000): string {
  return input.trim().replace(/[<>]/g, "").slice(0, maxLength);
}
