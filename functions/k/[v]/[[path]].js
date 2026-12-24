// /k/<version>/couple.js gives /kit/couple.js. Browsers keep files for hours, so the version in the address changes
// whenever a file in /kit does. That way a page never mixes old files with new ones. See kitVersion in extras.mjs.
export async function onRequestGet({ params, request, env }) {
  const path = (params.path || []).join('/');
  if (!/^[\w-]+(\/[\w-]+)*\.(m?js|css)$/.test(path)) return new Response('Not found', { status: 404 });
  const r = await env.ASSETS.fetch(new URL('/kit/' + path, request.url));
  if (!r.ok || /html/.test(r.headers.get('Content-Type'))) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(r.body, { headers: { 'Content-Type': path.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
