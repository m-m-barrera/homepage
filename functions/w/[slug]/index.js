import { ENGINE } from '../../../site-builder/couple.js';
import { render, notice } from '../../../site-builder/render.mjs';
import { open } from '../../../site-builder/extras.mjs';
import { drivePhoto } from '../../../site-builder/drive.js';
import { recolour } from '../../../site-builder/motif.mjs';
import { designs, styles, chatCss, chatJs, formCss, formJs, inviteCss } from '../../../site-builder/bundle.js';

const page = (html, status = 200) => new Response(html, {
  status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

// theguestlistcoph.com/w/miguel-andrea
export async function onRequestGet(ctx) {
  const { params, request, env } = ctx, slug = String(params.slug).toLowerCase();
  let c;
  try { c = await open(ctx); }
  catch (e) { return page(notice('One moment', 'This invitation is taking a while to open. Please refresh the page.'), 503); }
  if (c.expired) return page(notice('This preview has closed', 'Previews stay open for 3 days. If this is your invitation, message The Guestlist Co. and we’ll help you open it again.'), 404);
  if (c.status === 'closed') return page(notice('Not open yet', 'This invitation isn’t open. Please check the link with the person who sent it.'), 404);
  if (c.status === 'incomplete') return page(notice('Almost ready', 'We’re still putting this invitation together.'), 404);

  const { origin } = new URL(request.url), d = c.config, live = c.status === 'live' && !c.sample;
  const own = await env.PHOTOS?.head(`couple/${slug}/cover`).catch(() => null);
  const photo = own ? `/w/${slug}/photo?v=${own.etag.slice(0, 8)}` : await drivePhoto(d.photo, ctx.waitUntil.bind(ctx)) ? `/w/${slug}/photo` : '';
  try {
    return page(render({
      config: {
        ...d, photo, site: slug, apiUrl: ENGINE, demo: !live, isPreview: !live && !c.sample,
        atVenue: !!d.place && (d.details || []).some(x => x.startsWith('Ceremony: ' + d.place)), // "at San Agustin Church" but "in Tagaytay"
        preview: origin + (photo || `/thumbs/${d.opening === false ? 'rsvp-' + d.rsvp : d.design}.jpg`),
        giftsUrl: (d.has || []).includes('gifts') ? `/w/${slug}/gifts` : '',
        demoGuests: [{ id: 'P1', name: 'Juan Dela Cruz', party: 'the Dela Cruz family', seats: 3 }, { id: 'P2', name: 'Andrea Reyes', party: 'you', seats: 1 }]
      },
      design: recolour(designs[d.design], d.motif), style: styles[d.rsvp] && recolour(styles[d.rsvp], d.motif), chatCss, chatJs, formCss, formJs, inviteCss
    }));
  } catch (e) {
    return page(notice('Almost ready', 'We’re still putting this invitation together.'), 500);
  }
}
