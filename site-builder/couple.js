// Gets one couple's details from the order engine in Google, with a short-lived copy kept at Cloudflare.
export const ENGINE = '';   // the web app address, ends in /exec

const FRESH = 60;           // seconds before asking Google again
const KEEP = 60 * 60 * 24;  // seconds a copy can stand in if Google is slow or down

export async function couple(slug, waitUntil) {
  if (!ENGINE || !/^[a-z0-9-]{1,60}$/.test(slug)) return { status: 'closed' };
  const key = new Request('https://couple.internal/' + slug), cache = caches.default;

  const ask = async () => {
    const r = await fetch(ENGINE + '?action=config&site=' + slug, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    const data = JSON.parse(await r.text());
    if (!data.status) throw new Error('unexpected answer');
    if (data.status === 'closed') await cache.delete(key);
    else await cache.put(key, new Response(JSON.stringify({ at: Date.now(), data }), { headers: { 'Cache-Control': 'max-age=' + KEEP } }));
    return data;
  };

  const hit = await cache.match(key);
  if (!hit) return ask();
  const { at, data } = await hit.json();
  if (Date.now() - at < FRESH * 1000) return data;
  // a preview can turn live at any time, so check first; a live page can open now and refresh behind the scenes
  if (data.status !== 'live') return ask().catch(() => data);
  waitUntil(ask().catch(() => {}));
  return data;
}
