// Simple in-memory limit per visitor. It resets when the server restarts.
// Behind a proxy, make sure the proxy sets x-real-ip.
const hits = globalThis.__rateHits || (globalThis.__rateHits = new Map());

export function limited(req, name, max, windowMs = 15 * 60 * 1000) {
  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',').pop().trim() || 'local';
  const key = name + ':' + ip;
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const entry = hits.get(key);
  if (!entry || entry.until < now) {
    hits.set(key, { count: 1, until: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}
