// /order opens the order form. The homepage's order buttons add what the client picked:
// /order?design=Rustic Garden   /order?rsvp=Boarding pass   /order?design=Boho&addon=QR invite
// "Your order" on the homepage sends everything at once, with one addon= for each add-on:
// /order?pack=Starter&design=Boho&rsvp=Blush&addon=Seat finder&addon=Rush order&event=Debut
// The form's own field numbers and choices are read from the live form by question title, so prices and
// choices can change there without touching this file. If anything fails, the plain form opens.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSd7FbEBgkt5WE6I45QzFTO5HhBvSBIR1QqwnwgIkU3CTR7zNQ/viewform';
const ASKS = { pack: 'Package', event: 'What are we celebrating?', design: 'Which design do you like?', rsvp: 'Which RSVP style do you like?', addon: 'Add-ons (optional)' };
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
  const q = new URL(request.url).searchParams, asks = {};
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
