type Entry = { count: number; resetAt: number };

/** In-memory limiter. Good enough for a single-process deployment behind Caddy,
 *  which is what this site runs on. If it ever runs multi-instance this needs to
 *  move to Postgres or Redis, because each process would keep its own counters. */
export class MemoryRateLimiter {
  private hits = new Map<string, Entry>();

  constructor(
    private readonly windowMs: number,
    private readonly max: number,
  ) {}

  check(key: string): { allowed: boolean; retryAfterMs: number } {
    const now = Date.now();
    const entry = this.hits.get(key);

    if (!entry || entry.resetAt <= now) {
      this.hits.set(key, { count: 1, resetAt: now + this.windowMs });
      this.sweep(now);
      return { allowed: true, retryAfterMs: 0 };
    }

    entry.count += 1;
    if (entry.count > this.max) {
      return { allowed: false, retryAfterMs: entry.resetAt - now };
    }
    return { allowed: true, retryAfterMs: 0 };
  }

  /** Drop expired keys so a long-running process does not grow without bound. */
  private sweep(now: number) {
    if (this.hits.size < 500) return;
    for (const [key, entry] of this.hits) {
      if (entry.resetAt <= now) this.hits.delete(key);
    }
  }
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
