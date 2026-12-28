// Gets one couple's details from the order engine in Google, with a short-lived copy kept at Cloudflare.
export const ENGINE = 'https://script.google.com/macros/s/AKfycbxWqnQlAcEmHB3J6QtK-zzN-WFXTKFOeUxOPV3_5VCWQbFDCdcMcr0kN9l3zHOD0OzP/exec'; // Engine.gs, deployed as a web app

const FRESH = 60;           // seconds before asking Google again
const KEEP = 60 * 60 * 24;  // seconds a copy can stand in if Google is slow or down

// newest: how old, in seconds, a copy may be before Google is asked first, for links whose key may have just been replaced
export async function couple(slug, waitUntil, newest) {
  if (!ENGINE || !/^[a-z0-9-]{1,60}$/.test(slug)) return { status: 'closed' };
  const key = new Request('https://couple.internal/' + slug), cache = caches.default;

  const ask = async () => {
    const r = await fetch(ENGINE + '?action=config&site=' + slug, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    const data = JSON.parse(await r.text());
    if (!data.status) throw new Error('unexpected answer');
    if (data.status === 'closed' && !data.ended) await cache.delete(key);
    else await cache.put(key, new Response(JSON.stringify({ at: Date.now(), data }), { headers: { 'Cache-Control': 'max-age=' + KEEP } }));
    return data;
  };

  const hit = await cache.match(key);
  if (!hit) return ask();
  const { at, data } = await hit.json();
  if (newest !== undefined) return Date.now() - at < newest * 1000 ? data : ask().catch(() => data);
  if (Date.now() - at < FRESH * 1000) return data;
  // a preview can turn live at any time, so check first; a live page can open now and refresh behind the scenes
  if (data.status !== 'live') return ask().catch(() => data);
  waitUntil(ask().catch(() => {}));
  return data;
}
