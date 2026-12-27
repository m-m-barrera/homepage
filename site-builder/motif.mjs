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
export function readMotif(text) {
  const found = (String(text || '').match(finder) || []).map(x => x[0] === '#' ? x.toUpperCase() : NAMES[x.toLowerCase()]);
  return [...new Set(found)].slice(0, 2);
}

// every colour named in the text, for the dress code: "sage, #C0623F" → [['Sage', '#8A9F7B'], ['', '#C0623F']], up to 6
const CLOTH = { white: '#FFFFFF', black: '#1E1C1C', ivory: '#F6EFDC', cream: '#F1E6CB', nude: '#DDBFA8', beige: '#D9C6A5', 'ivory white': '#F6EFDC', 'cream white': '#F1E6CB', 'off-white': '#F5F1E8', 'off white': '#F5F1E8', 'dirty white': '#F1ECDF' };   // clothes are shown in their true colours
export const hues = text => (String(text || '').match(finder) || []).slice(0, 6).map(x => x[0] === '#' ? ['', x.toUpperCase()] : [x[0].toUpperCase() + x.slice(1).toLowerCase(), CLOTH[x.toLowerCase()] || NAMES[x.toLowerCase()]]);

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

export const isPale = bg => lch(bg)[0] > .7;
export const isLight = d => { if ('light' in d) return d.light; const bg = d.look ? d.look.bg : d.chat ? d.chat.bg : ''; return /^#[0-9a-f]{6}$/i.test(bg) && lch(bg)[0] > .8; };

// what turns any text with colours in it (CSS, HTML, one colour) into the couple's colours, or null when nothing changes
export function painter(design, text) {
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

export function recolour(design, text) {
  const paint = painter(design, text);
  if (!paint) return design;
  const walk = v => typeof v === 'string' ? paint(v)
    : v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'fonts' ? x : k === 'marks' ? x.map(walk) : walk(x)])) : v;
  return walk(design);
}
