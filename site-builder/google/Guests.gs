/**
 * The guest list page on the website (/w/<link name>/guests). Clients add guests, seats and tables there instead of in Google
 * Sheets, but everything is still kept in their guest list Sheet, so the RSVP, the seat finder and the totals read one list.
 * It uses the same Google services as Engine.gs, so it needs no new permission.
 *
 * Guests are found by the hidden GuestID, never by row number, so sorting the Sheet while someone edits on the web is safe.
 * Only the fields that were changed are written. Sending the same change twice does nothing the second time, so the page can
 * safely try again when the connection drops.
 */
const GUESTS_MOST = 1500, OPS_MOST = 60;
const GUEST_COL = { name: 1, party: 2, seats: 3, table: 6, with: 7 };

// where the client opens it; only the oldest order has no private page, and gets its Sheet
function listLink_(v) { return v['Couple page'] ? String(v['Couple page']).replace(/\/(couple|host)(?=\?|$)/, '/guests') : v['Guest list Sheet']; }

// doPost (Engine.gs) sends { kind: 'guests', site, k, ops } here. With no ops it only reads.
function guestList_(d) {
  const v = site_(d.site), key = v ? String(v['Couple key'] || '') : '';
  if (key.length < 16 || d.k !== key) return { ok: false, error: 'key' };
  if ((v['Preview open'] !== true && v['Paid in full'] !== true) || closed_(v) || ended_(v)) return { ok: false, error: 'closed' };
  const ss = SpreadsheetApp.openById(v['Sheet ID']), s = ss.getSheetByName('Guests'), seat = extras_(v).indexOf('seat') !== -1;
  if (!s || !ss.getSheetByName('Responses')) return { ok: false, error: 'list' };
  const ops = Array.isArray(d.ops) ? d.ops : [];
  if (ops.length > OPS_MOST) return { ok: false, error: 'many' };
  let rows = guestRows_(s), error = '';
  if (ops.length || needIds_(rows)) {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      ownIds_(s, guestRows_(s)); // read again, now that nothing else is writing
      ops.forEach(o => { if (!error) error = guestOp_(ss, s, o || {}, seat) || ''; });
      SpreadsheetApp.flush();
      rows = guestRows_(s);
    } finally { lock.releaseLock(); }
  }
  if (error) return { ok: false, error: error };
  const said = replies_(ss.getSheetByName('Responses'));
  return {
    ok: true, tables: seat ? tableRows_(ss).filter(t => t.name || t.where).map(t => ({ table: t.table, name: t.name, where: t.where })) : [],
    guests: rows.filter(r => guest_(r.v)).map(r => Object.assign({ id: String(r.v[4]), name: String(r.v[0]).trim(), party: String(r.v[1]).trim(), seats: Math.max(1, Number(r.v[2]) || 1), reply: said[String(r.v[4])] || null },
      seat ? { table: example_(r.v[5]) ? '' : String(r.v[5]).trim(), with: example_(r.v[6]) ? '' : String(r.v[6]).trim() } : {}))
  };
}

// every row of the Guests tab as { row, v: [name, group, seats, link, id, table, companions] }
function guestRows_(s) {
  const n = s.getLastRow() - 1;
  return n < 1 ? [] : s.getRange(2, 1, n, 7).getValues().map((v, i) => ({ row: i + 2, v: v }));
}

// A copied row brings its hidden ID along, and then two guests would share one reply. The first keeps the ID.
function needIds_(rows) {
  const seen = {};
  return rows.some(r => { if (!guest_(r.v)) return false; const id = String(r.v[4]); if (!id || seen[id]) return true; seen[id] = true; return false; });
}
function ownIds_(s, rows) {
  const seen = {};
  rows.forEach(r => {
    if (!guest_(r.v)) return;
    if (!r.v[4] || seen[String(r.v[4])]) s.getRange(r.row, 5).setValue(r.v[4] = newGuestId_());
    seen[String(r.v[4])] = true;
  });
}
// always with a letter: Google reads an ID like 12345678 or 1234e567 as a number and changes it
function newGuestId_() { return 'g' + Utilities.getUuid().replace(/-/g, '').slice(0, 9); }

// one change from the page; gives an error code, or nothing when it worked
function guestOp_(ss, s, o, seat) {
  if (o.op === 'add') return addGuests_(s, Array.isArray(o.guests) ? o.guests : [], seat);
  if (o.op === 'table') return seat ? nameTable_(ss, o) : '';
  const hit = guestRows_(s).filter(r => guest_(r.v) && String(r.v[4]) === String(o.id))[0];
  if (!hit) return ''; // already removed, maybe in the Sheet
  if (o.op === 'remove') {
    dropRow_(s, hit.row);
    const said = ss.getSheetByName('Responses');
    for (let r = responseRow_(said, String(o.id)); r > 0; r = responseRow_(said, String(o.id))) dropRow_(said, r); // or the totals would still count it
  }
  if (o.op === 'edit') {
    const set = tidyGuest_(o.set || {}, seat);
    if (set.name === '') return 'name';
    Object.keys(set).forEach(k => putText_(s.getRange(hit.row, GUEST_COL[k]), [[set[k]]], k === 'seats'));
  }
  return '';
}

function addGuests_(s, list, seat) {
  const rows = guestRows_(s), have = {};
  let last = 1, count = 0;
  rows.forEach(r => {
    if ([0, 1, 2, 5, 6].some(i => String(r.v[i]).trim())) last = r.row; // not the link column: its formula reaches every row
    if (guest_(r.v)) { have[String(r.v[4])] = true; count++; }
  });
  const add = [];
  list.slice(0, GUESTS_MOST).forEach(x => {
    const id = String((x || {}).id || ''), g = tidyGuest_(Object.assign({ party: '', seats: 1, table: '', with: '' }, x), seat);
    if (!/^g[0-9a-f]{9}$/.test(id) || have[id] || !g.name) return;
    have[id] = true; add.push([id, g]);
  });
  if (count + add.length > GUESTS_MOST) return 'full';
  if (!add.length) return '';
  const more = last + add.length - s.getMaxRows();
  if (more > 0) s.insertRowsAfter(s.getMaxRows(), more);
  const put = (col, get, number) => putText_(s.getRange(last + 1, col, add.length, 1), add.map(a => [get(a)]), number);
  put(1, a => a[1].name); put(2, a => a[1].party); put(3, a => a[1].seats, true); put(5, a => a[0]);
  if (seat) { put(6, a => a[1].table); put(7, a => a[1].with); }
  return '';
}

// Written as text, so a group called "June 5" or a table called "1-2" doesn't turn into a date.
function putText_(range, values, number) {
  if (!number) range.setNumberFormat('@');
  range.setValues(number ? values : values.map(r => r.map(x => safe_(x))));
}

// only the fields that were sent, cleaned
function tidyGuest_(x, seat) {
  const text = (s, n) => String(s === null || s === undefined ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n), g = {};
  if ('name' in x) { g.name = text(x.name, 80); if (example_(g.name)) g.name = ''; }
  if ('party' in x) g.party = text(x.party, 80);
  if ('seats' in x) g.seats = Math.min(200, Math.max(1, Math.floor(Number(x.seats)) || 1));
  if (seat && 'table' in x) g.table = text(x.table, 30);
  if (seat && 'with' in x) g.with = text(x.with, 500);
  return g;
}

// a Sheet can't lose its last row under the headings, so that one is only emptied
function dropRow_(s, r) {
  if (s.getMaxRows() > 2) return s.deleteRow(r);
  [[1, 3], [5, Math.max(1, s.getLastColumn() - 4)]].forEach(c => s.getRange(r, c[0], 1, c[1]).clearContent());
}

function replies_(s) {
  const out = {}, n = s.getLastRow() - 1;
  if (n > 0) s.getRange(2, 1, n, Math.min(RESPONSE_HEADERS.length, s.getMaxColumns())).getValues().forEach(r => {
    if (!r[1]) return;
    const text = i => String(r[i] === undefined ? '' : r[i]);
    out[String(r[1])] = { attending: r[4] === 'Yes' ? 'Yes' : 'No', count: Number(r[5]) || 0, song: text(6), message: text(7), mobile: text(8), email: text(9), meals: text(10),
      at: r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'MMM d, h:mm a') : '' };
  });
  return out;
}

function tableRows_(ss) {
  const t = ss.getSheetByName('Tables'), n = t ? t.getLastRow() - 1 : 0;
  return n < 1 ? [] : t.getRange(2, 1, n, 3).getValues().map((x, i) => ({ row: i + 2, table: String(x[0]).trim(), name: String(x[1]).trim(), where: String(x[2]).trim() })).filter(x => x.table);
}
function nameTable_(ss, o) {
  const t = ss.getSheetByName('Tables'), text = (x, n) => String(x || '').replace(/\s+/g, ' ').trim().slice(0, n), table = text(o.table, 30);
  if (!t || !table) return '';
  const all = tableRows_(ss), hit = all.filter(x => x.table.toLowerCase() === table.toLowerCase())[0];
  const r = hit ? hit.row : Math.max.apply(null, [1].concat(all.map(x => x.row))) + 1;
  if (r > t.getMaxRows()) t.insertRowsAfter(t.getMaxRows(), 1);
  putText_(t.getRange(r, 1, 1, 3), [[hit ? hit.table : table, text(o.name, 60), text(o.where, 120)]]);
  return '';
}
