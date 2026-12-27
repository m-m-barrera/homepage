import { ENGINE } from '../site-builder/couple.js';

// "Find my page" (find/index.html). Google looks the address up and emails the private link to it (find_ in Emails.gs).
// The answer is the same whether or not we know the address. It's personal, so never put it in an address or a log.
const reply = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request }) {
  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin) return reply({ error: 'origin' }, 403);
  if (Number(request.headers.get('Content-Length')) > 2000) return reply({ error: 'email' }, 400);
  const email = String((await request.json().catch(() => null))?.email || '').trim();
  if (email.length > 120 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(email)) return reply({ error: 'email' }, 400);
  if (url.hostname !== 'theguestlistcoph.com' && url.hostname !== 'www.theguestlistcoph.com') return reply({ ok: true, preview: true });   // previews of the website send nothing
  try {
    const r = await fetch(ENGINE, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind: 'find', email }), redirect: 'follow', signal: AbortSignal.timeout(30000) });
    return JSON.parse(await r.text()).ok ? reply({ ok: true }) : reply({ error: 'busy' }, 502);
  } catch (e) { return reply({ error: 'busy' }, 502); }
}
