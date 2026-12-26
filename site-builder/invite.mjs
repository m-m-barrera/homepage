// The full invitation, which guests scroll through under the opening scene. It comes from "invite" in the couple's details,
// plus the venues, times and dress code every order already has. A part with nothing in it is left out.
import { hues } from './motif.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const list = v => (Array.isArray(v) ? v : []).filter(Boolean);
const lines = s => esc(s).replace(/\n/g, '<br>');
const TIME = /,?\s*(?:at\s+)?(\d{1,2}(?::\d{2})?\s*(?:am|pm|nn|noon|a\.m\.?|p\.m\.?))\s*$/i;

// "Reception: Hillcreek Gardens, 5:00 PM" → { name, time }
function venue(details, k) {
  const text = list(details).map(String).find(d => d.startsWith(k + ':'))?.slice(k.length + 1).trim();
  if (!text) return null;
  const m = TIME.exec(text);
  return { name: m ? text.slice(0, m.index) : text, time: m ? m[1].toUpperCase() : '' };
}

const draw = body => `<svg class="pic" viewBox="0 0 120 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const CHURCH = draw('<path d="M60 4v14M54 9h12M44 40V32l16-14 16 14v8M44 40v48M76 40v48M44 40h32M12 88V62l32-14M108 88V62L76 48M6 88h108M53 88V72a7 7 0 0 1 14 0v16M60 65v23"/><circle cx="60" cy="50" r="5.5"/><path d="M60 44.500v11M54.500 50h11M24 88V74a4.500 4.500 0 0 1 9 0v14M87 88V74a4.500 4.500 0 0 1 9 0v14"/>');
const ARCH = draw('<path d="M34 88V44a26 26 0 0 1 52 0v44M41 88V44a19 19 0 0 1 38 0v44M10 88h100"/><g fill="currentColor" stroke="none"><circle cx="36" cy="34" r="4.500"/><circle cx="44" cy="24" r="6"/><circle cx="55" cy="18" r="4"/><circle cx="31" cy="45" r="3"/><circle cx="84" cy="34" r="3"/><circle cx="89" cy="62" r="4"/><circle cx="87" cy="73" r="5.500"/></g>');
const TABLE = draw('<path d="M4 10Q32 32 60 18T116 10"/><g fill="currentColor" stroke="none"><circle cx="18" cy="21" r="3"/><circle cx="37" cy="26" r="3"/><circle cx="60" cy="21" r="3"/><circle cx="82" cy="17" r="3"/><circle cx="102" cy="17" r="3"/></g><path d="M22 58h76M28 58l-5 32M92 58l5 32M22 58c0 8 12 8 12 0 0 8 13 8 13 0 0 8 13 8 13 0 0 8 13 8 13 0 0 8 13 8 13 0 0 8 12 8 12 0"/><path d="M55 58l1-10h8l1 10M60 48V36M60 42c-7 0-9-4-9-8 6 0 9 3 9 8zM60 40c0-6 3-9 9-9 0 6-3 9-9 9zM36 58v-5M32 43h8c0 6-1 10-4 10s-4-4-4-10zM84 58v-5M80 43h8c0 6-1 10-4 10s-4-4-4-10z"/>');

// "2:00 PM" → "14:00", for the countdown
function clock(t) {
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(.)/i.exec(t || '');
  return m ? String(m[1] % 12 + (/[pn]/i.test(m[3]) ? 12 : 0)).padStart(2, '0') + ':' + (m[2] || '00') : '';
}

// the menu: phones show Home, Details and RSVP, wider screens the parts this invitation has
export function menu(c) {
  const v = c.invite, has = k => list(v[k]).length, t = v.titles || {};
  const items = [['r', 'Home'], ['details', 'Details'], has('program') && ['i-program', 'Program'], (has('wear') || v.colours || v.wearNote || venue(c.details, 'Dress code')) && ['i-wear', 'What to wear'], (has('sponsors') || has('entourage') || has('numbered')) && ['i-party', t.partyMenu || 'With us'], (has('story') || has('photos')) && ['i-story', t.story || 'Our story'], ['reply', 'RSVP']].filter(Boolean);
  return `<nav class="menu" aria-label="Invitation"><b>${esc(c.couple)}</b>${items.map(([to, name]) => `<button type="button" data-to="${to}"${to.startsWith('i-') ? ' class="more"' : ''}>${name}</button>`).join('')}</nav>`;
}

// words: wording() from events.mjs. d: dates(). place: the town, or "Venue to follow". url: checks a picture's address.
export function invitation(c, { words: w, d, r, first, second, url, look = {}, button = '' }) {
  const v = c.invite;
  if (!v) return '';
  const part = (kind, title, body) => body ? `<section class="${kind}" id="i-${kind}">${title ? `<h2>${esc(title)}</h2>` : ''}${body}</section>\n` : '';
  const wedding = w.type === 'wedding', full = list(v.names), fil = v.lang === 'fil', t = v.titles || {};
  const art = look.top ? '' : '<canvas class="art" aria-hidden="true"></canvas><canvas class="art flip" aria-hidden="true"></canvas>';   // core.js draws the design's own corner art here
  const main = venue(c.details, 'Ceremony'), then = venue(c.details, 'Reception'), dress = venue(c.details, 'Dress code')?.name;

  // the wording, like a printed card
  const parents = list(v.parents), who = full.length ? full : [first, second].filter(Boolean);
  const line = parents.length ? v.parentsLine || (fil ? 'Kasama ang kanilang mga magulang' : 'Together with their parents') : wedding ? (fil ? 'Kasama ang kanilang mga pamilya' : 'Together with their families') : '';
  const card = `<div class="card">${look.top || art}${line ? `<p class="small">${esc(line)}</p>` : ''}${parents.length ? `<p class="parents">${parents.map(esc).join('<br>')}</p>` : ''}
<p class="full">${who.map(esc).join('<span>&amp;</span>')}</p>
<p>${lines(v.wording || (wedding ? 'invite you to share their joy as they are united in holy matrimony' : w.invited))}</p>
<p class="when"><b>${d.day}</b><strong>${d.monthDay}</strong><b>${d.year}</b></p>
${main ? `<p>${main.time ? `${fil ? '' : 'at '}${esc(main.time)}<br>` : ''}${esc(main.name)}${c.place && c.place !== main.name ? '<br>' + esc(c.place) : ''}</p>` : `<p>${c.place ? esc(c.place) : 'Venue to follow'}</p>`}</div>`;

  // core.js fills in the numbers. With no time yet, it counts days only
  const at = clock(main?.time), iso = d.start.replace(/(....)(..)(..)/, '$1-$2-$3');
  const count = `<section class="count" id="count" data-day="${iso}" data-time="${at}" hidden><p class="nums"><span><b></b> <i></i></span>${at ? '<span><b></b> <i></i></span><span><b></b> <i></i></span>' : ''}</p><p class="after-nums"></p></section>\n`;

  const spot = (x, title, note, pic) => x ? `<div class="spot">${pic}<h3>${esc(title)}</h3><p class="name">${esc(x.name)}</p>${x.time ? `<p>${esc(x.time)}</p>` : ''}${note ? `<p class="small">${lines(note)}</p>` : ''}
<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent([x.name, c.place].filter(Boolean).join(', '))}" target="_blank" rel="noopener" aria-label="Open ${esc(x.name)} in Maps">Open in Maps</a></div>` : '';
  const church = /church|parish|chapel|cathedral|basilica|shrine|simbahan/i.test(main?.name || '');
  const spots = spot(main, wedding ? 'Ceremony' : w.details.Ceremony || 'Where', v.ceremonyNote, church ? CHURCH : ARCH) + spot(then, wedding ? 'Reception' : w.details.Reception || 'Then', v.receptionNote, TABLE);

  const marks = list(look.marks);
  const program = list(v.program).map(([time, what, note], i) => `<li><time>${esc(time)}</time><i class="mark" aria-hidden="true">${marks[i % marks.length] || ''}</i><p>${esc(what)}${note ? `<small>${esc(note)}</small>` : ''}</p></li>`).join('');

  const swatches = hues(v.colours).map(([name, hex]) => `<li><i style="background:${hex}"></i>${esc(name)}</li>`).join('');
  const wear = [(dress ? `<p class="name">${esc(dress)}</p>` : '') + (swatches ? `<ul class="swatches">${swatches}</ul>` : ''),
    (list(v.wear).length ? `<dl>${list(v.wear).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${lines(b)}</dd></div>`).join('')}</dl>` : '') + (v.wearNote ? `<p>${lines(v.wearNote)}</p>` : '')].filter(Boolean).map(x => `<div>${x}</div>`).join('');

  const numbered = list(v.numbered).map(([title, names]) => `<div class="numbered"><h3>${esc(title)}</h3><ol>${names.map(n => `<li>${esc(n)}</li>`).join('')}</ol></div>`).join('');
  const sponsors = list(v.sponsors), roles = list(v.entourage);
  const party = numbered + (sponsors.length ? `${t.sponsors === '' ? '' : `<h3>${esc(t.sponsors || 'Principal sponsors')}</h3>`}<ul class="pairs">${sponsors.map(p => `<li>${[].concat(p).map(n => `<span>${esc(n)}</span>`).join('')}</li>`).join('')}</ul>` : '')
    + (roles.length ? `<dl class="roles">${roles.map(([role, names, note]) => `<div${[].concat(names).length > 3 ? ' class="wide"' : ''}>${role ? `<dt>${esc(role)}</dt>` : ''}${[].concat(names).map(n => `<dd>${esc(n)}</dd>`).join('')}${note ? `<dd class="small">${esc(note)}</dd>` : ''}</div>`).join('')}</dl>` : '');

  const story = list(v.story).map(([when, text]) => `<div class="bit">${when ? `<h3>${esc(when)}</h3>` : ''}${text ? `<p>${lines(text)}</p>` : ''}</div>`).join('');
  const pictures = list(v.photos).map(p => typeof p === 'string' ? { src: p } : p).filter(p => url.test(p.src));
  const photos = pictures.length ? `<div class="photos" tabindex="0" role="group" aria-label="Photos, scroll sideways for more">${pictures.map((p, i) => `<figure><img src="${esc(p.src)}" alt="${esc(p.alt || 'Photo ' + (i + 1))}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('')}</div>` : '';
  const gifts = v.gifts || c.giftsUrl ? `<p>${lines(v.gifts || w.gifts)}</p>${c.giftsUrl ? `<a href="${esc(c.giftsUrl)}" target="_blank" rel="noopener">See the gift registry</a>` : ''}` : '';
  const faqs = list(v.faqs).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${lines(a)}</p></details>`).join('');

  return `<div id="invite">
<div class="intro"><section class="wording" id="card">${card}</section>
${count}</div><div id="details">${part('spots', '', spots)}${part('program', 'Program', program && (look.over || art) + `<ol style="--n:${Math.min(4, v.program.length)}">${program}</ol>`)}${part('wear', 'What to wear', wear)}${part('party', t.party || (wedding ? 'Our wedding party' : 'With us on the day'), party)}${part('story', t.story || 'Our story', (story && `<div class="bits">${story}</div>`) + photos)}<div class="last">${part('gifts', 'Gifts', gifts)}${part('faqs', 'Good to know', faqs && `<div>${faqs}</div>`)}</div></div>
<section class="reply" id="reply">${look.over || art}<h2>RSVP</h2>
<p>${r ? `Please reply by<strong>${r.long}</strong>` : 'The reply date will follow, but you can answer now.'}</p>
<p class="small">Look up your name, then tell us if you can make it.</p>
<button id="rsvp" type="button" style="${button}">RSVP now</button>
<p class="full">${esc(c.couple)}</p>${v.hashtag ? `<p class="small">${esc(v.hashtag)}</p>` : ''}
<button id="again" type="button">Play the opening again</button></section>
</div>
`;
}
