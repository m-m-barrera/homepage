// The ninong and ninang video: a short one for each sponsor, with their name in it. Drawn on this device, like the others.
import { K, collection } from './lib.js';
import { lines, fontsReady, dark, mix, ease, clamp, corner, ground } from './art.js';
import { W, H, P, accent, frame, line, cover } from './video.js';

const C = W / 2, WIDE = W * .82;
export const MOST = 40;
export const ROLES = ['Ninong', 'Ninang', 'Ninong & Ninang'];

// "Tita Cora" → Ninang, "Tito Ben and Tita Malou" → both, "Dr. Reyes" → '' because only the client knows
export function guess(name) {
  const has = titles => new RegExp(`(^|[^\\p{L}])(${titles})(?![\\p{L}])`, 'iu').test(name);
  const he = has('ninong|tito|lolo|kuya|sir|mr'), she = has('ninang|tita|lola|ate|ma[’\']?am|mrs|ms');
  return he && she ? ROLES[2] : he ? ROLES[0] : she ? ROLES[1] : '';
}

// What the client can change. The ready-made words for each kind of event are in site-builder/events.mjs.
const [opening, wish, question] = K.words.ninong.map(s => s.replace('{when}', K.dateLong).replace('{names}', K.couple));
export const FIELDS = [
  { id: 'opening', label: 'First line', value: opening, max: 110 },
  { id: 'wish', label: 'Second line', value: wish, max: 110 },
  { id: 'question', label: 'The question, before “Ninong?” or “Ninang?”', value: question, max: 60 }
];

// a name or a role, as big as it can be; long ones go on two lines
export function big(x, text, size, WIDE = W * .82) {
  x.font = `500 ${size}px ${P.display}`;
  const wide = s => x.measureText(s).width, parts = text.split(' ');
  let rows = [text];
  if (wide(text) * .75 > WIDE && parts.length > 1) rows = parts.slice(1).map((_, i) => [parts.slice(0, i + 1).join(' '), parts.slice(i + 1).join(' ')]).sort((a, b) => Math.max(...a.map(wide)) - Math.max(...b.map(wide)))[0];
  return { rows, size: size * Math.min(1, WIDE / Math.max(...rows.map(wide))) };
}

// wraps words into lines of about the same length, so none is left alone
export function wrap(x, text, size, most) {
  const rows = lines(x, text, size, P.body, most);
  for (let w = most - 30; w > most / 3; w -= 30) { const next = lines(x, text, size, P.body, w); if (next.length > rows.length) break; rows.splice(0, rows.length, ...next); }
  return rows;
}

// for clients with no photo yet: the drawings from the homepage's sample, in their colours
async function drawing(kind) {
  const [a, b, c] = dark(P.bg) ? [mix(P.me, P.bg, .4), mix(P.me, P.bg, .75), mix(P.bg, '#000000', .4)] : [mix(P.me, '#FFFFFF', .55), mix(P.me, '#000000', .12), mix(P.me, '#000000', .6)];
  const glow = '<radialGradient id="r"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>';
  const pair = '<g transform="translate(195 690) scale(1.1)" fill="#1a1210"><circle cx="-22" cy="-150" r="10.5"/><path d="M-37-135q15-7 30 0l3 72h-6l-2 63h-9l-1.5-48-1.5 48h-9l-2-63h-6z"/><circle cx="18" cy="-146" r="9.5"/><circle cx="25" cy="-151" r="5.5"/><path d="M10-133q8-4 16 0l4 42q18 48 28 91h-76q10-43 28-91z"/><path d="M26-152q30 44 34 118q-16-56-34-86z" opacity=".4"/><path d="M-8-118q12 8 20 2" fill="none" stroke="#1a1210" stroke-width="5"/></g>';
  const lights = Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 97 % 390}" cy="${i * 211 % 844}" r="${12 + i * 17 % 40}" fill="#fff" opacity="${.08 + i % 5 * .05}"/>`).join('');
  const art = {
    sunset: `<g transform="translate(0 -130)"><circle cx="200" cy="560" r="120" fill="url(#r)" opacity=".55"/><circle cx="200" cy="560" r="62" fill="#fff" opacity=".55"/><path d="M0 640C90 600 160 610 230 630S340 660 390 640V990H0z" fill="${c}" opacity=".75"/><path d="M0 690C110 660 220 700 390 670V990H0z" fill="${c}"/>${pair}</g>`,
    rings: `<circle cx="195" cy="400" r="230" fill="url(#r)" opacity=".35"/><g fill="none" stroke="#fff" stroke-width="15" opacity=".92"><circle cx="160" cy="400" r="72"/><circle cx="238" cy="422" r="62"/></g><path d="M148 320l12-22 12 22-12 14z" fill="#fff"/>`,
    lights
  }[kind];
  const i = new Image();
  i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>${glow}</defs><rect width="390" height="844" fill="url(#g)"/>${art}</svg>`);
  await i.decode(); return i;
}
let drawings;
const wedding = ['wedding', 'anniversary'].includes(K.words.type);

// photos: none, one (it stays for both lines) or two
export async function askSponsor({ name, role }, photos, typed) {
  await fontsReady(P);
  const own = (await collection())?.ask; if (own) return own({ name, role: role || '…' }, photos, typed);
  const shots = photos.length ? photos : await (drawings ||= Promise.all((wedding ? ['sunset', 'rings'] : ['lights', 'lights']).map(drawing)));
  const one = shots.length < 2, scenes = [{ img: shots[0], text: typed.opening, from: 3.4, to: 7.2 }, { img: shots[1] || shots[0], text: typed.wish, from: 7.2, to: 11 }];
  return {
    seconds: 15, music: 15, poster: 2, draw(x, t) {
      const last = 11;
      if (t < 4.2 || t > last - .7) frame(x, t < 4.2 ? t : t - last + 1.2); else ground(x, P, W, H);

      const who = big(x, name, 190), gap = who.size * 1.12, mid = 960 - (who.rows.length - 1) * gap / 2;
      line(x, 'A special request for', t, .4, 3.6, { y: mid - who.size * .9 - 55, size: 56, colour: P.mute });
      who.rows.forEach((r, i) => line(x, r, t, .8 + i * .2, 3.6, { y: mid + i * gap, size: who.size, family: P.display, colour: accent }));

      scenes.forEach((s, i) => {
        // with one photo, it stays while the words change
        const a = one && i ? 0 : Math.min(ease((t - s.from + .3) / .8), 1 - clamp((t - (one ? scenes[1] : s).to - (one || i ? 0 : .5)) / .6));
        if (a > 0 && t > s.from - .3) scene(x, s.img, a, 1.03 + (t - s.from) * .014);
        const wide = isWide(s.img), size = 66, rows = wrap(x, s.text, size, WIDE), top = wide ? 1330 : 1690 - (rows.length - 1) * size * 1.35;
        rows.forEach((r, j) => line(x, r, t, s.from + .3 + j * .18, s.to, { y: top + j * size * 1.35, size, colour: wide ? P.ink : '#FFFFFF' }));
      });

      // the question stays up until the end, so the last picture they see is the ask
      const what = big(x, `${role || '…'}?`, 230), step = what.size * 1.12, ask = wrap(x, typed.question, 66, WIDE), y = 870 - (what.rows.length - 1) * step / 2;
      ask.forEach((r, i) => line(x, r, t, last + .2 + i * .15, 99, { y: y - what.size - 40 - (ask.length - 1 - i) * 90, size: 66 }));
      what.rows.forEach((r, i) => line(x, r, t, last + .8 + i * .2, 99, { y: y + 20 + i * step, size: what.size, family: P.display, colour: accent }));
      const foot = y + (what.rows.length - 1) * step + what.size * .45 + 130;
      line(x, K.words.type === 'binyag' ? 'With love, from the family' : K.couple, t, last + 1.5, 99, { y: foot + 60, size: 60 });
      line(x, K.dateLong, t, last + 1.7, 99, { y: foot + 145, size: 46, colour: P.mute });
    }
  };
}

const isWide = img => img.height < img.width * 1.15;
function scene(x, img, a, zoom) {
  if (!isWide(img)) {
    cover(x, img, zoom, a);
    const g = x.createLinearGradient(0, H * .5, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.75)');
    x.globalAlpha = a; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalAlpha = 1; return;
  }
  // wide photos sit in a frame, so nobody is cut off
  const w = 960, h = w * img.height / img.width, top = 1200 - h;
  x.globalAlpha = a; ground(x, P, W, H); corner(x, K.design, P, 1, 0, 0, 400, 0, 0); x.globalAlpha = a; corner(x, K.design, P, 1, W, H, 400, 1, 1);
  x.globalAlpha = a; x.fillStyle = '#FFFFFF'; x.fillRect(C - w / 2 - 20, top - 20, w + 40, h + 40); x.globalAlpha = 1;
  cover(x, img, zoom, a, [C - w / 2, top, w, h]);
}
