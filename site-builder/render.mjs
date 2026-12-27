// Turns a couple's details + a design into one web page.
// No file or network access here, so it can run in Node or in a Cloudflare function.
import { wording, people, details, designWords, number, turns, isAge } from './events.mjs';
import { form } from './form.mjs';
import { isPale } from './motif.mjs';
import { invitation, menu } from './invite.mjs';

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

// Departures board (the RSVP style): short lines on 13 flaps; a long line wraps to the next row
function flaps(lines) {
  const rows = lines.flatMap(l => upper(l).split(' ').reduce((out, w) => {
    const last = out[out.length - 1];
    if (last && (last + ' ' + w).length <= 13) out[out.length - 1] += ' ' + w; else for (let i = 0; i < w.length; i += 13) out.push(w.slice(i, i + 13));
    return out;
  }, []));
  let i = 0;
  return `<div class="flaps" style="grid-template-columns: repeat(13, minmax(0, 22px))">${rows.map(r => Array.from({ length: 13 }, (_, x) => `<b style="--i:${i++}">${r[x] && r[x] !== ' ' ? esc(r[x]) : '&nbsp;'}</b>`).join('')).join('')}</div>`;
}

// Swiss minimal: names in big blocks, long ones split in two
function blocks(first, second) {
  const cut = n => n.split(/\s+/).flatMap(w => w.length < 6 ? [w] : w.length < 12 ? [w.slice(0, Math.ceil(w.length / 2)), w.slice(Math.ceil(w.length / 2))] : w.match(/.{1,6}/g)).map(esc);
  const a = cut(first), b = second ? cut(second) : [], n = a.length + b.length;
  return `<h1 class="sw${n > 6 ? ' long' : ''}" aria-label="${esc(second ? first + ' & ' + second : first)}">${a.join('<br>')}<b>+</b>${b.length ? '<br>' + b.join('<br>') : ''}</h1>`;
}


// Couples at the save-the-date stage may not have a venue or a reply date yet. These change a design's words before they're
// filled in, so it never says "Reply by" with no date. What isn't listed just shows "Venue to follow" in the venue's place.
const VENUE = 'Venue to follow';
const NO_DATE = [
  [/Sagutin bago ang \{\{deadlineFil\}\} · /g, ''],
  [/(?:Guests are urged to|Please) reply by \{\{deadline\}\}\./g, 'The reply date will follow.'],
  [/Mangyaring sumagot bago o sa \{\{deadlineFil\}\}\./g, 'Ipapaalam namin kung kailan dapat sumagot.'],
  [/(?:Kindly reply|Reply|Join the crew) by \{\{deadline\}\}/g, 'Reply date to follow'],
  [/REPLY BY \{\{DEADLINE\}\}/g, 'REPLY DATE TO FOLLOW'],
  [/(?:On or before )?\{\{deadline\}\}/g, 'Date to follow']
];
const NO_PLACE = [
  [/\{\{place\}\} · Reply date to follow/g, 'Venue and reply date to follow'],
  [/\{\{PLACE\}\} · REPLY DATE TO FOLLOW/g, 'VENUE AND REPLY DATE TO FOLLOW'],
  [/(Route|Base): \{\{place\}\}/g, '$1: to follow'],
  [/GATE \{\{PLACE\}\}/g, 'GATE TO FOLLOW'],
  [/VIA \{\{PLACE\}\}/g, '{{PLACE}}'],
  [/Now playing in \{\{place\}\}/g, '{{place}}'],
  [/\{\{place\}\} Stn\./g, '{{place}}'],
  [/(?: in|,) \{\{place\}\}\./g, '. The venue will follow.'],
  [/Greetings from<br>\{\{place\}\}!/g, 'Greetings!<br>{{place}}'],
  [/See you in \{\{place\}\}/g, 'See you there']
];

// Openings that already reach the sides of a wide screen, so they get no corner art there
const FULL = new Set(['rustic', 'barn', 'cathedral', 'event-grand-opening', 'theatre', 'beach-sunset', 'boho', 'jeepney', 'destination', 'event-outing', 'celestial', 'filipiniana', 'event-binyag', 'event-fiesta', 'event-birthday', 'event-space-birthday', 'minimalist', 'event-corporate', 'tropical']);

// Some lettering is much wider than others, so the invitation's headings are set smaller in it
const SIZES = { 'Press Start 2P': .4, Monoton: .6, Bungee: .62, Orbitron: .66, 'Space Mono': .64, 'Courier Prime': .72, 'Abril Fatface': .8, 'Playfair Display': .84, 'DM Serif Display': .84, 'Bodoni Moda': .84, Fraunces: .8, Fredoka: .8, 'Space Grotesk': .76, Pacifico: .78, Anton: .86, Inter: .74, Caveat: 1.05, Cinzel: .72, 'Yeseva One': .8, Marcellus: .9, Parisienne: 1.1 };
const headSize = family => SIZES[(/'([^']+)'/.exec(family) || [])[1]] || 1;

const AT = /\b\d{1,2}(?::\d{2})?\s*(?:am|pm|nn|noon|a\.m\.?|p\.m\.?)(?=\W|$)/i;   // "2:00 PM" in "San Agustin Church, 2:00 PM"
const timeOf = (list, k) => (AT.exec((list || []).map(String).find(x => x.startsWith(k + ':')) || '') || [''])[0].toUpperCase();

// style: an RSVP style from styles/, shown in place of the chat. opening: false leaves out the design's opening scene.
export function render({ config: c, design: D, chatCss, chatJs, style: S, formCss, formJs, inviteCss }) {
  for (const k of ['couple', 'date']) if (!c[k]) throw new Error('Missing "' + k + '" in the couple\'s details');
  const d = dates(c.date), r = c.rsvpBy ? dates(c.rsvpBy) : null, place = c.place || VENUE;
  const w = wording(c), [first, second] = people(c);
  const monogram = c.monogram || (first.replace(/^the /i, '')[0] + (second ? '&' + second[0] : ''));
  const url = /^[\w\-./]+(\?v=\w+)?$|^https:\/\/[^\s"'()<>\\]+$/, photo = url.test(c.photo || '') ? c.photo : '';

  const n = number(w), [tens, ones] = inWords(n);
  const words = {
    age: n, AGE1: upper(tens), AGE2: upper(ones), turns: esc(turns(w, second)), TURNS: esc(upper(turns(w, second))), title: esc(w.title),
    names: esc(c.couple), NAMES: esc(upper(c.couple)), first: esc(first), second: esc(second),
    date: d.long, dateWords: d.words, dateFil: d.fil,
    ...(r && { deadline: r.monthDay, DEADLINE: upper(r.monthDay), deadlineFil: r.fil.replace(/ \d{4}$/, '') }),
    place: esc(place), PLACE: esc(upper(place)), INVITED: esc(upper(w.invited)), event: esc(w.label),
    FIRST: esc(upper(first)), SECOND: esc(upper(second)), monogram: esc(monogram),
    dateShort: d.compact, dayNum: d.dayNum, year: d.year, monthDay: d.monthDay, weekday: d.day, WEEKDAY: upper(d.day), MONTHYEAR: `${upper(d.month)} ${d.year}`,
    BEFORE1: upper(d.before[0]), BEFORE2: upper(d.before[1]), BEFORE3: upper(d.before[2]), BEFORE4: upper(d.before[3]),
    photo: photo ? '' : `<span class="mg">${esc(monogram)}</span>`,
    // for the RSVP styles
    EVENT: esc(upper(w.label)), DATE: upper(d.long), dotted: d.short, yy: String(d.year).slice(2), code: d.start.slice(4), month: d.month, dayMon: d.compact.replace(/ \d+$/, ''),
    lucky: [d.dayNum, +d.start.slice(4, 6), d.year % 100].join(' · '), room: +d.start.slice(4), brief: esc([first, second].filter(Boolean).map(n => (first + second).length > 20 ? n.split(' ')[0] : n).join(' & ')), initial1: esc(first[0]), initial2: esc(second[0] || ''),
    time1: timeOf(c.details, 'Ceremony'), time2: timeOf(c.details, 'Reception'), who1: second ? `1 ${esc(first)}, 1 ${esc(second)}` : `1 ${esc(first)}`,
    them: esc(w.type === 'wedding' || w.type === 'anniversary' ? 'the couple' : w.type === 'debut' ? 'the debutante' : w.type === 'company' ? 'the team' : c.couple), sa: w.type === 'wedding' ? 'para sa ikakasal' : 'para sa may handa', music: esc(w.music)
  };
  const swaps = [...(r ? [] : NO_DATE), ...(c.place ? [] : NO_PLACE)];
  const fill = s => swaps.reduce((t, [a, b]) => t.replace(a, b), s).replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in words)) throw new Error(`Design ${D.id} uses unknown word {{${k}}}`);
    return words[k];
  });
  for (const [k, v] of Object.entries(designWords(D, w.type))) words[k] = fill(v);   // a design's own words can use {{INVITED}} and the rest
  if (D.scene.includes('{{board}}')) words.board = board(first, second, d, words.sign);
  // {{#second}}…{{/second}} shows only when there are two names, {{^second}}…{{/second}} when there's one. The same goes for
  // "age" (the event has a number, like a 50th anniversary) and "turning" (that number is someone's age)
  const has = { second: !!second, age: !!n, turning: isAge(w), time1: !!words.time1, time2: !!words.time2 };
  const pick = t => t.replace(/\{\{([#^])(\w+)\}\}([\s\S]*?)\{\{\/\2\}\}/g, (_, sign, k, x) => {
    if (!(k in has)) throw new Error(`Design ${D.id} uses unknown condition ${k}`);
    return has[k] === (sign === '#') ? pick(x) : '';
  });
  let scene = fill(pick(D.scene));
  if (!second) scene = scene.replace(/ <span style="[^"]*">&amp;<\/span> (?=<\/h1>)/, '');

  const opening = !S || c.opening !== false;
  const deep = v => typeof v === 'string' ? fill(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : v;   // its world can use the couple's words too
  const invite = opening ? invitation(c, { words: w, d, r, first, second, url, look: deep(D.invite), button: D.rsvp.style }) : '';   // the full invitation, if they filled one in

  // the music they chose: a button at the top right plays and pauses one of our own tunes, /kit/song-<name>.aac (hear them on /music/)
  // It looks like the design's "play again" button, on a solid colour so it reads over the artwork
  const music = /^[a-z\d-]{1,60}$/.test(c.music || '') ? `/kit/song-${c.music}.aac` : '';
  const again = k => (new RegExp(`(?:^|; )${k}: ([^;]+)`).exec(D.again.style) || [])[1];
  const colours = `--sb:${again('background').replace('transparent', D.chat.head)};--sc:${again('color')};--sl:${again('border')};--sr:${again('border-radius') || 0}`;
  const sound = music ? `<div class="sound" style="${esc(colours)}"><button type="button" id="sound" aria-pressed="false" aria-label="Music"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6.5 9H3v6h3.5l4.5 4z" fill="currentColor"/><path class="on" d="M15 9a4.2 4.2 0 0 1 0 6M17.8 6.2a8.2 8.2 0 0 1 0 11.6"/><path class="off" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg></i></button></div>\n`
    : '';

  // only what the page needs goes to the browser
  const pub = {
    couple: c.couple, monogram, photo, ...(photo && /^\d{1,3}% \d{1,3}%$/.test(c.photoAt || '') && { photoAt: c.photoAt }),
    dateText: `${d.day}, ${d.long}`, shortDate: d.short, rsvpBy: r ? r.long : '', place: c.place || '', atVenue: !!c.atVenue,
    calendar: { title: w.title, start: d.start, end: d.end, location: c.place || '' },
    words: { status: w.status, hello: w.hello, news: w.news, updates: w.updates, music: w.music, sorry: w.sorry },
    askMobile: c.askMobile !== false, askEmail: !!c.askEmail,
    songChoices: c.songChoices?.length ? c.songChoices.slice(0, 4) : ['90s throwbacks', 'OPM classics', 'K-pop', 'Surprise me'],
    apiUrl: c.apiUrl || '', site: c.site || '', demo: !!c.demo, preview: !!c.isPreview, details: details(c, w), giftsUrl: c.giftsUrl || '', ...(music && { music }), ...(invite && !D.invite?.top && { art: c.art || '/kit/art.js', design: D.id, colours: D.chat, ...(D.plainArt && { plainArt: true }) }), ...(c.peek && { peek: true }), demoGuests: c.demo || !c.apiUrl ? c.demoGuests || [] : []
  };
  const trivia = readTrivia(c.trivia), meals = readMeals(c.meals);
  Object.assign(pub, { meals });
  let look = null;
  if (S) {
    for (const [k, v] of Object.entries(designWords(S, w.type))) words[k] = fill(v);
    for (const [k, v] of Object.entries(S.flaps || {})) words[k] = flaps(v.map(x => unesc(fill(x))));
    if ((S.hero || '').includes('{{blocks}}')) words.blocks = blocks(first, second);
    const fillAll = x => fill(pick(x));
    look = form({ style: S, fill: fillAll, scene: opening, c: { music: !!music, trivia, songs: pub.songChoices, askMobile: pub.askMobile, askEmail: pub.askEmail, details: pub.details, giftsUrl: pub.giftsUrl } });
    Object.assign(pub, { say: look.say, page: S.look.bg, trivia, seats: look.seats, mealWord: look.meal });
  }
  const json = JSON.stringify(pub).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
  const vars = Object.entries(D.chat).map(([k, v]) => `--${k}:${v}`).join(';') + (invite ? ';--hs:' + headSize(D.chat.display) : '');
  const desc = `${w.share} on ${d.long}. Tap to open your invitation and RSVP.`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.couple)} · RSVP</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="${S ? S.look.bg : D.chat.head}">
<meta property="og:title" content="${esc(c.couple)} · RSVP">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
${c.preview ? `<meta property="og:image" content="${esc(c.preview)}">\n` : ''}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${opening ? `<link rel="stylesheet" href="${esc(D.fonts)}">\n` : ''}${S ? `<link rel="stylesheet" href="${esc(S.fonts)}">\n` : ''}<style>
:root{${vars}}
${chatCss}
${opening ? D.css : ''}
${invite ? inviteCss + (D.invite?.css || '') : ''}
${S ? formCss + look.css : D.chatCss}
${c.isPreview ? MARK : ''}@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body class="${[photo && 'has-photo', music && 'tuned', invite && 'broad', invite && (isPale(D.chat.bg) ? 'is-day' : 'is-night')].filter(Boolean).join(' ')}"${opening ? '' : ` style="background:${S.look.bg}"`}>
${opening ? `<div id="r" class="closed" style="${D.stage}">
<div id="scene">${invite && D.invite?.broad || ''}${scene}${invite && !FULL.has(D.id) ? '<canvas class="art sides" aria-hidden="true"></canvas><canvas class="art sides flip" aria-hidden="true"></canvas>' : ''}</div>
<div class="bar">
<button id="go" class="cover" type="button" style="${D.open.style}">${esc(D.open.label)}</button>
<div class="after" style="--d:1.6s">${invite ? `<button class="down" id="down" type="button">See the full invitation<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>${menu(c)}` : `<button id="rsvp" type="button" style="${D.rsvp.style}">RSVP now</button><button id="again" type="button" aria-label="Play again" style="${D.again.style}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>`}</div>
</div>
</div>
${invite}` : ''}${look ? look.html : `<div class="app" id="app" hidden>
<div class="demo" id="demoBar" hidden></div>
<header><div class="hrow">
<div class="avatar" id="avatar" aria-hidden="true"></div>
<div class="who"><b id="coupleName"></b><small id="status"></small></div>
<button class="toinvite" id="back" type="button" aria-label="Back to the invitation"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9 6 9-6"/><path d="M3 9v10h18V9l-9-6z"/></svg></button>
</div></header>
<main id="chat" aria-live="polite"><p class="day">TODAY</p></main>
<footer id="footer"></footer>
</div>`}
${c.isPreview ? '<div class="unpaid" aria-hidden="true"></div>\n' : ''}${sound}<script>window.RSVP_CONFIG=${json};</script>
<script>
${S ? formJs : chatJs}
</script>
</body>
</html>
`;
}

// PREVIEW across every screen of an order that isn't paid yet; taps go through it
const MARK = `.unpaid{position:fixed;inset:0;z-index:9999;pointer-events:none;background:url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="330" height="280"><text x="165" y="145" text-anchor="middle" transform="rotate(-28 165 140)" font-family="Arial,sans-serif" font-size="34" font-weight="700" letter-spacing="4" fill="#fff" fill-opacity=".24" stroke="#000" stroke-opacity=".24" stroke-width="1">PREVIEW</text></svg>')}") center/330px 280px}
`;

const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
// "Beef kare-kare, Roast chicken" → up to 6 choices
const readMeals = s => String(s || '').split(/[,\n]/).map(x => x.trim().slice(0, 40)).filter(Boolean).slice(0, 6);
// "Where did we meet? | At a birthday | At school | Online" → the first answer is the right one; they're shown in A to Z order
function readTrivia(s) {
  const [q, answer, ...rest] = String(s || '').split(/[|\n]/).map(x => x.trim().slice(0, 120)).filter(Boolean);
  if (!rest.length) return null;
  const options = [answer, ...rest.slice(0, 3)].sort((a, b) => a.localeCompare(b));
  return { q, options, right: options.indexOf(answer) };
}

// what people see before a site is open, or if a link is wrong
export function notice(title, text, link) {   // link: [address, words]
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;500&display=swap">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;box-sizing:border-box;text-align:center;background:#F5F0E8;color:#221E1A;font:17px/1.5 Inter,sans-serif}
h1{margin:0;font:400 44px/1.1 'Instrument Serif',serif}p{margin:0;max-width:34ch;color:#6B6056}a{display:flex;align-items:center;min-height:48px;padding:0 24px;border-radius:99px;background:#221E1A;color:#fff;font-weight:500;text-decoration:none}</style></head>
<body><h1>${esc(title)}</h1><p>${esc(text)}</p>${link ? `<a href="${esc(link[0])}">${esc(link[1])}</a>` : ''}</body></html>
`;
}
