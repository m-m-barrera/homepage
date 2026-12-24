// Turns a couple's details + a design into one web page.
// No file or network access here, so it can run in Node or in a Cloudflare function.
import { wording, people, details, designWords, number, turns, isAge } from './events.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const upper = s => String(s ?? '').toLocaleUpperCase('en');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const BUWAN = ['Enero', 'Pebrero', 'Marso', 'Abril', 'Mayo', 'Hunyo', 'Hulyo', 'Agosto', 'Setyembre', 'Oktubre', 'Nobyembre', 'Disyembre'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ONES = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth',
  'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
const ordinal = d => d <= 20 ? ONES[d] : d === 30 ? 'thirtieth' : (d < 30 ? 'twenty-' : 'thirty-') + ONES[d % 10];

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const COUNT = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const inWords = n => !n ? ['', ''] : n > 99 ? [String(n), ''] : n < 20 ? [COUNT[n], ''] : [TENS[Math.floor(n / 10)], COUNT[n % 10]];   // 21 → twenty, one

// "2027-06-14" → every way the designs write a date
export function dates(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  const t = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (!t || t.getUTCMonth() !== +m[2] - 1) throw new Error('Date must look like 2027-06-14, got "' + iso + '"');
  const y = +m[1], mo = +m[2] - 1, d = +m[3];
  const next = new Date(t.getTime() + 864e5).toISOString().slice(0, 10);
  return {
    long: `${MONTHS[mo]} ${d}, ${y}`,
    day: DAYS[t.getUTCDay()],
    words: `The ${ordinal(d)} of ${MONTHS[mo]}, ${y}`,
    fil: `ika-${d} ng ${BUWAN[mo]} ${y}`,
    short: `${m[3]}.${m[2]}.${m[1].slice(2)}`,
    monthDay: `${MONTHS[mo]} ${d}`, compact: `${d} ${MONTHS[mo].slice(0, 3).toUpperCase()} ${y}`,
    dayNum: d, year: y, month: MONTHS[mo], before: [1, 2, 3, 4].map(n => MONTHS[(mo + 12 - n) % 12]),
    start: iso.replace(/-/g, ''), end: next.replace(/-/g, '')
  };
}

// Departures Board: every letter is its own flap. Long names go on a line per word, or on narrower flaps.
function board(first, second, d, sign) {
  const split = s => s.split(/(?<!^\+)\s+/).reduce((out, w) => {   // as many words as fit on 12 flaps, with "+" kept beside the name
    const last = out[out.length - 1];
    if (last && (last + ' ' + w).length <= 12) out[out.length - 1] += ' ' + w; else out.push(w);
    return out;
  }, []);
  const rows = [...split(upper(first)), ...(second ? split('+ ' + upper(second)) : []), upper(sign), upper(d.compact), upper(d.day), 'ON TIME'].filter(Boolean).map(r => [...r]);
  const n = Math.max(12, ...rows.map(r => r.length)), w = Math.min(24, Math.floor((336 - 4 * (n - 1)) / n));
  return rows.map((r, y) => `<div style="display: flex; justify-content: center; gap: 4px; margin-bottom: 8px; --w: ${w}px">` + Array.from({ length: n }, (_, x) =>
    `<span class="fp" style="--i: ${(y * .3 + x * .06).toFixed(2)}s"><b>${r[x] && r[x] !== ' ' ? esc(r[x]) : '&nbsp;'}</b></span>`).join('') + '</div>').join('');
}

export function render({ config: c, design: D, chatCss, chatJs }) {
  for (const k of ['couple', 'date', 'rsvpBy', 'place']) if (!c[k]) throw new Error('Missing "' + k + '" in the couple\'s details');
  const d = dates(c.date), r = dates(c.rsvpBy);
  const w = wording(c), [first, second] = people(c);
  const monogram = c.monogram || (first.replace(/^the /i, '')[0] + (second ? '&' + second[0] : ''));
  const photo = /^[\w\-./]+(\?v=\w+)?$|^https:\/\/[^\s"'()<>\\]+$/.test(c.photo || '') ? c.photo : '';

  const n = number(w), [tens, ones] = inWords(n);
  const words = {
    age: n, AGE1: upper(tens), AGE2: upper(ones), turns: esc(turns(w, second)), TURNS: esc(upper(turns(w, second))), title: esc(w.title),
    names: esc(c.couple), NAMES: esc(upper(c.couple)), first: esc(first), second: esc(second),
    date: d.long, dateWords: d.words, dateFil: d.fil,
    deadline: r.monthDay, DEADLINE: upper(r.monthDay), deadlineFil: r.fil.replace(/ \d{4}$/, ''),
    place: esc(c.place), PLACE: esc(upper(c.place)), INVITED: esc(upper(w.invited)), event: esc(w.label),
    FIRST: esc(upper(first)), SECOND: esc(upper(second)), monogram: esc(monogram),
    dateShort: d.compact, dayNum: d.dayNum, year: d.year, monthDay: d.monthDay, weekday: d.day, WEEKDAY: upper(d.day), MONTHYEAR: `${upper(d.month)} ${d.year}`,
    BEFORE1: upper(d.before[0]), BEFORE2: upper(d.before[1]), BEFORE3: upper(d.before[2]), BEFORE4: upper(d.before[3]),
    photo: photo ? '' : `<span class="mg">${esc(monogram)}</span>`
  };
  const fill = s => s.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in words)) throw new Error(`Design ${D.id} uses unknown word {{${k}}}`);
    return words[k];
  });
  for (const [k, v] of Object.entries(designWords(D, w.type))) words[k] = fill(v);   // a design's own words can use {{INVITED}} and the rest
  if (D.scene.includes('{{board}}')) words.board = board(first, second, d, words.sign);
  // {{#second}}…{{/second}} shows only when there are two names, {{^second}}…{{/second}} when there's one. The same goes for
  // "age" (the event has a number, like a 50th anniversary) and "turning" (that number is someone's age)
  const has = { second: !!second, age: !!n, turning: isAge(w) };
  const pick = t => t.replace(/\{\{([#^])(\w+)\}\}([\s\S]*?)\{\{\/\2\}\}/g, (_, sign, k, x) => {
    if (!(k in has)) throw new Error(`Design ${D.id} uses unknown condition ${k}`);
    return has[k] === (sign === '#') ? pick(x) : '';
  });
  let scene = fill(pick(D.scene));
  if (!second) scene = scene.replace(/ <span style="[^"]*">&amp;<\/span> (?=<\/h1>)/, '');

  // only what the page needs goes to the browser
  const pub = {
    couple: c.couple, monogram, photo,
    dateText: `${d.day}, ${d.long}`, shortDate: d.short, rsvpBy: r.long, place: c.place, atVenue: !!c.atVenue,
    calendar: { title: w.title, start: d.start, end: d.end, location: c.place },
    words: { status: w.status, hello: w.hello, news: w.news, updates: w.updates, music: w.music, sorry: w.sorry },
    askMobile: c.askMobile !== false, askEmail: !!c.askEmail,
    songChoices: c.songChoices?.length ? c.songChoices.slice(0, 4) : ['90s throwbacks', 'OPM classics', 'K-pop', 'Surprise me'],
    apiUrl: c.apiUrl || '', site: c.site || '', demo: !!c.demo, preview: !!c.isPreview, details: details(c, w), giftsUrl: c.giftsUrl || '', demoGuests: c.demo || !c.apiUrl ? c.demoGuests || [] : []
  };
  const json = JSON.stringify(pub).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
  const vars = Object.entries(D.chat).map(([k, v]) => `--${k}:${v}`).join(';');
  const desc = `${w.share} on ${d.long}. Tap to open your invitation and RSVP.`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.couple)} · RSVP</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="${D.chat.head}">
<meta property="og:title" content="${esc(c.couple)} · RSVP">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
${c.preview ? `<meta property="og:image" content="${esc(c.preview)}">\n` : ''}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(D.fonts)}">
<style>
:root{${vars}}
${chatCss}
${D.css}
${D.chatCss}
@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body class="${photo ? 'has-photo' : ''}">
<div id="r" class="closed" style="${D.stage}">
<div id="scene">${scene}</div>
<div class="bar">
<button id="go" class="cover" type="button" style="${D.open.style}">${esc(D.open.label)}</button>
<div class="after" style="--d:1.6s"><button id="rsvp" type="button" style="${D.rsvp.style}">RSVP now</button><button id="again" type="button" aria-label="Play again" style="${D.again.style}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button></div>
</div>
</div>
<div class="app" id="app" hidden>
<div class="demo" id="demoBar" hidden></div>
<header><div class="hrow">
<div class="avatar" id="avatar" aria-hidden="true"></div>
<div class="who"><b id="coupleName"></b><small id="status"></small></div>
<button class="toinvite" id="back" type="button" aria-label="Back to the invitation"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9 6 9-6"/><path d="M3 9v10h18V9l-9-6z"/></svg></button>
</div></header>
<main id="chat" aria-live="polite"><p class="day">TODAY</p></main>
<footer id="footer"></footer>
</div>
<script>window.RSVP_CONFIG=${json};</script>
<script>
${chatJs}
</script>
</body>
</html>
`;
}

// what people see before a site is open, or if a link is wrong
export function notice(title, text) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;500&display=swap">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;box-sizing:border-box;text-align:center;background:#F5F0E8;color:#221E1A;font:17px/1.5 Inter,sans-serif}
h1{margin:0;font:400 44px/1.1 'Instrument Serif',serif}p{margin:0;max-width:34ch;color:#6B6056}</style></head>
<body><h1>${esc(title)}</h1><p>${esc(text)}</p></body></html>
`;
}
