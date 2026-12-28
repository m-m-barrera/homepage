import { couple } from '../../../site-builder/couple.js';
import { drivePhoto } from '../../../site-builder/drive.js';

// the couple's photo: added on their page, or from a Google Drive file shared as "Anyone with the link"
export async function onRequestGet({ params, waitUntil, env }) {
  const none = new Response('No photo', { status: 404 });
  let c;
  try { c = await couple(String(params.slug).toLowerCase(), waitUntil); } catch (e) { c = {}; }
  if (c.ended) return none;   // its time online is over
  // the photo they added on their own page comes first
  const own = env.PHOTOS && await env.PHOTOS.get(`couple/${String(params.slug).toLowerCase()}/cover`);
  if (own) return new Response(own.body, { headers: { 'Content-Type': own.httpMetadata.contentType || 'image/jpeg', 'Cache-Control': 'public, max-age=300' } });
  return await drivePhoto(c.config && c.config.photo, waitUntil) || none;
}
