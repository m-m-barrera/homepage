import { couple } from '../../../../site-builder/couple.js';
import { open, role, readJson } from '../../../../site-builder/extras.mjs';

// One saved picture: p = photo, t = small copy, g = gift QR code, v = photo on the invitation. Photo names can't be guessed.
export async function onRequestGet(ctx) {
  const { env, params, request } = ctx, slug = String(params.slug).toLowerCase(), [kind, id] = params.path || [];
  const none = () => new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (!env.PHOTOS || !/^[a-z0-9-]{1,60}$/.test(slug) || !/^[ptgv]$/.test(kind || '') || !/^[0-9a-f-]{24,40}$/.test(id || '')) return none();
  try { if ((await couple(slug, ctx.waitUntil.bind(ctx))).ended) return none(); } catch (e) { /* Google is slow: show it */ }   // its time online is over
  if (kind === 'p' || kind === 't') {
    const s = await readJson(env.PHOTOS, `wall/${slug}/state.json`, null);
    if (s && s.hidden.includes(id)) {   // a hidden photo opens only for the couple
      let c; try { c = await open(ctx); } catch (e) { return none(); }
      if (await role(request, c) !== 'couple') return none();
    }
  }
  const o = await env.PHOTOS.get(`${kind === 'g' || kind === 'v' ? 'couple' : 'wall'}/${slug}/${kind}/${id}`);
  if (!o) return none();
  return new Response(o.body, { headers: { 'Content-Type': o.httpMetadata.contentType || 'image/jpeg', 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' } });
}
