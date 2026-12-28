// The couple's own page and the invitation form, and the pages that come with Classic and Premium: gifts, seat finder, photo wall and welcome page.
import { SETS_VERSION } from './sets-version.mjs';
import { couple, ENGINE } from './couple.js';
import { designs, styles } from './bundle.js';
import { recolour } from './motif.mjs';
import { dates, notice } from './render.mjs';
import { wording, people, details } from './events.mjs';
import { ownSample } from './sample-answers.js';
import { ICONS } from './icons.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// other websites can't put our pages in a frame and trick people into tapping them; /_headers has the same for plain files
export const FRAME = { 'X-Frame-Options': 'SAMEORIGIN', 'Content-Security-Policy': "frame-ancestors 'self'" };
export const HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex', ...FRAME };
export const page = (html, status = 200) => new Response(html, { status, headers: { ...HEADERS, 'Content-Type': 'text/html; charset=utf-8' } });
export const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...HEADERS, 'Content-Type': 'application/json' } });

// theguestlistcoph.com/w/sample shows every page with made-up details. Nothing is saved.
const SAMPLE = {
  status: 'live', sample: true,
  config: {
    design: 'rustic', couple: 'Miguel & Andrea', date: '2027-06-14', rsvpBy: '2027-04-30', place: 'Tagaytay City',
    details: ['Ceremony: Our Lady of Lourdes Parish, 2:00 PM', 'Reception: Hillcreek Gardens, 5:00 PM', 'Dress code: Garden formal'],
    songChoices: [], photo: '', motif: '', has: ['invite', 'cards', 'gifts', 'save', 'seat', 'photos', 'thanks', 'ninong']
  }
};

// what each package has; keep in step with PACKS in google/Engine.gs
const PACKS = { starter: ['simple'], classic: ['invite', 'cards', 'gifts', 'save'], premium: ['invite', 'cards', 'gifts', 'save', 'seat', 'photos', 'thanks'] };

// the same sample for other events
const SAMPLES = {
  debut: { couple: 'Sofia Reyes', details: ['Ceremony: Blue Leaf Pavilion, 6:00 PM', 'Dress code: Pastel formal'] },
  birthday: { couple: 'Mateo Cruz', eventName: '7th birthday', details: ['Ceremony: Funhouse Tagaytay, 3:00 PM', 'Dress code: Superheroes'] },
  binyag: { couple: 'Baby Elias', details: ['Ceremony: Our Lady of Lourdes Parish, 10:00 AM', 'Reception: Hillcreek Gardens, 12:00 NN'] },
  anniversary: { couple: 'Ramon & Celia', eventName: '50th anniversary', details: ['Ceremony: Hillcreek Gardens, 5:00 PM'] },
  company: { couple: 'Nova Foods', eventName: 'Year-End Party 2027', details: ['Ceremony: Hillcreek Gardens, 6:00 PM', 'Dress code: Smart casual'] },
  other: { couple: 'The Santos Family', eventName: 'Housewarming', details: ['Ceremony: 14 Sampaguita Street, 4:00 PM'] }
};

// Every package has an invitation: 'simple' in Starter, 'invite' (the full one) in Classic and Premium. The full one wins if an order has both.
export const invited = c => (c.has || []).some(k => k === 'invite' || k === 'simple');
export const isSimple = c => invited(c) && !c.has.includes('invite');

// An order with only an RSVP style has no opening scene, unless it comes with an invitation. Its cards and videos use the design that goes with the style.
const withDesign = c => c.rsvp && !c.design && Object.hasOwn(styles, c.rsvp) ? { ...c, design: styles[c.rsvp].pair, opening: invited(c) } : c;

// A private link can be replaced ("New private link" in the Sites tab), so its key is never checked against an old copy.
// Guests' links don't wait for this.
async function current(slug, waitUntil, request) {
  if (!keyOf(request)) return couple(slug, waitUntil);
  const got = await couple(slug, waitUntil, Infinity), who = await role(request, got);
  if (got.status === 'closed') return got;
  return who === 'guest' ? couple(slug, waitUntil) : couple(slug, waitUntil, who ? 60 : 5);
}

export async function open({ params, waitUntil, request }) {
  const slug = String(params.slug).toLowerCase();
  if (slug !== 'sample') { const got = await current(slug, waitUntil, request); return { slug, ...got, config: got.config && withDesign(got.config) }; }
  const q = new URL(request.url).searchParams, c = { ...SAMPLE.config };   // ?design=moody&motif=navy+and+gold to look around
  if (Object.hasOwn(designs, q.get('design') || '')) c.design = q.get('design');
  if (Object.hasOwn(styles, q.get('rsvp') || '')) Object.assign(c, { rsvp: q.get('rsvp'), design: q.has('design') ? c.design : '' });   // ?rsvp=boarding, on its own or with a design
  if (Object.hasOwn(PACKS, q.get('pack') || '')) Object.assign(c, { pack: q.get('pack'), has: PACKS[q.get('pack')] });   // ?pack=classic shows only what that package has
  const only = (q.get('only') || '').split(',').filter(k => SAMPLE.config.has.includes(k) && k !== 'invite');
  if (only.length) Object.assign(c, { only: true, has: only });   // ?only=photos,gifts shows add-ons ordered on their own, with no invitation
  c.motif = (q.get('motif') || '').slice(0, 60);
  c.music = q.get('music') || '';   // ?music=piano (the names are on /music/)
  if (SAMPLES[q.get('event')]) Object.assign(c, SAMPLES[q.get('event')], ownSample(q.get('event'), c.design)?.config, { event: q.get('event') });   // ?event=debut
  if (q.has('tofollow')) Object.assign(c, { place: '', rsvpBy: '', details: [] });   // ?tofollow shows an order with no venue or RSVP deadline yet
  return { slug, ...SAMPLE, mine: q.has('mine'), config: withDesign(c) };
}

const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

function keyOf(request) { const key = request.headers.get('X-Key') || new URL(request.url).searchParams.get('k') || ''; return /^[\w-]{16,64}$/.test(key) ? key : ''; }

// The couple's page and the photo wall each have a secret key in their link. Google only tells us the key's fingerprint.
export async function role(request, c) {
  if (c.sample) return 'couple';
  const key = keyOf(request);
  if (!key || !c.config) return '';
  const h = await hash(key);
  return h === c.config.coupleKey ? 'couple' : h === c.config.guestKey ? 'guest' : '';
}

// Designs that are a whole collection: every service has its own idea, drawn in kit/set-<name>.js and .css. See "Collections" in README.md.
export const COLLECTIONS = { rustic: 'garden', 'event-debut-roses': 'roses', 'event-space-birthday': 'space', 'event-binyag': 'mobile', 'event-corporate': 'badge', 'event-golden-anniv': 'book', filipiniana: 'heritage', 'event-debut-forest': 'forest', 'event-carnival': 'fair', passport: 'passport', 'event-debut-ball': 'ball', 'event-unicorn': 'cake', 'event-baby-shower': 'honey', 'event-christmas-party': 'parol', 'event-graduation': 'school', departures: 'air', latte: 'cafe', celestial: 'stars', 'event-debut': 'mag', 'event-birthday': 'pixel', 'event-gender-reveal': 'pop', 'event-conference': 'talks', 'event-anniversary': 'vinyl', barn: 'barn', 'beach-sunset': 'shore', boho: 'boho', neon: 'neon', theatre: 'stage', 'snow-globe': 'snow', 'event-debut-butterfly': 'wings', 'event-golden-50th': 'gilt', 'event-housewarming': 'house', 'event-grand-opening': 'shop', polaroid: 'snap', typewriter: 'typed', tropical: 'reef', 'event-neon-21st': 'disco', 'event-first-birthday': 'toys', puzzle: 'jigsaw', lanterns: 'aloft', fireworks: 'sparks', 'event-debut-bow': 'tied', 'event-new-year': 'twelve', sunflower: 'field', retro: 'groovy', jeepney: 'jeep', destination: 'trip', 'secret-garden': 'keyhole', 'event-debut-mask': 'masque', 'event-debut-glam': 'flash', 'event-fiesta': 'pista', 'event-monito': 'bunot', 'event-xmas-reunion': 'yule', blinds: 'blinds', calendar: 'cal', cathedral: 'nave', kraft: 'kraft', minimalist: 'bare', moody: 'dusk', peony: 'bloom', photobooth: 'booth', romantic: 'waltz', 'event-outing': 'trek', 'event-team-building': 'relay', 'event-book-launch': 'press', 'event-engagement': 'gem', 'event-bridal-shower': 'tea', 'event-reunion': 'varsity', 'event-retirement': 'lake', 'event-mid-autumn': 'moonrise' };
// When each one went live, in Manila time. Orders made before then keep the look those clients saw, and so does any order whose date
// the order script doesn't send. '9999' = samples only, not live yet.
const SINCE = { rustic: '2026-12-29 01:20', 'event-debut-roses': '2026-12-29 01:20', 'event-space-birthday': '2026-12-29 01:20', 'event-binyag': '2026-12-29 01:20', 'event-corporate': '2026-12-29 01:20', 'event-golden-anniv': '2026-12-29 01:20', filipiniana: '2026-12-29 01:20', 'event-debut-forest': '2026-12-29 01:20', 'event-carnival': '2026-12-29 01:20', passport: '2026-12-29 01:40', 'event-debut-ball': '2026-12-29 01:40', 'event-unicorn': '2026-12-29 01:40', 'event-baby-shower': '2026-12-29 01:40', 'event-christmas-party': '2026-12-29 01:40', 'event-graduation': '2026-12-29 01:40', departures: '2026-12-29 01:54', latte: '2026-12-29 01:54', celestial: '2026-12-29 01:54', 'event-debut': '2026-12-29 01:54', 'event-birthday': '2026-12-29 01:54', 'event-gender-reveal': '2026-12-29 01:54', 'event-conference': '2026-12-29 01:54', 'event-anniversary': '2026-12-29 01:54', barn: '2026-12-29 02:10', 'beach-sunset': '2026-12-29 02:10', boho: '2026-12-29 02:10', neon: '2026-12-29 02:10', theatre: '2026-12-29 02:10', 'snow-globe': '2026-12-29 02:10', 'event-debut-butterfly': '2026-12-29 02:10', 'event-golden-50th': '2026-12-29 02:10', 'event-housewarming': '2026-12-29 02:10', 'event-grand-opening': '2026-12-29 02:10', polaroid: '2026-12-29 02:24', typewriter: '2026-12-29 02:24', tropical: '2026-12-29 02:24', 'event-neon-21st': '2026-12-29 02:24', 'event-first-birthday': '2026-12-29 02:24', puzzle: '2026-12-29 02:24', lanterns: '2026-12-29 02:24', fireworks: '2026-12-29 02:24', 'event-debut-bow': '2026-12-29 02:24', 'event-new-year': '2026-12-29 02:24', sunflower: '2026-12-29 02:39', retro: '2026-12-29 02:39', jeepney: '2026-12-29 02:39', destination: '2026-12-29 02:39', 'secret-garden': '2026-12-29 02:39', 'event-debut-mask': '2026-12-29 02:39', 'event-debut-glam': '2026-12-29 02:39', 'event-fiesta': '2026-12-29 02:39', 'event-monito': '2026-12-29 02:39', 'event-xmas-reunion': '2026-12-29 02:39', blinds: '2026-12-29 04:03', calendar: '2026-12-29 04:03', cathedral: '2026-12-29 04:03', kraft: '2026-12-29 04:03', minimalist: '2026-12-29 04:03', moody: '2026-12-29 04:03', peony: '2026-12-29 04:03', photobooth: '2026-12-29 04:03', romantic: '2026-12-29 04:03', 'event-outing': '2026-12-29 04:15', 'event-team-building': '2026-12-29 04:15', 'event-book-launch': '2026-12-29 04:15', 'event-engagement': '2026-12-29 04:15', 'event-bridal-shower': '2026-12-29 04:15', 'event-reunion': '2026-12-29 04:15', 'event-retirement': '2026-12-29 04:15', 'event-mid-autumn': '2026-12-29 04:15' };
// "Invitation by The Guestlist Co." at the end of the invitation: on the samples and on orders made from this moment (Manila time), so earlier clients' pages stay as they were
const CREDIT_SINCE = '2026-12-29 01:55';
export const credited = c => !!c.sample || String(c.config.ordered || '') >= CREDIT_SINCE;
export const collectionOf = (c, since = SINCE) => (c.sample || String(c.config.ordered || '') >= (since[c.config.design] || '9999')) && COLLECTIONS[c.config.design] || '';

// changes whenever a file in /kit does; worked out once each time the site is updated. Add new kit files here. The collections' own files are too many
// to read on every start, so bundle.mjs works theirs out (SETS_VERSION).
const KIT = ['kit.css', 'lib.js', 'art.js', 'print.js', 'video.js', 'thanks.js', 'ninong.js', 'couple.js', 'looks.js', 'place.js', 'gifts.js', 'seat.js', 'wall.js', 'welcome.js', 'invitation.js', 'invite-fields.js', 'guests.js', 'guest-list.js', 'show.js', 'set.js', 'set.css'];
let version;
export const kitVersion = (env, origin) => version ||= Promise.all(KIT.map(async f => { const r = await env.ASSETS.fetch(new URL('/kit/' + f, origin)); if (!r.ok) throw new Error(f); return r.text(); }))
  .then(async all => (await hash(all.join('\n') + SETS_VERSION)).slice(0, 12)).catch(e => { console.error(e); version = null; return Date.now().toString(36); });

const CLIENT = ['couple', 'invitation', 'guests'];   // pages only the client opens
const TITLES = { gifts: 'Gift registry', seat: 'Find your seat', photos: 'Our photo wall', welcome: 'Welcome', invitation: 'Your invitation', guests: 'Your guest list', show: 'Sample' };

export function shell({ c, slug, kind, body = '', data = {}, scripts, origin, kit }) {
  const d = c.config, D = recolour(designs[d.design], d.motif), when = dates(d.date);
  const set = collectionOf(c), w = wording(d), [first, second] = people(d), title = TITLES[kind] || w.page;
  const pub = {
    slug, base: '/w/' + slug, site: origin + '/w/' + slug, couple: d.couple, first, second, date: d.date, dateLong: when.long, day: when.day, dateWords: when.words, short: when.short,
    only: !!d.only, rsvpBy: d.rsvpBy ? dates(d.rsvpBy).monthDay : '', place: d.place || '', has: d.has || [], live: c.status === 'live', sample: !!c.sample, pack: d.pack || '', design: d.design, set, colours: D.chat, fonts: D.fonts,
    engine: c.sample ? '' : ENGINE, details: details(d, w), words: w, ...data
  };
  const vars = Object.entries(D.chat).map(([k, v]) => `--${k}:${v}`).join(';');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(d.couple)} · ${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="${D.chat.bg}">${CLIENT.includes(kind) ? '\n' + ICONS : ''}
<meta property="og:title" content="${esc(d.couple)} · ${esc(title)}">
<meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(D.fonts)}">
<link rel="stylesheet" href="/k/${kit}/kit.css">${set ? `\n<link rel="stylesheet" href="/k/${kit}/set.css">\n<link rel="stylesheet" href="/k/${kit}/set-${set}.css">` : ''}
<style>:root{${vars}}</style>
</head>
<body class="${kind}${set ? ' set' : ''}">
${c.sample ? '<p class="ribbon">Sample. Nothing you do here is saved.</p>' : c.status !== 'live' ? '<p class="ribbon">Preview. This isn’t open to guests yet.</p>' : ''}
<div class="page">
${CLIENT.includes(kind) ? '' : `<div class="top"><p class="eyebrow">${TITLES[kind]}</p><h1>${esc(d.couple)}</h1></div>`}
<div id="app">${body}</div>
<noscript><p class="note">Please turn on JavaScript to use this page.</p></noscript>
</div>
<script>window.KIT=${JSON.stringify(pub).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '')};</script>
${scripts.map(s => `<script type="module" src="/k/${kit}/${s}"></script>`).join('\n')}
</body>
</html>
`;
}

// Opens one of the extra pages, or says kindly why it can't.
export async function extra(ctx, { need, kind, scripts, locked, data }) {
  let c;
  try { c = await open(ctx); } catch (e) { return page(notice('One moment', 'This page is taking a while to open. Please refresh it.'), 503); }
  if (c.expired) return page(notice('This preview has closed', 'Previews stay open for 3 days. If this is your order, message The Guestlist Co. and we’ll help you open it again.'), 404);
  if (c.ended) return page(notice('This page has closed', 'Its time online is over. If this is your order, reply to our last email or message The Guestlist Co.'), 410);
  if (c.status === 'closed') return page(notice('Not open yet', 'This page isn’t open. Please check the link with the person who sent it.'), 404);
  if (c.status === 'incomplete') return page(notice('Almost ready', 'We’re still putting this page together.'), 404);
  if (need && !(need === 'invite' ? invited(c.config) : (c.config.has || []).includes(need))) return page(notice('Nothing here', 'Please check the link with ' + wording(c.config).host + '.'), 404);
  const who = await role(ctx.request, c);
  if (locked && who !== 'couple' && who !== locked) return page(notice('Please use the full link', kind === 'couple' || kind === 'guests' ? 'Open the newest link we sent you. If you can’t find it, we can email it to you again.' : 'Scan the QR code at the venue, or ask ' + wording(c.config).host + ' for the link.', locked === 'couple' && ['/find/', 'Find my page']), 403);
  try {
    const { origin } = new URL(ctx.request.url);
    return page(shell({ c, slug: c.slug, kind, scripts, origin, kit: await kitVersion(ctx.env, origin), data: data ? await data(ctx, c, who) : {} }));
  } catch (e) {
    console.error(e);
    return page(notice('Almost ready', 'We’re still putting this page together.'), 500);
  }
}

export async function readJson(bucket, key, fallback) {
  const o = bucket && await bucket.get(key);
  return o ? o.json() : fallback;
}
export const NO_GIFTS = { message: '', items: [] };
// Guests only get the gift registry link once the client has filled it in. Previews always show it, so the client sees where it goes.
export const giftsOpen = async (env, c) => (c.config.has || []).includes('gifts') && (c.sample || c.status !== 'live' || !env.PHOTOS
  || await readJson(env.PHOTOS, `couple/${c.slug}/gifts.json`, NO_GIFTS).then(g => !!g.items?.length, () => true));
export const sampleGifts = c => wording(c.config).type === 'wedding' ? SAMPLE_GIFTS : { ...SAMPLE_GIFTS, message: '' };   // blank = the usual words for that event
const SAMPLE_GIFTS = {
  message: 'Your presence is the best gift. If you’d like to bless our new home, here’s how.',
  items: [{ type: 'GCash', name: 'Andrea R. Santos', number: '0917 000 0000', qr: '' }, { type: 'Maya', name: 'Andrea R. Santos', number: '0918 000 0000', qr: '' }, { type: 'BPI', name: 'Miguel A. Dela Cruz', number: '0000 0000 00', qr: '' }]
};
