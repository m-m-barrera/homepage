import { couple, ENGINE } from '../../../site-builder/couple.js';
import { render, notice } from '../../../site-builder/render.mjs';
import { designs, chatCss, chatJs } from '../../../site-builder/bundle.js';

const page = (html, status = 200) => new Response(html, {
  status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

// theguestlistcoph.com/w/miguel-andrea
export async function onRequestGet({ params, request, waitUntil }) {
  const slug = String(params.slug).toLowerCase();
  let c;
  try { c = await couple(slug, waitUntil); }
  catch (e) { return page(notice('One moment', 'This invitation is taking a while to open. Please refresh the page.'), 503); }
  if (c.status === 'closed') return page(notice('Not open yet', 'This invitation isn’t open. Please check the link with the couple.'), 404);
  if (c.status === 'incomplete') return page(notice('Almost ready', 'We’re still putting this invitation together.'), 404);

  const { origin } = new URL(request.url), d = c.config, live = c.status === 'live';
  const photo = d.photo ? `/w/${slug}/photo` : '';
  try {
    return page(render({
      config: {
        ...d, photo, site: slug, apiUrl: ENGINE, demo: !live, isPreview: !live,
        atVenue: (d.details || []).some(x => x.startsWith('Ceremony: ' + d.place)), // "at San Agustin Church" but "in Tagaytay"
        preview: origin + (photo || `/thumbs/${d.design}.jpg`),
        demoGuests: [{ id: 'P1', name: 'Juan Dela Cruz', party: 'the Dela Cruz family', seats: 3 }, { id: 'P2', name: 'Andrea Reyes', party: 'you', seats: 1 }]
      },
      design: designs[d.design], chatCss, chatJs
    }));
  } catch (e) {
    return page(notice('Almost ready', 'We’re still putting this invitation together.'), 500);
  }
}
