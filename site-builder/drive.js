// A photo from Google Drive. It needs to be shared as "Anyone with the link"; until it is, this gives null and nothing is
// kept, so the photo shows as soon as they share it. A good one is kept at Cloudflare for a day.
export async function drivePhoto(id, waitUntil) {
  if (!/^[-\w]{25,}$/.test(id || '')) return null;
  const key = new Request('https://drive.internal/' + id), cache = caches.default, hit = await cache.match(key);
  if (hit) return hit;
  try {
    const r = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1200`, { signal: AbortSignal.timeout(8000) });
    const type = r.headers.get('Content-Type') || '';
    if (!r.ok || !/^image\/(jpeg|png|webp|gif)/.test(type)) return null;
    const body = await r.arrayBuffer(), copy = age => new Response(body, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=' + age } });
    waitUntil(cache.put(key, copy(86400)));
    return copy(3600);
  } catch (e) { return null; }
}
