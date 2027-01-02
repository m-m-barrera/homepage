// /order opens the checkout on the homepage. With form=1 it opens the Google Form instead, our backup,
// filled in with what the client picked:
// /order?design=Rustic Garden   /order?rsvp=Boarding pass   /order?design=Boho&addon=QR invite
// "Your order" on the homepage sends everything at once, with one addon= for each add-on:
// /order?pack=Starter&design=Boho&rsvp=Blush&addon=Seat finder&addon=Rush order&event=Debut&motif=sage and gold
// The form's own field numbers and choices are read from the live form by question title, so prices and
// choices can change there without touching this file. If anything fails, the plain form opens.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSd7FbEBgkt5WE6I45QzFTO5HhBvSBIR1QqwnwgIkU3CTR7zNQ/viewform';
const ASKS = { pack: 'Package', event: 'What are we celebrating?', design: 'Which design do you like?', rsvp: 'Which RSVP style do you like?', motif: 'Motif or colours', addon: 'Add-ons (optional)' };
const clean = v => String(v || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 60);
const same = v => v.replace(/[‘’]/g, "'").toLowerCase();

// question title → { id, choices }
export function questions(html) {
  const found = /FB_PUBLIC_LOAD_DATA_\s*=\s*([\s\S]*?);\s*<\/script>/.exec(html), out = {};
  if (found) for (const q of JSON.parse(found[1])[1][1]) {
    const field = q[4] && q[4][0];
    if (field) out[String(q[1]).trim()] = { id: field[0], choices: (field[1] || []).map(c => String(c[0])) };
  }
  return out;
}

export function filled(form, asks) {
  const url = new URL(FORM);
  for (const k of Object.keys(ASKS)) {
    const q = form[ASKS[k]];
    if (!q) continue;
    for (const want of [].concat(asks[k] || []).slice(0, 12).map(clean).filter(Boolean)) {
      // a choice must match the form's own text; a package's or an add-on's text ends with its price
      const value = q.choices.length ? q.choices.find(c => same(c) === same(want)) || q.choices.find(c => (k === 'addon' || k === 'pack') && same(c).startsWith(same(want))) : want;
      if (value && !url.searchParams.getAll('entry.' + q.id).includes(value)) url.searchParams.append('entry.' + q.id, value);
    }
  }
  if ([...url.searchParams].length) url.searchParams.set('usp', 'pp_url');
  return url.href;
}

export async function onRequestGet({ request }) {
  const url = new URL(request.url), q = url.searchParams, asks = {};
  if (!q.has('form')) return new Response(null, { status: 302, headers: { Location: '/' + url.search + '#checkout', 'Cache-Control': 'no-store' } });
  for (const k of Object.keys(ASKS)) asks[k] = k === 'addon' ? q.getAll(k) : [q.get(k)];
  let to = FORM;
  if (Object.values(asks).flat().some(Boolean)) {
    try {
      const res = await fetch(FORM, { cf: { cacheTtl: 300, cacheEverything: true }, signal: AbortSignal.timeout(4000) });
      if (res.ok) to = filled(questions(await res.text()), asks);
    } catch (e) { /* the plain form still works */ }
  }
  return new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store' } });
}

// ---------- the homepage's checkout ----------
// It sends the whole order here, and we fill in the same Google Form, so orders reach the same Orders Sheet.
// Nothing is sent unless every answer has a place in the form and the total is the one the client saw.
// The answers hold names and phone numbers: never put them in an address or a log.
const DETAILS = {
  name: ['Your name', 100], social: ['Your Facebook or Instagram name', 100], mobile: ['Mobile number', 40], email: ['Your email address', 120],
  pack: [ASKS.pack], addon: [ASKS.addon], design: [ASKS.design, 60], rsvp: [ASKS.rsvp], meals: ['Meal choices', 300], trivia: ['Trivia question', 600],
  event: [ASKS.event], named: ['What is the event called?', 60], names: ['Names as they should appear', 60], date: ['Event date'], main: ['Main venue and time', 200],
  second: ['Second venue and time', 200], by: ['RSVP deadline'], motif: [ASKS.motif, 200], dress: ['Dress code', 200], guests: ['How many guests?', 60],
  songs: ['Song choices for the RSVP chat', 200], music: ['Music for your invitation'], notes: ['Anything else we should know?', 1500]
};
const NEEDED = ['name', 'mobile', 'email', 'pack', 'design', 'event', 'names', 'date', 'guests'];
// what each package already has, as in PACKS in site-builder/google/Engine.gs
const INSIDE = { Classic: ['QR invite', 'Gift registry', 'Save-the-date video'] };
INSIDE.Premium = INSIDE.Classic.concat('Seat finder', 'Guest photo wall', 'Thank-you video');
const pesos = s => { const m = /₱(\d[\d,]*)/.exec(s); return m ? Number(m[1].replace(/,/g, '')) : 0; };
const isDay = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
const tidy = (v, max) => String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max || 100);

// → { body } to send to the form, or { error }
export function orderBody(form, o) {
  const v = {}, bad = {}, body = new URLSearchParams();
  for (const k of Object.keys(DETAILS)) v[k] = k === 'addon' ? [].concat(o.addon || []).slice(0, 12).map(x => tidy(x)) : tidy(o[k], DETAILS[k][1]);
  if (v.pack === 'Add-ons only' && !v.guests) v.guests = 'Not asked, no RSVP in this order';   // the form insists on an answer
  for (const k of NEEDED) if (!v[k]) bad[k] = 'Please fill this in.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) bad.email = 'Please check this email address.';
  for (const k of ['date', 'by']) if (v[k] && !isDay(v[k])) bad[k] = 'Please check this date.';
  if (Object.keys(bad).length) return { error: 'fields', fields: bad };
  let sum = 0;
  for (const k of Object.keys(DETAILS)) {
    const q = form[DETAILS[k][0]];
    for (const want of [].concat(v[k]).filter(Boolean)) {
      if (!q) return { error: 'form' };   // the question was renamed or removed: don't drop an answer without telling anyone
      const id = 'entry.' + q.id;
      if (k === 'date' || k === 'by') { const [y, m, d] = want.split('-'); body.set(id + '_year', y); body.set(id + '_month', String(+m)); body.set(id + '_day', String(+d)); continue; }
      const value = q.choices.length ? q.choices.find(c => same(c) === same(want)) || q.choices.find(c => (k === 'addon' || k === 'pack') && same(c).startsWith(same(want) + ' ')) : want;
      if (!value) return { error: 'price' };
      if (k === 'pack' || k === 'addon' && !(INSIDE[v.pack] || []).includes(want)) sum += pesos(value);
      body.append(id, value);
    }
  }
  if (v.pack === 'Add-ons only' && !v.addon.length) return { error: 'fields', fields: { pack: 'Please choose a package or an add-on.' } };
  // these can't stand alone: the QR invite opens an invitation, and the other two change something else in the order
  if (v.pack === 'Add-ons only' && (v.addon.includes('QR invite') || v.addon.every(x => ['Custom theme', 'Rush order'].includes(x)))) return { error: 'fields', fields: { pack: 'Please choose a package too.' } };
  return sum === Number(o.total) ? { body } : { error: 'price' };
}

const reply = (o, status) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
export async function onRequestPost({ request }) {
  let o;
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply({ error: 'origin' }, 403);
  try {
    const text = await request.text(); if (text.length > 20000) return reply({ error: 'size' }, 413);
    o = JSON.parse(text); if (!o || typeof o !== 'object') throw new Error();
  } catch (e) { return reply({ error: 'body' }, 400); }
  if (o.website) return reply({ error: 'body' }, 400);   // only a robot fills in the hidden box
  let page, made;
  try {
    const res = await fetch(FORM, { cf: { cacheTtl: 300, cacheEverything: true }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error();
    page = await res.text(); made = orderBody(questions(page), o);
  } catch (e) { return reply({ error: 'form' }, 502); }
  if (made.error) return reply({ error: made.error, fields: made.fields }, made.error === 'fields' ? 400 : made.error === 'price' ? 409 : 502);
  made.body.set('fvv', '1'); made.body.set('pageHistory', '0');
  try {
    const res = await fetch(FORM.replace('viewform', 'formResponse'), { method: 'POST', body: made.body, headers: { 'Accept-Language': 'en' }, signal: AbortSignal.timeout(25000) });
    const html = await res.text();
    if (sent(page, res.ok, html)) return reply({ ok: true }, 200);
    // Google shows the questions again when it refuses an answer, so nothing was saved
    return reply({ error: res.status >= 400 && res.status < 500 || /name="entry\.\d+/.test(html) ? 'refused' : 'unsure' }, 502);
  } catch (e) { return reply({ error: 'unsure' }, 504); }
}
// Google's page after an order was saved shows the form's own thank-you message and no questions
export function sent(form, ok, html) {
  let thanks = ''; try { thanks = /^[\w !,.]*/.exec(JSON.parse(/FB_PUBLIC_LOAD_DATA_\s*=\s*([\s\S]*?);\s*<\/script>/.exec(form)[1])[1][2][0])[0]; } catch (e) { /* no message set */ }
  return ok && thanks.length > 6 && html.includes(thanks) && !/name="entry\.\d+/.test(html);
}
