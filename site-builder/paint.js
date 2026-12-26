// Shows a page in other colours while it's open, for the picker on the homepage. bundle.mjs puts this together with motif.mjs
// and every design's two colours into /colours.js, so the picker and the finished sites always make the same colours.
// Colours.paint(document, 'moody', 'navy blue and gold') changes a page; an empty text brings the design's own colours back.
// A page can also paint itself: demos/svc-ninong-boho.html?motif=navy blue and gold
const ATTRS = ['fill', 'stroke', 'stop-color'], HAS = /#[0-9a-f]{6}\b|rgba?\(/i;
const OLD = Symbol(), pages = new WeakMap();

// 'moody', 'rsvp-boarding' or an add-on's demo, 'svc-photo-wall-kraft' → the design whose colours it has
const which = id => Object.hasOwn(DESIGNS, id) ? id : Object.keys(DESIGNS).filter(k => id.startsWith('svc-') && id.endsWith('-' + k)).sort((a, b) => b.length - a.length)[0] || '';
// the add-on demos have pages of their own, some dark or with dark slides, and show GCash, Maya, bank and chat colours that stay
const BRANDS = ['#2D6BE3', '#1F8A5B', '#3B3F58', '#3F6FE8'];
const design = (id, doc) => {
  const d = DESIGNS[which(id)]; if (!d) return null;
  if (!id.startsWith('svc-')) return { motif: d[0], keep: d[1], light: !!d[2], boost: d[3] };
  const bg = doc && doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue('--bg').trim();
  return { motif: d[0], keep: d[1].concat(BRANDS), light: !/^svc-ty-(credits|wrapped)/.test(id) && /^#[0-9a-f]{6}$/i.test(bg) && lch(bg)[0] > .8 };
};

function paint(doc, id, text) {
  let p = pages.get(doc);
  if (!p) {
    p = { made: new Map(), design: design(id, doc), photos: id.startsWith('svc-photo-wall') };   // before anything is painted
    pages.set(doc, p);
    // pages draw new parts as people tap through them
    p.watch = new doc.defaultView.MutationObserver(list => {
      if (!p.change) return;
      const seen = new Set();
      for (const m of list) {
        if (m.type === 'attributes') seen.add(m.target);
        else for (const n of m.addedNodes) if (n.nodeType === 1) { seen.add(n); n.querySelectorAll('*').forEach(x => seen.add(x)); }
      }
      seen.forEach(n => one(n, p)); p.watch.takeRecords();
    });
    p.watch.observe(doc.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', ...ATTRS] });
  }
  const change = p.design && painter(p.design, text);
  if (!change && !p.change) return;
  // what we painted → what it was, for parts a page makes out of colours we already changed
  const before = p.made, made = new Map();
  p.was = v => v.replace(/#[0-9a-f]{6}\b/gi, c => before.get(c.toUpperCase()) || c);
  p.change = change && (v => v.replace(/#[0-9a-f]{6}\b|rgba?\(\d+,\s*\d+,\s*\d+(?=[,)])/gi, c => {
    const out = c[0] === '#' ? change(c) : change(c + ')').slice(0, -1); if (out !== c && c[0] === '#') made.set(out.toUpperCase(), c); return out;
  }));
  doc.querySelectorAll('*').forEach(n => one(n, p));
  p.made = made; p.was = v => v.replace(/#[0-9a-f]{6}\b/gi, c => made.get(c.toUpperCase()) || c);
  p.watch.takeRecords();
  doc.defaultView.dispatchEvent(new Event('recolour'));   // for drawings on a canvas
}

function one(n, p) {
  if (p.photos && n.closest('svg')) return;   // the photo wall's drawings stand for guests' photos
  const old = n[OLD] || {};
  const put = (key, now, set) => {
    let o = old[key];
    if (!o || o[1] !== now) { if (!now || !HAS.test(now)) return; o = [p.was(now), now]; }
    const next = p.change ? p.change(o[0]) : o[0];
    if (next !== now) set(next);
    old[key] = o; n[OLD] = old;
    return o;
  };
  if (n.localName === 'style') { const o = put('css', n.textContent, v => { n.textContent = v; }); if (o) o[1] = n.textContent; return; }
  for (const a of ATTRS) if (n.hasAttribute(a)) { const o = put(a, n.getAttribute(a), v => n.setAttribute(a, v)); if (o) o[1] = n.getAttribute(a); }
  if (n.style && n.style.length) for (const k of [...n.style]) {
    const o = put('style ' + k, n.style.getPropertyValue(k), v => n.style.setProperty(k, v, n.style.getPropertyPriority(k)));
    if (o) o[1] = n.style.getPropertyValue(k);
  }
}

window.Colours = { paint, read: readMotif, design: id => design(id) };

const mine = new URLSearchParams(location.search).get('motif'), self = /\/demos\/([\w-]+)(\.html)?$/.exec(location.pathname);
if (mine && self) paint(document, self[1], mine);
