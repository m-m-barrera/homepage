import { couple } from '../../../site-builder/couple.js';

// the couple's photo: added on their page, or from a Google Drive file shared as "Anyone with the link"
export async function onRequestGet({ params, waitUntil, env }) {
  const none = new Response('No photo', { status: 404 });
  // the photo they added on their own page comes first
  const own = env.PHOTOS && await env.PHOTOS.get(`couple/${String(params.slug).toLowerCase()}/cover`);
  if (own) return new Response(own.body, { headers: { 'Content-Type': own.httpMetadata.contentType || 'image/jpeg', 'Cache-Control': 'public, max-age=300' } });
  let c;
  try { c = await couple(String(params.slug).toLowerCase(), waitUntil); } catch (e) { return none; }
  const id = c.config && c.config.photo;
  if (!/^[-\w]{25,}$/.test(id || '')) return none;
  const r = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1200`, { cf: { cacheTtl: 86400, cacheEverything: true } });
  const type = r.headers.get('Content-Type') || '';
  if (!r.ok || !/^image\/(jpeg|png|webp|gif)/.test(type)) return none;
  return new Response(r.body, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=3600' } });
}
