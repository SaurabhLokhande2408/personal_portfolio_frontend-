/**
 * Lightweight sessionStorage JSON cache with TTL + AbortController fetch timeout.
 * Keeps repeat visits snappy and stops flaky slow connections from hanging spinners.
 */
export async function cachedFetchJson(url, { cacheKey, ttlMs = 30 * 60 * 1000, timeoutMs = 8000 } = {}) {
  const key = cacheKey || `kaizen-cache:${url}`;

  try {
    const raw = window.sessionStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Date.now() - parsed.ts < ttlMs && parsed.data !== undefined) {
        return parsed.data;
      }
    }
  } catch {
    // Ignore sessionStorage errors (private browsing / quota)
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    try {
      window.sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
    } catch {
      // Ignore quota failures
    }
    return data;
  } finally {
    window.clearTimeout(timer);
  }
}
