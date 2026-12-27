// The guest list page. The list stays in the couple's Sheet: every read and change goes to the order engine (google/Guests.gs).
import { ENGINE } from './couple.js';
import { json, role } from './extras.mjs';

const KNOWN = ['key', 'closed', 'list', 'many', 'full', 'name', 'busy'];

// GET /api/guests reads the list. PUT sends { ops: [...] } and gives the list back as it is after them. Names are never in an address or a log.
export async function guestList({ request }, c) {
  if (await role(request, c) !== 'couple') return json({ error: 'key' }, 403);
  const send = { kind: 'guests', site: c.slug, k: request.headers.get('X-Key') || '' };
  if (request.method === 'PUT') {
    const text = Number(request.headers.get('Content-Length')) > 5e5 ? '' : await request.text();
    try { if (text.length > 5e5) throw 0; send.ops = JSON.parse(text).ops; } catch (e) { send.ops = null; }
    if (!Array.isArray(send.ops) || !send.ops.length) return json({ error: 'many' }, 400);
  } else if (request.method !== 'GET') return json({ error: 'unknown' }, 405);
  let a;
  try {
    const r = await fetch(ENGINE, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(send), redirect: 'follow', signal: AbortSignal.timeout(45000) });
    a = JSON.parse(await r.text());
  } catch (e) { return json({ error: 'busy' }, 502); }
  if (a.ok && Array.isArray(a.guests)) return json({ guests: a.guests, tables: a.tables || [] });
  return json({ error: KNOWN.includes(a.error) ? a.error : 'not ready' }, a.error === 'key' ? 403 : 409);   // an order engine from before this page doesn't know it
}

const yes = (count, more = {}) => ({ attending: 'Yes', count, song: '', message: '', mobile: '', email: '', meals: '', at: 'Mar 2, 7:14 PM', ...more });
const no = (more = {}) => ({ ...yes(0, more), attending: 'No' });
export const SAMPLE_LIST = {
  tables: [{ table: '1', name: 'Sampaguita', where: 'In front, near the stage' }, { table: '2', name: 'Ilang-ilang', where: 'Left side, near the buffet' }, { table: '3', name: '', where: '' }],
  guests: [
    ['Juan Dela Cruz', 'Dela Cruz family', 4, '1', 'Maria Dela Cruz, Ana Dela Cruz, Jose Dela Cruz', yes(4, { song: 'OPM classics', message: 'So happy for you both!', mobile: '0917 000 0000' })],
    ['Tita Lorna Reyes', 'Tita Lorna and Tito Boy', 2, '1', 'Boy Reyes', yes(2, { message: 'See you there, mga anak!' })],
    ['Paolo Santos', '', 1, '2', '', yes(1, { song: 'Disco' })],
    ['Bianca Villanueva', '', 2, '2', '', null],
    ['Ninong Ernesto Garcia', 'Garcia family', 5, '1', '', yes(3, { message: 'Three of us can make it.' })],
    ['Kristine Mae Aquino', '', 1, '', '', null],
    ['Marco and Liza Ocampo', 'Marco and Liza', 2, '2', '', no({ message: 'We’ll be in Dubai. Congratulations!' })],
    ['Dr. Teresita Ramos', '', 2, '', '', null],
    ['Joshua Mendoza', 'College barkada', 1, '3', '', yes(1)],
    ['Camille Navarro', 'College barkada', 1, '3', '', null]
  ].map(([name, party, seats, table, others, reply], i) => ({ id: 'g00000000' + i, name, party, seats, table, with: others, reply }))
};
