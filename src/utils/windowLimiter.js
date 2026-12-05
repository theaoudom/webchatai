// Sliding-window request limiter for the public web tools (/api/slides, /api/speak).
//
// Like utils/rateLimiter.js, state lives in process memory: on serverless each
// instance keeps its own counts and they reset on a cold start. That is fine as a
// fair-use guard; it is not a strict global quota.

/**
 * @param {{max:number, windowMs:number}} opts
 * @returns {(key:string) => {allowed:boolean, retryAfter?:number}} retryAfter in seconds
 */
export function createWindowLimiter({ max, windowMs }) {
  const hits = new Map(); // key -> timestamps inside the window

  return function check(key) {
    const now = Date.now();
    const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (list.length >= max) {
      hits.set(key, list);
      return { allowed: false, retryAfter: Math.ceil((windowMs - (now - list[0])) / 1000) };
    }
    list.push(now);
    hits.set(key, list);

    if (hits.size > 5000) {
      for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k);
    }
    return { allowed: true };
  };
}

/** Best-effort client id for limits: the first forwarded IP (set by Vercel). */
export function clientKey(req) {
  const fwd = req.headers.get('x-forwarded-for') || '';
  return fwd.split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
}
