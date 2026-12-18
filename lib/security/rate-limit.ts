import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitResult = { success: boolean; reset: number; remaining: number };

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

let limiter: Ratelimit | null | undefined;

function getUpstash() {
  if (limiter !== undefined) return limiter;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  limiter =
    url && token
      ? new Ratelimit({
          redis: new Redis({ url, token }),
          limiter: Ratelimit.slidingWindow(LIMIT, "10 m"),
          prefix: "skyline:appointments",
          analytics: false,
        })
      : null;
  if (!limiter) {
    console.warn(
      "[rate-limit] UPSTASH_REDIS_REST_URL/TOKEN not set — using a per-instance in-memory limiter. Configure Upstash for persistent limits in production.",
    );
  }
  return limiter;
}

// Fallback for local development: not shared between serverless instances.
const memory = new Map<string, number[]>();

function memoryLimit(key: string): RateLimitResult {
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  memory.set(key, hits);
  if (memory.size > 5000) memory.clear();
  return { success: hits.length <= LIMIT, remaining: Math.max(0, LIMIT - hits.length), reset: hits[0] + WINDOW_MS };
}

export async function limitAppointment(identifier: string): Promise<RateLimitResult> {
  const upstash = getUpstash();
  if (!upstash) return memoryLimit(identifier);
  try {
    const { success, reset, remaining } = await upstash.limit(identifier);
    return { success, reset, remaining };
  } catch (error) {
    // If Redis is unreachable, degrade to the local limiter rather than disabling the form.
    console.error("[rate-limit] Upstash error, falling back to memory limiter", error);
    return memoryLimit(identifier);
  }
}

/** Hash the client IP so raw addresses are never stored in Redis. */
export async function hashIdentifier(ip: string) {
  const salt = process.env.RATE_LIMIT_SALT ?? "skyline-healthcare";
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  return Array.from(new Uint8Array(bytes).slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}
