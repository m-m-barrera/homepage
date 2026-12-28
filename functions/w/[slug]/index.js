import { notice } from '../../../site-builder/render.mjs';
import { open, FRAME } from '../../../site-builder/extras.mjs';
import { invitationPage } from '../../../site-builder/page.mjs';

const page = (html, status = 200) => new Response(html, {
  status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...FRAME }
});

// theguestlistcoph.com/w/miguel-andrea
export async function onRequestGet(ctx) {
  let c;
  try { c = await open(ctx); }
  catch (e) { return page(notice('One moment', 'This invitation is taking a while to open. Please refresh the page.'), 503); }
  if (c.expired) return page(notice('This preview has closed', 'Previews stay open for 3 days. If this is your invitation, message The Guestlist Co. and we’ll help you open it again.'), 404);
  if (c.ended) return page(notice('This invitation has ended', 'Thank you for celebrating with us. If this is your invitation, message The Guestlist Co.'), 410);
  if (c.status === 'closed') return page(notice('Not open yet', 'This invitation isn’t open. Please check the link with the person who sent it.'), 404);
  if (c.status === 'incomplete') return page(notice('Almost ready', 'We’re still putting this invitation together.'), 404);

  // add-ons ordered on their own have no invitation, so this address only leads to what they do have
  if (c.config.only) return (c.config.has || []).some(k => k === 'seat' || k === 'gifts') ? new Response(null, { status: 302, headers: { Location: `/w/${c.slug}/welcome${c.sample ? new URL(ctx.request.url).search : ''}`, 'Cache-Control': 'no-store' } })
    : page(notice('Nothing to open here', 'If you’re a guest, scan the QR code at the venue or ask your host for the link. If this is your order, open the private page we emailed you.'), 404);

  try {
    return page(await invitationPage(ctx, c));
  } catch (e) {
    return page(notice('Almost ready', 'We’re still putting this invitation together.'), 500);
  }
}
