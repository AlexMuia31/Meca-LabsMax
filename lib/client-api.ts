/** POST JSON to one of the site's API routes. Returns null when the route is missing,
 *  not configured (no API key), slow or failing, so callers can fall back gracefully. */
export async function postJSON<T>(path: string, body: unknown, timeoutMs = 25000): Promise<T | null> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}
