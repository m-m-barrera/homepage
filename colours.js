// Made by site-builder/bundle.mjs from motif.mjs and paint.js. Change those, not this one.
(function () {
// Matches a design to the couple's motif: "dusty rose and sage" or "#C48A8A, #9CAF88".
// Each design names its two main colours in "motif". Every shade of those takes on the couple's hue
// and keeps its own lightness, so text stays as readable as in the original (see "deeper" for the one exception).

const NAMES = {
  'dusty rose': '#C48A8A', 'dusty pink': '#D4A5A5', 'old rose': '#B76E79', 'rose gold': '#B76E79', 'blush pink': '#E8B4B8', 'blush': '#E8B4B8',
  'hot pink': '#E0438A', 'fuchsia': '#C2256E', 'magenta': '#B5246B', 'pink': '#E27FA0', 'rose': '#C2566E', 'mauve': '#A07A94',
  'burgundy': '#7A1F2F', 'maroon': '#6E1423', 'wine': '#6B2137', 'oxblood': '#5E1A1F', 'marsala': '#8C4048', 'red': '#B3202C', 'pula': '#B3202C',
  'terracotta': '#C0623F', 'burnt orange': '#BF5A24', 'rust': '#A6492A', 'copper': '#B0693E', 'coral': '#EE7A63', 'peach': '#F0A985', 'apricot': '#EFA574', 'orange': '#E07B2C',
  'mustard': '#CC9A2B', 'marigold': '#E8A020', 'yellow': '#E5B72E', 'dilaw': '#E5B72E', 'gold': '#B98E3C', 'ginto': '#B98E3C', 'champagne': '#C9AE84', 'beige': '#BFA98A',
  'nude': '#C7A58E', 'cream': '#CDBB95', 'ivory': '#CFC3A5', 'brown': '#7A5235', 'mocha': '#7D5A46', 'chocolate': '#5C3A26', 'taupe': '#8F8072',
  'sage green': '#8A9F7B', 'sage': '#8A9F7B', 'olive': '#76793B', 'moss': '#66743C', 'emerald': '#0F7A55', 'forest green': '#2C5A3A', 'hunter green': '#2F5B41',
  'eucalyptus': '#6F9484', 'mint': '#6DBE9C', 'green': '#3F7D4B', 'berde': '#3F7D4B', 'teal': '#1F7F80', 'turquoise': '#2BA6A3', 'aqua': '#3FAFB5',
  'dusty blue': '#7F9BB5', 'powder blue': '#92B4D0', 'baby blue': '#8DB9DC', 'sky blue': '#6FAEDB', 'navy blue': '#1F3156', 'navy': '#1F3156', 'midnight blue': '#1C2748',
  'royal blue': '#2B4EA8', 'steel blue': '#4F7396', 'blue': '#3265A8', 'asul': '#3265A8', 'periwinkle': '#8088C9', 'lavender': '#9C86C2', 'lilac': '#B093C6',
  'plum': '#6B3358', 'eggplant': '#4B2A4A', 'violet': '#6D4A9C', 'purple': '#6A3F8E', 'silver': '#9A9DA3', 'gray': '#83868B', 'grey': '#83868B', 'black': '#3A3A3A', 'white': '#BDBAB4',
  'light pink': '#E8A9BD', 'salmon': '#E8907C', 'crimson': '#A81C32', 'scarlet': '#C4281F', 'burnt sienna': '#B5563A', 'bronze': '#96713A', 'khaki': '#A9986B', 'tan': '#B8956A',
  'light green': '#8DBB85', 'dark green': '#24503A', 'jade': '#2E8B6B', 'seafoam': '#7FBFA8', 'light blue': '#8FBCE0', 'dark blue': '#22366B', 'tiffany blue': '#4DB8B0',
  'cobalt': '#2A4FA0', 'sapphire': '#23479B', 'cerulean': '#3C86B8', 'indigo': '#3D3A84', 'ube': '#7B5BA0', 'charcoal': '#4A4C50', 'off-white': '#C8C2B4', 'off white': '#C8C2B4', 'dirty white': '#C8C2B4'
};
// "emerald green" is one colour, not emerald and green
Object.entries({
  green: 'emerald olive moss mint teal eucalyptus jade seafoam', blue: 'teal turquoise aqua periwinkle cobalt sapphire cerulean', pink: 'fuchsia magenta rose coral peach salmon mauve', red: 'burgundy maroon wine oxblood marsala crimson scarlet rust',
  purple: 'lavender lilac plum eggplant mauve violet', gold: 'champagne', yellow: 'mustard marigold', orange: 'rust terracotta coral peach', brown: 'chocolate mocha taupe copper bronze', white: 'ivory cream'
}).forEach(([word, list]) => list.split(' ').forEach(n => { NAMES[n + ' ' + word] = NAMES[n]; }));
const byLength = Object.keys(NAMES).sort((a, b) => b.length - a.length);
const finder = new RegExp('#[0-9a-f]{6}\\b|\\b(?:' + byLength.join('|') + ')\\b', 'gi');

// the first two colours named in the text
function readMotif(text) {
  const found = (String(text || '').match(finder) || []).map(x => x[0] === '#' ? x.toUpperCase() : NAMES[x.toLowerCase()]);
  return [...new Set(found)].slice(0, 2);
}

// every colour named in the text, for the dress code: "sage, #C0623F" → [['Sage', '#8A9F7B'], ['', '#C0623F']], up to 6
const CLOTH = { white: '#FFFFFF', black: '#1E1C1C', ivory: '#F6EFDC', cream: '#F1E6CB', nude: '#DDBFA8', beige: '#D9C6A5', 'ivory white': '#F6EFDC', 'cream white': '#F1E6CB', 'off-white': '#F5F1E8', 'off white': '#F5F1E8', 'dirty white': '#F1ECDF' };   // clothes are shown in their true colours
const hues = text => (String(text || '').match(finder) || []).slice(0, 6).map(x => x[0] === '#' ? ['', x.toUpperCase()] : [x[0].toUpperCase() + x.slice(1).toLowerCase(), CLOTH[x.toLowerCase()] || NAMES[x.toLowerCase()]]);

const lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const gam = v => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055;

// hex → lightness, strength, hue (OKLCH), and back
function lch(hex) {
  const [r, g, b] = [1, 3, 5].map(i => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b),
    s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  const L = .2104542553 * l + .793617785 * m - .0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
function hex([L, C, h]) {
  for (; ; C *= .95) {
    const A = C * Math.cos(h), B = C * Math.sin(h);
    const l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
    if (C < .002 || rgb.every(v => v > -.002 && v < 1.002)) return '#' + rgb.map(v => Math.round(255 * gam(Math.min(1, Math.max(0, v)))).toString(16).padStart(2, '0')).join('').toUpperCase();
  }
}
const apart = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

const isPale = bg => lch(bg)[0] > .7;
const isLight = d => { if ('light' in d) return d.light; const bg = d.look ? d.look.bg : d.chat ? d.chat.bg : ''; return /^#[0-9a-f]{6}$/i.test(bg) && lch(bg)[0] > .8; };

// what turns any text with colours in it (CSS, HTML, one colour) into the couple's colours, or null when nothing changes
function painter(design, text) {
  const want = readMotif(text).map(lch);
  if (!want.length || !design.motif) return null;
  const from = design.motif.map(lch), keep = new Set((design.keep || []).map(x => x.toUpperCase()));
  const to = from.map((f, i) => want[i] || null);
  // On a light page a dark choice, like navy, may also darken the design's own main colours, or it would come out as a pale blue.
  // Darker words and buttons are still easy to read there. A lighter choice never lightens them.
  const deeper = to.map((t, i) => t && isLight(design) && from[i][0] <= .73 ? Math.min(0, t[0] - from[i][0]) : 0);
  const swap = c => {
    if (keep.has(c.toUpperCase())) return c;
    const [L, C, h] = lch(c);
    if (C < .008) return c;                                    // white, black and true greys stay
    const i = from.length > 1 && apart(h, from[1][2]) < apart(h, from[0][2]) ? 1 : 0;
    if (!to[i]) return c;
    const strength = Math.min(design.boost || 1.5, to[i][1] / Math.max(from[i][1], design.boost ? .008 : .03));
    const near = Math.max(0, 1 - Math.max(0, Math.abs(L - from[i][0]) - .05) / .12);   // 1 for the main colour itself, 0 for pale and dark shades
    return hex([Math.max(Math.min(L, to[i][0]), L + deeper[i] * near), C * strength, to[i][2]]);
  };
  return v => v.replace(/#[0-9a-f]{6}\b/gi, swap)
    .replace(/rgb(a?)\((\d+),\s*(\d+),\s*(\d+)(?=[,)])/g, (_, a, ...n) => { const c = swap('#' + n.slice(0, 3).map(x => (+x).toString(16).padStart(2, '0')).join('')); return 'rgb' + a + '(' + [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).join(','); });
}

function recolour(design, text) {
  const paint = painter(design, text);
  if (!paint) return design;
  const walk = v => typeof v === 'string' ? paint(v)
    : v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'fonts' ? x : k === 'marks' ? x.map(walk) : walk(x)])) : v;
  return walk(design);
}

const DESIGNS = {"rsvp-chat":[["#3F6FE8","#C76B6B"],[],1],"barn":[["#C47A3A","#8B5A3C"],[],1],"beach-sunset":[["#F57C51","#5B7DB1"],[],1],"blinds":[["#D2691E","#8C8474"],[],1],"boho":[["#B85F3C","#D9BE96"],[],1],"calendar":[["#D7263D","#1E2A36"],[],1],"cathedral":[["#B08A3E","#7C6A8E"],[],1],"celestial":[["#26305C","#E8D5A3"],[],0],"departures":[["#FFC940","#2A2A30"],[],0],"destination":[["#E76F51","#1E3A34"],[],1],"event-anniversary":[["#C9CED6","#C9B79A"],["#1C1712","#241E18","#2B241D","#3D342A","#121212","#1E1E1E"],0,4],"event-baby-shower":[["#E0A800","#FFE58A"],[],1],"event-binyag":[["#6B8FBF","#E0B45A"],[],1],"event-birthday":[["#FF4F9A","#4FF0E2"],["#14102E","#1E1842","#2A2258","#463A86"],0],"event-book-launch":[["#2E6F95","#A8794E"],["#1F1F1F","#2B2B2B","#444444","#E7E4DE"],1],"event-bridal-shower":[["#D9A5B3","#C98B5E"],[],1],"event-carnival":[["#EF233C","#3A86FF"],[],1],"event-christmas-party":[["#E63946","#FFD166"],[],0],"event-conference":[["#7CC6FE","#A3A3E0"],["#0E1726","#1B1B1F","#2A2A30"],0],"event-corporate":[["#7C6CF0","#6CF0C2"],["#0E1116","#161A22","#1D2330","#2A3140","#F5F7FA"],0],"event-debut-ball":[["#1E2F63","#D9B45B"],[],0],"event-debut-bow":[["#E58FAA","#B25272"],[],1],"event-debut-butterfly":[["#8E6BBF","#D98FB5"],[],1],"event-debut-forest":[["#1B4637","#F2D27A"],[],0],"event-debut-glam":[["#FF5FA2","#FFD1E3"],["#160E14"],0],"event-debut-mask":[["#6B2FA0","#E0B65A"],[],0],"event-debut-roses":[["#A8293F","#6F8463"],[],1],"event-debut":[["#7A2E3A","#C9A28E"],[],1],"event-engagement":[["#8E2436","#E2C072"],[],0],"event-fiesta":[["#E63946","#FFB703"],[],1],"event-first-birthday":[["#F26B8A","#FFD166"],[],1],"event-gender-reveal":[["#E86FA4","#4C93E8"],[],1],"event-golden-50th":[["#D4AF37","#E6D3A8"],["#141414","#1F1F1F","#2A2A2A"],0],"event-golden-anniv":[["#4A1F1F","#B8902F"],[],0],"event-graduation":[["#1D3A6E","#E9B949"],[],0],"event-grand-opening":[["#2E5E4E","#E4572E"],[],1],"event-housewarming":[["#B4532A","#E9B949"],["#3E4A66","#2B3A55"],1],"event-mid-autumn":[["#7A1020","#F4A300"],[],0],"event-monito":[["#E63946","#1E6B4A"],[],0],"event-neon-21st":[["#39FF88","#7FD9FF"],["#0F1020","#171930","#1E2140","#28304A","#EAF6FF"],0],"event-new-year":[["#FFD166","#7CF5FF"],["#0B0B1E","#1B1B3D","#14142E","#1F1F42"],0],"event-outing":[["#FF8C42","#5B9BD5"],[],1],"event-retirement":[["#B4532A","#FFB347"],[],1],"event-reunion":[["#1F2D4A","#E9C46A"],[],1],"event-space-birthday":[["#6B4FD0","#FFD166"],[],0],"event-team-building":[["#2BB673","#FFC93C"],[],1],"event-unicorn":[["#B57EDC","#FFC6E0"],[],1],"event-xmas-reunion":[["#C0392B","#1E5631"],[],1],"filipiniana":[["#2E4A2C","#9A7530"],[],1],"fireworks":[["#0D1430","#FFC94A"],[],0],"jeepney":[["#D7263D","#1B5FAA"],["#9CC46B"],1],"kraft":[["#7A8B5C","#C9A27A"],[],1],"lanterns":[["#2B2650","#F29E4C"],[],0],"latte":[["#6F4A30","#E9C48A"],["#8A5A3C","#6F4A31","#EAD7BE","#F8EEDF"],1],"minimalist":[["#726B64","#69727B"],[],1,12],"moody":[["#8E2B35","#C9A96E"],["#FFC765"],0],"neon":[["#FF4FD8","#B9ABCF"],["#17121F","#1F182B","#2A2140","#43345F","#3A3050"],0],"passport":[["#0E2A47","#6B1E2E"],["#D9B76E"],0],"peony":[["#C2738A","#6E8463"],[],1],"photobooth":[["#D64545","#3A2A2E"],[],1],"polaroid":[["#B4532A","#C9B9A3"],[],1],"puzzle":[["#6C63FF","#FF8FA3"],[],1],"retro":[["#D2541A","#E9A92E"],[],1],"romantic":[["#A8665E","#C2A15F"],[],1],"rustic":[["#5E6B4E","#A5673F"],["#FFD98A","#FFC75A"],1],"secret-garden":[["#3E5A36","#8A6D3B"],[],1],"snow-globe":[["#B23A48","#2F4858"],[],1],"sunflower":[["#7A4E1D","#F6B71C"],[],1],"theatre":[["#8E1B22","#C9A04E"],["#FFD98A"],0],"tropical":[["#BF4826","#1E8C86"],[],1],"typewriter":[["#9C2F2F","#8A7A5E"],[],1],"rsvp-angpao":[["#C8102E","#E8C36A"],[],0],"rsvp-bingo":[["#22223B","#FFD166"],[],0],"rsvp-blush":[["#EBCFC6","#5A3E2B"],[],1],"rsvp-boarding":[["#1E3A5F","#B4432E"],[],1],"rsvp-cassette":[["#E85D3A","#F7D774"],[],1],"rsvp-cinema":[["#3A3550","#F2C14E"],[],0],"rsvp-departures":[["#1B1B22","#FFC940"],[],0],"rsvp-fest":[["#2A1450","#FF6B2C"],[],0],"rsvp-fiesta":[["#17766B","#E63946"],[],1],"rsvp-fortune":[["#C2410C","#E9A44C"],[],1],"rsvp-heritage":[["#6B4630","#D9A441"],[],0],"rsvp-hotel":[["#2F4148","#C8A96A"],[],0],"rsvp-kape":[["#00704A","#EADBC8"],[],1],"rsvp-library":[["#6B3E26","#F6E9C8"],["#B4202A"],1],"rsvp-menu":[["#1F3B2D","#F2D49B"],[],0],"rsvp-newspaper":[["#D9D4C7","#FBF8F1"],[],1],"rsvp-now-playing":[["#1ED760","#3A3A3A"],[],0],"rsvp-postcard":[["#1D4E89","#C8102E"],[],1],"rsvp-quiz":[["#5B5BD6","#F7C6D9"],[],1],"rsvp-raffle":[["#D62828","#F7B32B"],[],1],"rsvp-recipe":[["#B5452B","#E7DCCB"],[],1],"rsvp-report-card":[["#2F6B45","#E8F0E3"],["#C1121F"],1],"rsvp-sarisari":[["#E63946","#FFD23F"],[],1],"rsvp-scrapbook":[["#CBB08B","#F7E27A"],[],0],"rsvp-seed-packet":[["#4F7031","#FFF9EC"],[],1],"rsvp-steps":[["#65754D","#86693A"],[],1],"rsvp-swiss":[["#E30613","#FFFFFF"],[],1],"rsvp-telegram":[["#3B2E25","#F1E6C6"],["#B23A2E","#A83226"],0],"rsvp-train":[["#7B2CBF","#EEF2F6"],[],1],"rsvp-weather":[["#1F66AE","#FFD447"],["#FFD447"],0],"rsvp-wine-list":[["#A8324A","#C9A9A6"],[],0]};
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
})();
