export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, number[]>();
  return {
    allow(key: string, now = Date.now()) {
      const fresh = (buckets.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
      if (fresh.length >= limit) {
        buckets.set(key, fresh);
        return false;
      }
      fresh.push(now);
      buckets.set(key, fresh);
      if (buckets.size > 5000) {
        const oldest = buckets.keys().next().value;
        if (oldest) buckets.delete(oldest);
      }
      return true;
    },
  };
}
