// The client's guest list: add or paste guests, set seats and tables, copy each guest's link and see who replied.
// Changes show at once and are sent one after another; the list the Sheet gives back is what stays on screen.
import { K, $, make, api, save, fileName, copy, wait } from './lib.js';
import { norm, newId, linkFor, apply, parse, excel } from './guest-list.js';

const app = $('#app'), seat = K.has.includes('seat');
const button = (text, onclick, className = '') => make('button', { type: 'button', textContent: text, onclick, className });
const many = (n, one, more = one + 's') => `${n} ${n === 1 ? one : more}`;
const field = (label, input, note) => { input.id ||= 'f' + Math.random().toString(36).slice(2, 9); return make('div', { className: 'field' }, make('label', { htmlFor: input.id, textContent: label }), input, note && make('p', { className: 'note', textContent: note })); };
const text = (value, max, props = {}) => make('input', { type: 'text', value: value || '', maxLength: max, autocomplete: 'off', ...props });
const number = value => make('input', { type: 'number', value: String(value), min: 1, max: 200, step: 1, inputMode: 'numeric' });
const count = i => Math.min(200, Math.max(1, Math.floor(Number(i.value)) || 1));

// ---------- the list, and sending changes ----------
let base = K.sample ? K.list : null, list = base, pending = [], sending = false, stuck = false, loaded = 0;
const status = make('p', { className: 'say', role: 'status' }), again = button('Try again', () => { stuck = false; send(); }), bar = make('div', { className: 'savebar', hidden: true }, status, again);
let hide;
const tell = (words, stay) => { clearTimeout(hide); status.textContent = words; again.hidden = !stuck; bar.hidden = !words; if (words && !stay) hide = setTimeout(() => { bar.hidden = true; }, 4000); };
const WRONG = {
  key: 'This link no longer works. Please open the newest private link we sent you.', closed: 'This page has closed. Please message us and we’ll help you open it again.', 'not ready': 'The guest list page isn’t switched on yet. Please message us.',
  list: 'We can’t find your list right now. Please message us.', full: 'Your list is full at 1,500 invitations. Please message us if you need more.', many: 'That was too much at once. Please add fewer guests at a time.', name: 'Each guest needs a name.'
};

function change(op, said) {
  pending.push({ op, said }); list = apply(list, op); draw();
  if (K.sample) { base = list; pending = []; tell(said); return; }
  if (!stuck) send();
}
async function send() {
  if (sending || !pending.length) return;
  sending = true;
  const batch = pending.slice(0, 40); tell('Saving…', true);
  for (let tries = 0; ; tries++) {
    try {
      take(await api('guests', { method: 'PUT', body: JSON.stringify({ ops: batch.map(p => p.op) }) }), batch);
      tell(pending.length ? 'Saving…' : batch.at(-1).said, !!pending.length); break;
    } catch (e) {
      if (WRONG[e.code]) { // it can't be saved as it is, so show what the Sheet has
        pending = []; const fresh = await api('guests').catch(() => null); if (fresh) take(fresh, []); else { list = base; draw(); }
        tell(WRONG[e.code], true); break;
      }
      if (tries < 2) { await wait(2500 * (tries + 1)); continue; }   // safe to send again: Guests.gs skips what it already has
      stuck = true; tell('That didn’t save. Please check your connection.', true); break;
    }
  }
  sending = false;
  if (!stuck) send();
}
function take(fresh, done) {
  base = fresh; pending = pending.filter(p => !done.includes(p)); loaded = Date.now();
  list = pending.reduce((l, p) => apply(l, p.op), base); draw();
}
addEventListener('beforeunload', e => { if (pending.length) e.preventDefault(); });
async function refresh(said) {
  if (K.sample || pending.length || sending) { if (said && K.sample) tell('This is a sample, so there are no new replies.'); return; }
  const before = list && list.guests.filter(g => g.reply).length;
  if (said) tell('Checking…', true);
  try { const fresh = await api('guests'); if (pending.length || sending) return; take(fresh, []); if (said) { const n = list.guests.filter(g => g.reply).length - before; tell(n > 0 ? many(n, 'new reply', 'new replies') + '.' : 'No new replies yet.'); } }
  catch (e) { if (!list) throw e; if (said) tell(WRONG[e.code] || 'That didn’t load. Please check your connection.'); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && list && Date.now() - loaded > 60000) refresh(); });

// ---------- the top ----------
const back = make('a', { className: 'back', href: K.base + (K.words.type === 'wedding' ? '/couple' : '/host') + location.search, textContent: 'Back to your private page' });
const totals = make('p', { className: 'totals' });
app.append(make('div', { className: 'hello' }, back, make('h1', { textContent: 'Guest list' }), totals));

// ---------- adding ----------
const nName = text('', 80), nParty = text('', 80), nSeats = number(1);
const form = make('form', { className: 'adding', noValidate: true }, field('Name', nName), field('Group or family (optional)', nParty), field('Seats', nSeats), make('button', { type: 'submit', className: 'main', textContent: 'Add guest' }));
form.onsubmit = e => {
  e.preventDefault();
  const name = nName.value.replace(/\s+/g, ' ').trim();
  if (!name || /^example:/i.test(name)) { tell('Type the guest’s name first.'); nName.focus(); return; }
  const twin = list.guests.some(g => norm(g.name) === norm(name));
  find.value = ''; show = 'all'; pickShow();
  change({ op: 'add', guests: [{ id: newId(), name, party: nParty.value.trim(), seats: count(nSeats) }] }, `Added ${name}.` + (twin ? ' That name is on your list twice now.' : ''));
  nName.value = nParty.value = ''; nSeats.value = '1'; nName.focus();
};
const adding = make('section', {}, make('h2', { textContent: 'Add guests' }), make('p', { textContent: 'Use one entry for each invitation, so a family of four can be one name with 4 seats. Type the first name and surname they go by, because guests type their name to find their invitation.' }), form,
  make('div', { className: 'row' }, button('Paste a list', pasting)));

function pasting() {
  const box = make('textarea', { rows: 8, placeholder: 'Juan Dela Cruz, 4\nTita Lorna Reyes (2)\nPaolo Santos' }), out = make('div'), go = button('Add guests', add, 'main'), said = make('p', { className: 'say', role: 'status' });
  const d = make('dialog', { className: 'paste', ariaLabel: 'Paste a list' }, make('h2', { textContent: 'Paste a list' }), make('p', { textContent: 'Copy your list from Notes, Messenger, Excel or Google Sheets. Put each guest on their own line. You can add the number of seats after the name.' }), field('Your list', box), said, out, make('div', { className: 'row' }, go, button('Cancel', () => d.close())));
  let rows = [];
  const label = () => { const n = rows.filter(r => r.on.checked).length; go.textContent = n ? 'Add ' + many(n, 'guest') : 'Add guests'; go.disabled = !n; };
  const read = () => {
    const { guests, skipped } = parse(box.value), seen = new Set(list.guests.map(g => norm(g.name)));
    rows = guests.map((g, i) => {
      const twin = seen.has(norm(g.name)); seen.add(norm(g.name));
      const on = make('input', { type: 'checkbox', checked: !twin, ariaLabel: 'Add ' + g.name }), name = text(g.name, 80, { ariaLabel: `Name ${i + 1}` }), seats = number(g.seats); seats.ariaLabel = 'Seats for ' + g.name; on.onchange = label;
      return { on, name, seats, party: g.party, el: make('li', {}, on, make('div', {}, name, (g.party || twin) && make('small', { textContent: [g.party, twin && 'Already on your list'].filter(Boolean).join(' · ') })), seats) };
    });
    said.textContent = !box.value.trim() ? '' : (guests.length ? 'Check the names and seats, then add them.' : 'We couldn’t find any names there.') + (skipped.length ? ` Not added: ${skipped.slice(0, 4).map(x => x.replace(/[:.]+$/, '')).join(', ')}${skipped.length > 4 ? ` and ${skipped.length - 4} more` : ''}.` : '');
    out.replaceChildren(...rows.length ? [make('div', { className: 'heads', ariaHidden: 'true' }, make('span', { textContent: 'Name' }), make('span', { textContent: 'Seats' })), make('ul', { className: 'found' }, ...rows.map(r => r.el))] : []);
    label();
  };
  function add() {
    const guests = rows.filter(r => r.on.checked && r.name.value.trim()).map(r => ({ id: newId(), name: r.name.value.replace(/\s+/g, ' ').trim(), party: r.party, seats: count(r.seats) }));
    if (!guests.length) return;
    d.close(); change({ op: 'add', guests }, `Added ${many(guests.length, 'guest')}.`);
  }
  box.oninput = read; label();
  d.onclose = () => d.remove(); document.body.append(d); d.showModal(); box.focus();
}

// ---------- sending ----------
// One link for everybody is the usual way. Personal links are an extra for those who want them.
const sent = make('p', { className: 'say', role: 'status' });
const sharing = make('section', {}, make('h2', { textContent: 'Send your invitation' }),
  make('p', { textContent: `One link works for everyone. Paste it in your group chats, and each guest types their name to find their invitation.${K.live ? '' : ' Send it once your invitation is live, because replies aren’t saved before that.'}` }),
  make('div', { className: 'row' }, button('Copy the link for everyone', async () => { sent.textContent = await copy(K.site) ? 'Copied. Paste it in Messenger, Viber or a text.' : 'Please copy this link: ' + K.site; }, 'main')), sent);

// ---------- the guests ----------
const SHOW = { all: 'All', yes: 'Coming', no: 'Can’t come', wait: 'No reply' };
const stateOf = g => !g.reply ? 'wait' : g.reply.attending === 'Yes' ? 'yes' : 'no';
let show = 'all', mode = 'links', opened = null, rowsOf = new Map();
const find = make('input', { type: 'search', placeholder: 'Find a name, group' + (seat ? ' or table' : ''), ariaLabel: 'Find a guest', autocomplete: 'off', oninput: () => draw() });
const chips = (name, legend, options, on) => make('fieldset', { className: 'styles' }, make('legend', { textContent: legend }), ...Object.entries(options).map(([id, t]) => make('label', {}, make('input', { type: 'radio', name, value: id, checked: on.get() === id, onchange: () => { on.set(id); draw(); } }), make('span', { textContent: t }))));
const showing = chips('show', 'Show', SHOW, { get: () => show, set: v => { show = v; } });
const pickShow = () => showing.querySelectorAll('input').forEach(i => { i.checked = i.value === show; });
const modes = seat && chips('mode', 'Beside each name', { links: 'Personal link', tables: 'Table' }, { get: () => mode, set: v => { mode = v; } });
const ul = make('ul', { className: 'guests' }), none = make('p', { className: 'none' });
const listing = make('section', {}, make('h2', { textContent: 'Your guests' }),
  make('p', { textContent: 'Tap a name to change it or see their full reply. Personal links are optional: they open the invitation with the guest’s name already filled in, which helps lolos and lolas.' }),
  find, showing, modes, none, ul, make('div', { className: 'row' }, button('Check for new replies', () => refresh(true)), button('Download for Excel', download)));

function row(g, twin) {
  const s = stateOf(g), li = make('li');
  if (opened === g.id) { li.className = 'open'; li.append(editor(g)); return li; }
  const meta = [g.party, many(g.seats, 'seat'), seat && mode === 'links' && g.table && 'Table ' + g.table].filter(Boolean).join(' · ');
  const open = make('button', { type: 'button', className: 'who', onclick: () => { opened = g.id; draw(); rowsOf.get(g.id)?.el.querySelector('input')?.focus(); } },
    make('b', { textContent: g.name }), make('span', { textContent: meta }), make('span', { className: 'badge ' + s, textContent: s === 'yes' ? `${g.reply.count} coming` : s === 'no' ? 'Can’t come' : 'No reply yet' }), twin && make('span', { className: 'warn', textContent: 'Same name as another guest. Add a middle initial, so each one finds the right invitation.' }));
  open.setAttribute('aria-label', `${g.name}, ${meta}, ${$('.badge', open).textContent}. Open to edit`);
  if (seat && mode === 'tables') {
    const t = text(g.table, 30, { ariaLabel: 'Table for ' + g.name, placeholder: 'Table', className: 'tiny' });
    t.onchange = () => { const table = t.value.trim(); if (table !== (g.table || '')) change({ op: 'edit', id: g.id, set: { table } }, table ? `${g.name} is at table ${table}.` : `${g.name} has no table now.`); };
    t.onkeydown = e => { if (e.key !== 'Enter') return; e.preventDefault(); const all = [...ul.querySelectorAll('.tiny')], at = all.indexOf(t); t.blur(); ul.querySelectorAll('.tiny')[at + 1]?.focus(); };
    li.append(open, t);
  } else {
    const c = button('Copy link', async () => { const ok = await copy(linkFor(K.site, g.name)); c.textContent = ok ? 'Copied' : 'Try again'; setTimeout(() => { c.textContent = 'Copy link'; }, 2000); });
    c.setAttribute('aria-label', 'Copy the link for ' + g.name); li.append(open, c);
  }
  return li;
}

function editor(g) {
  const name = text(g.name, 80), party = text(g.party, 80), seats = number(g.seats), table = seat && text(g.table, 30), others = seat && make('textarea', { rows: 2, maxLength: 500, value: g.with || '' }), said = make('p', { className: 'say', role: 'status' });
  const close = () => { opened = null; draw(); rowsOf.get(g.id)?.el.querySelector('.who')?.focus(); };
  const f = make('form', { noValidate: true }, make('div', { className: 'fields' }, field('Name', name), field('Group or family (optional)', party), field('Seats', seats), seat && field('Table', table),
    seat && field('People coming with them', others, 'Put commas between names, so each person can find their own table.')));
  const r = g.reply;
  if (r) f.append(make('dl', { className: 'reply' }, ...[['Reply', (r.attending === 'Yes' ? `${r.count} coming` : 'Can’t come') + (r.at ? `, ${r.at}` : '')], ['Message', r.message], ['Song', r.song], ['Meals', r.meals], ['Mobile', r.mobile], ['Email', r.email]].filter(x => x[1]).flatMap(([a, b]) => [make('dt', { textContent: a }), make('dd', { textContent: b })])));
  const sure = make('div', { className: 'sure', hidden: true }, make('p', { textContent: `Remove ${g.name} from your list?` + (r ? ' Their reply is removed too.' : '') }), make('div', { className: 'row' }, button('Yes, remove', () => { opened = null; change({ op: 'remove', id: g.id }, `Removed ${g.name}.`); }), button('Keep', () => { sure.hidden = true; acts.hidden = false; })));
  const acts = make('div', { className: 'row' }, make('button', { type: 'submit', className: 'main', textContent: 'Save' }), button('Cancel', close), button('Remove', () => { acts.hidden = true; sure.hidden = false; $('button', sure).focus(); }, 'quiet'));
  f.append(said, acts, sure);
  f.onsubmit = e => {
    e.preventDefault();
    const now = { name: name.value.replace(/\s+/g, ' ').trim(), party: party.value.trim(), seats: count(seats), ...(seat && { table: table.value.trim(), with: others.value.replace(/\s+/g, ' ').trim() }) };
    if (!now.name || /^example:/i.test(now.name)) { said.textContent = 'Type the guest’s name first.'; name.focus(); return; }
    const set = Object.fromEntries(Object.entries(now).filter(([k, v]) => v !== (g[k] ?? '')));   // only what changed, so two people can edit at once
    close(); if (Object.keys(set).length) change({ op: 'edit', id: g.id, set }, set.name ? 'Saved. If you sent them a personal link, send the new one.' : 'Saved.');
  };
  return f;
}

// ---------- tables ----------
const tableBox = make('div', { className: 'tables' }), tableEls = new Map();
const tabling = seat && make('section', { id: 'tables' }, make('h2', { textContent: 'Your tables' }),
  make('p', { textContent: 'The seat finder shows guests their table number and the direction you type here, like “Left side, near the buffet”. Table names are optional.' }), tableBox);
function drawTables() {
  const used = new Map();
  list.guests.forEach(g => { if (g.table) { const k = g.table.toLowerCase(); used.set(k, [...used.get(k) || [], g]); } });
  const all = new Map(list.tables.filter(t => t.name || t.where || used.has(t.table.toLowerCase())).map(t => [t.table.toLowerCase(), t]));
  used.forEach((gs, k) => { if (!all.has(k)) all.set(k, { table: gs[0].table, name: '', where: '' }); });
  const keys = [...all.keys()].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  for (const [k, t] of tableEls) if (!all.has(k)) { t.el.remove(); tableEls.delete(k); }
  keys.forEach((k, i) => {
    let t = tableEls.get(k);
    if (!t) {
      const name = text('', 60), where = text('', 120), sum = make('p', { className: 'note' });
      const keep = () => { const o = { op: 'table', table: all.get(k)?.table || t.table, name: name.value.trim(), where: where.value.trim() }, old = list.tables.find(x => x.table.toLowerCase() === k) || { name: '', where: '' }; if (o.name !== old.name || o.where !== old.where) change(o, `Saved table ${o.table}.`); };
      name.onchange = where.onchange = keep;
      t = { table: all.get(k).table, name, where, sum, el: make('div', { className: 'gift' }, make('h3', { textContent: 'Table ' + all.get(k).table }), sum, make('div', { className: 'two' }, field('Table name (optional)', name), field('Where it is', where))) }; tableEls.set(k, t);
    }
    const gs = used.get(k) || [], d = all.get(k);
    t.sum.textContent = gs.length ? `${many(gs.reduce((n, g) => n + g.seats, 0), 'seat')}, ${gs.reduce((n, g) => n + (g.reply?.count || 0), 0)} coming: ${gs.map(g => g.name).join(', ')}` : 'No guests here yet';
    for (const f of ['name', 'where']) if (document.activeElement !== t[f] && t[f].value !== d[f]) t[f].value = d[f];
    if (tableBox.children[i] !== t.el) tableBox.insertBefore(t.el, tableBox.children[i] || null);
  });
  $('.empty', tabling)?.remove();
  if (!keys.length) tabling.append(make('p', { className: 'empty none' }, 'Choose “Table” above your guests, then type a table for each one. They’ll show here.'));
}

// ---------- drawing: a row is only rebuilt when something in it changed, so typing is never interrupted ----------
function draw() {
  const { guests } = list, names = new Map(), by = { all: guests.length, yes: 0, no: 0, wait: 0 };
  let seats = 0, coming = 0;
  guests.forEach(g => { const n = norm(g.name); names.set(n, (names.get(n) || 0) + 1); by[stateOf(g)]++; seats += g.seats; coming += g.reply?.count || 0; });
  totals.replaceChildren(...!guests.length ? ['Nobody is on your list yet.'] : [make('b', { textContent: many(coming, 'guest') + ' coming' }), ` out of ${many(seats, 'seat')} on ${many(guests.length, 'invitation')}. ${by.wait ? many(by.wait, 'invitation') + (by.wait === 1 ? ' hasn’t' : ' haven’t') + ' replied yet.' : 'Everyone has replied.'}`]);
  showing.querySelectorAll('label').forEach(l => { const id = $('input', l).value; $('span', l).textContent = `${SHOW[id]} ${by[id]}`; });
  listing.hidden = sharing.hidden = !guests.length; if (tabling) tabling.hidden = !guests.length;
  const q = norm(find.value), hits = guests.filter(g => g.id === opened || (show === 'all' || stateOf(g) === show) && (!q || norm([g.name, g.party, g.with, g.table && 'table ' + g.table].join(' ')).includes(q)));
  const next = new Map();
  hits.forEach((g, i) => {
    const twin = names.get(norm(g.name)) > 1, sig = opened === g.id ? 'open' : JSON.stringify([g.name, g.party, g.seats, g.table, g.reply, twin, mode]), old = rowsOf.get(g.id);
    const r = old && old.sig === sig ? old : { sig, el: row(g, twin) };
    if (old && old !== r) old.el.replaceWith(r.el);
    if (ul.children[i] !== r.el) ul.insertBefore(r.el, ul.children[i] || null);
    next.set(g.id, r);
  });
  rowsOf.forEach((r, id) => { if (!next.has(id)) r.el.remove(); }); rowsOf = next;
  none.textContent = hits.length ? '' : 'No guests match.'; none.hidden = !!hits.length;
  if (seat) drawTables();
}

function download() {
  const heads = ['Name', 'Group or family', 'Seats', 'Reply', 'Coming', ...(seat ? ['Table', 'People coming with them'] : []), 'Meals', 'Message', 'Song', 'Mobile', 'Email', 'Personal link'];
  const rows = list.guests.map(g => { const r = g.reply || {}; return [g.name, g.party, g.seats, { yes: 'Coming', no: 'Can’t come', wait: 'No reply yet' }[stateOf(g)], r.count || 0, ...(seat ? [g.table, g.with] : []), r.meals, r.message, r.song, r.mobile, r.email, linkFor(K.site, g.name)]; });
  save(excel([heads, ...rows], [28, 24, 8, 14, 9, ...(seat ? [10, 34] : []), 24, 40, 18, 16, 26, 50]), fileName('guest list') + '.xlsx');
  tell('Your list is in your downloads.');
}

// ---------- start ----------
const help = make('section', {}, make('p', { className: 'note', textContent: 'Your list is also kept in a Google Sheet. If you’d rather work there on a computer, message us and we’ll share it with your Gmail.' }));
const ready = () => { app.append(adding, sharing, listing, ...(tabling ? [tabling] : []), help, bar); draw(); if (location.hash === '#tables' && tabling && !tabling.hidden) { mode = 'tables'; $('[value=tables]', modes).checked = true; draw(); listing.scrollIntoView(); } };
async function start() {
  if (list) return ready();
  totals.textContent = 'Opening your list…';
  try { await refresh(); ready(); } catch (e) { totals.replaceChildren(WRONG[e.code] || 'Your list is taking a while to open. ', ...(WRONG[e.code] ? [] : [button('Try again', start)])); }
}
start();
