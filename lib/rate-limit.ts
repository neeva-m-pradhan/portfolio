import { NextRequest } from "next/server";

const buckets = new Map<string, { count: number; resetAt: number }>();

// Best-effort per-instance limiter (no external service). Good enough for a
// low-traffic personal site; not a substitute for a shared store like Upstash
// if traffic grows or abuse gets serious.
export function isRateLimited(req: NextRequest, key: string, limit: number, windowMs: number): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const bucket = buckets.get(bucketKey);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return false;
  }

  bucket.count += 1;
  return bucket.count > limit;
}
