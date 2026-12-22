/**
 * The Guestlist Co. order engine. Lives in the business Google account.
 *
 * New order form answer  → a row in the "Sites" tab and a guest list Sheet for the couple.
 * "Down payment received" → the couple's preview link works and they can open their guest list.
 * "Balance paid"          → the site goes live and guests' replies are saved.
 *
 * It never messages anyone. The "Message to send" column has the words for you to copy.
 * Run turnOn() once. Run turnOff() to stop new orders from being set up.
 */
const ORDERS_ID = 'ORDERS_SHEET_ID';
const SITE_ROOT = 'https://theguestlistcoph.com/w/';
const TZ = 'Asia/Manila';

const COL = ['Link name', 'Couple', 'Package', 'Down payment received', 'Balance paid', 'Message to send', 'Site link', 'Guest list Sheet',
  'Still to make', 'Design', 'Event date', 'RSVP deadline', 'Place', 'Ceremony', 'Reception', 'Dress code', 'Songs', 'Photo (Google Drive link)',
  'Total', 'Client', 'Their Gmail', 'Notes', 'Ordered', 'Sheet ID'];
const DESIGNS = { 'filipiniana': 'Filipiniana', 'rustic': 'Rustic Garden', 'tropical': 'Tropical Beach', 'moody': 'Moody Romance', 'jeepney': 'Jeepney',
  'celestial': 'Written in the Stars', 'sunflower': 'Sunflower', 'secret-garden': 'Secret Garden' };
const RESPONSE_HEADERS = ['Timestamp', 'GuestID', 'Name', 'Party', 'Attending', 'Count', 'Song', 'Message', 'Mobile', 'Email'];

// ---------- switch on / off ----------
function turnOn() {
  const ss = orders_();
  sites_(ss);
  turnOff();
  ScriptApp.newTrigger('onOrder').forSpreadsheet(ss).onFormSubmit().create();
  ScriptApp.newTrigger('onTick').forSpreadsheet(ss).onEdit().create();
  Logger.log('On. New orders will appear in the Sites tab: ' + ss.getUrl());
}

function turnOff() {
  ScriptApp.getProjectTriggers().filter(t => ['onOrder', 'onTick'].indexOf(t.getHandlerFunction()) !== -1)
    .forEach(t => ScriptApp.deleteTrigger(t));
}

function orders_() { return SpreadsheetApp.openById(ORDERS_ID); }

// the Sites and Settings tabs, made the first time
function sites_(ss) {
  let set = ss.getSheetByName('Settings');
  if (!set) {
    set = ss.insertSheet('Settings');
    set.getRange('B:B').setNumberFormat('@');
    set.getRange(1, 1, 2, 2).setValues([['GCash number', ''], ['GCash name', '']]);
    set.getRange('A1:A2').setFontWeight('bold');
  }
  let s = ss.getSheetByName('Sites');
  if (!s) {
    s = ss.insertSheet('Sites', 0);
    s.getRange(1, 1, 1, COL.length).setValues([COL]).setFontWeight('bold').setBackground('#F5F0E8');
    s.setFrozenRows(1);
    s.setFrozenColumns(2);
    [col_('Event date'), col_('RSVP deadline'), col_('Ordered')].forEach(c => s.getRange(2, c, 999, 1).setNumberFormat('mmm d, yyyy'));
    s.getRange(2, col_('Total'), 999, 1).setNumberFormat('"₱"#,##0');
    s.setColumnWidth(col_('Message to send'), 320);
    s.hideColumns(col_('Sheet ID'));
  }
  return s;
}
function col_(name) { return COL.indexOf(name) + 1; }

// ---------- a new order ----------
function onOrder(e) {
  const sheet = e.range.getSheet();
  const heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const row = sheet.getRange(e.range.getRow(), 1, 1, heads.length).getValues()[0];
  const a = {};
  heads.forEach((h, i) => { a[h] = row[i]; });
  if (a['Names as they should appear']) addOrder_(a);
}

function addOrder_(a) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = orders_(), s = sites_(ss);
    const text = k => String(a[k] || '').trim();
    const couple = text('Names as they should appear').replace(/\s+(?:and|at|\+)\s+/i, ' & ').slice(0, 60);
    const date = a['Event date'];
    const taken = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
    const slug = slug_(couple, date, taken);
    const link = SITE_ROOT + slug;
    const guest = guestSheet_(couple, link);
    const pack = text('Package'), adds = text('Add-ons (optional)');
    const ceremony = text('Ceremony venue and time'), reception = text('Reception venue and time');
    const v = {
      'Link name': slug, 'Couple': couple, 'Package': pack, 'Down payment received': false, 'Balance paid': false,
      'Site link': link, 'Guest list Sheet': guest.getUrl(), 'Still to make': toMake_(pack, adds), 'Design': design_(text('Which design do you like?')),
      'Event date': date, 'RSVP deadline': a['RSVP deadline'], 'Place': place_(ceremony), 'Ceremony': ceremony,
      'Reception': /^(same|pareho)\b/i.test(reception) ? '' : reception, 'Dress code': text('Dress code'),
      'Songs': text('Song choices for the RSVP chat').replace(/\s*\n\s*/g, ', '), 'Photo (Google Drive link)': '',
      'Total': total_(pack + ' ' + adds), 'Client': [text('Your name'), text('Your Facebook or Instagram name'), text('Mobile number')].filter(Boolean).join(' · '),
      'Their Gmail': text('Your Gmail address'),
      'Notes': [text('Which design do you like?') && 'Asked for design: ' + text('Which design do you like?'), text('Motif or colours') && 'Motif: ' + text('Motif or colours'),
        text('How many guests?') && 'Guests: ' + text('How many guests?'), text('Anything else we should know?')].filter(Boolean).join('\n'),
      'Ordered': new Date(), 'Sheet ID': guest.getId()
    };
    const r = s.getLastRow() + 1;
    s.getRange(r, 1, 1, COL.length).setValues([COL.map(c => typeof v[c] === 'string' ? safe_(v[c]) : v[c] === undefined ? '' : v[c])]);
    s.getRange(r, col_('Down payment received'), 1, 2).insertCheckboxes();
    s.getRange(r, col_('Design')).setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(Object.keys(DESIGNS).map(k => DESIGNS[k]), true).setAllowInvalid(false).build());
    s.getRange(r, col_('Message to send')).setFormula(message_(r));
    return slug;
  } finally {
    lock.releaseLock();
  }
}

// the message changes by itself when you tick a box
function message_(r) {
  const c = n => '$' + letter_(col_(n)) + r;
  const peso = x => 'TEXT(' + x + ',"₱#,##0")';
  return '=IF(' + c('Balance paid') + ',"Your invitation is live! 🎉 Here\'s the link to share: "&' + c('Site link') +
    '&CHAR(10)&CHAR(10)&"Your guest list Sheet also has a personal link for each guest, so they don\'t need to type their name. Replies show there as they come in: "&' + c('Guest list Sheet') +
    ',IF(' + c('Down payment received') + ',"Salamat, we got your down payment! 💌 Here\'s your preview: "&' + c('Site link') +
    '&CHAR(10)&CHAR(10)&"Please add your guests here: "&' + c('Guest list Sheet') +
    '&CHAR(10)&CHAR(10)&"Tell us your changes in one message. Once you love it, the remaining "&' + peso(c('Total') + '-ROUNDUP(' + c('Total') + '/2,0)') + '&" is due before the link goes to guests."' +
    ',"Yay, let\'s get started! Your total is "&' + peso(c('Total')) + '&". To book, please send 50% ("&' + peso('ROUNDUP(' + c('Total') + '/2,0)') +
    '&") via GCash to "&Settings!$B$1&", "&Settings!$B$2&". The other 50% is due before your link goes to guests. The down payment is non-refundable once design work starts."))';
}
function letter_(n) { let s = ''; while (n) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; }

// ---------- your ticks ----------
// Ticking "Down payment received" lets the couple open their own guest list, if they gave a Gmail address.
function onTick(e) {
  const s = e.range.getSheet();
  if (s.getName() !== 'Sites' || e.range.getColumn() !== col_('Down payment received') || e.range.getRow() < 2) return;
  if (e.range.getValue() !== true) return;
  const v = row_(s, e.range.getRow());
  if (/^[^\s@,]+@gmail\.com$/i.test(v['Their Gmail'])) SpreadsheetApp.openById(v['Sheet ID']).addEditor(v['Their Gmail']);
}

// ---------- the couple's guest list ----------
function guestSheet_(couple, link) {
  const ss = SpreadsheetApp.create('Guest list | ' + couple);
  ss.setSpreadsheetTimeZone(TZ);
  const g = ss.getSheets()[0].setName('Guests');
  g.getRange('A1:E1').setValues([['Name (as on the invitation)', 'Group or family name', 'Seats', 'Personal link', 'GuestID']])
    .setFontWeight('bold').setBackground('#F5F0E8');
  g.getRange('D2').setFormula('=ARRAYFORMULA(IF(A2:A="","","' + link + '?to="&ENCODEURL(A2:A)))');
  g.setFrozenRows(1);
  g.setColumnWidth(1, 240); g.setColumnWidth(2, 200); g.setColumnWidth(4, 420);
  g.hideColumns(5);
  const r = ss.insertSheet('Responses');
  r.getRange(1, 1, 1, RESPONSE_HEADERS.length).setValues([RESPONSE_HEADERS]).setFontWeight('bold').setBackground('#F5F0E8');
  r.setFrozenRows(1);
  r.getRange('I:I').setNumberFormat('@'); // keep the leading 0 of mobile numbers
  r.hideColumns(2);
  const m = ss.insertSheet('Summary');
  m.getRange('A1:B6').setValues([
    ['Invitations', '=COUNTA(Guests!A2:A)'],
    ['Seats offered', '=SUM(Guests!C2:C)'],
    ['Replies', '=COUNTA(Responses!B2:B)'],
    ['Guests coming', '=SUMIF(Responses!E2:E,"Yes",Responses!F2:F)'],
    ['Can\'t come', '=COUNTIF(Responses!E2:E,"No")'],
    ['Still waiting', '=B1-B3']
  ]);
  m.getRange('A1:A6').setFontWeight('bold');
  m.setColumnWidth(1, 160);
  return ss;
}

// ---------- small helpers ----------
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; } // typed text never runs as a formula

function slug_(couple, date, taken) {
  const base = norm_(couple.replace(/&/g, ' ')).split(' ').filter(Boolean).join('-').slice(0, 40).replace(/-+$/, '') || 'event';
  const month = date instanceof Date ? '-' + Utilities.formatDate(date, TZ, 'MMMyy').toLowerCase() : '-2';
  let s = base;
  if (taken.indexOf(s) !== -1) s = base + month;
  for (let n = 2; taken.indexOf(s) !== -1; n++) s = base + month + '-' + n;
  return s;
}

function total_(s) {
  return (s.match(/₱\d{1,3}(?:,\d{3})*/g) || []).reduce((t, x) => t + Number(x.replace(/[₱,]/g, '')), 0);
}

// "San Agustin Church, 2:00 PM" → "San Agustin Church"
function place_(s) {
  return s.replace(/[\s,;–-]*(?:\b(?:at|by)\s+)?\b\d{1,2}(?::\d{2})?\s*(?:am|pm|nn|noon|a\.m\.?|p\.m\.?)\b.*$/i, '').trim().slice(0, 60);
}

function design_(s) {
  const q = norm_(s).replace(/ /g, '');
  if (!q) return '';
  const k = Object.keys(DESIGNS).filter(k => {
    const n = norm_(DESIGNS[k]).replace(/ /g, ''), i = k.replace(/-/g, '');
    return q.indexOf(n) !== -1 || q.indexOf(i) !== -1 || n === q || (q.length > 4 && n.indexOf(q) === 0);
  })[0];
  return k ? DESIGNS[k] : '';
}

// everything the site itself doesn't cover
function toMake_(pack, adds) {
  const list = [];
  if (/^(Classic|Premium)/.test(pack)) list.push('QR invite and welcome sign', 'Gift registry page', 'Save-the-date video');
  if (/^Premium/.test(pack)) list.push('Seat finder', 'Guest photo wall', 'Thank-you video');
  adds.split(/,\s+(?=[A-Z])/).forEach(x => {
    const n = x.replace(/,?\s*₱.*$/, '').trim();
    if (n && list.indexOf(n) === -1) list.push(n);
  });
  return list.join('\n');
}

function norm_(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function row_(s, r) {
  const x = s.getRange(r, 1, 1, COL.length).getValues()[0], v = {};
  COL.forEach((c, i) => { v[c] = x[i]; });
  return v;
}

function site_(slug) {
  if (!/^[a-z0-9-]{1,60}$/.test(slug || '')) return null;
  const s = orders_().getSheetByName('Sites');
  if (!s || s.getLastRow() < 2) return null;
  const i = s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(r => String(r[0])).indexOf(slug);
  return i < 0 ? null : row_(s, i + 2);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- the website asks for a couple's details, or looks a guest up ----------
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'config') return json_(config_(p.site));
  if (p.action !== 'search') return json_({ ok: true, service: 'guestlist' });
  const v = site_(p.site);
  if (!v || v['Balance paid'] !== true) return json_({ found: false });
  const ss = SpreadsheetApp.openById(v['Sheet ID']);
  const words = norm_(p.name).split(' ').filter(Boolean);
  if (!words.length) return json_({ found: false });
  // every typed word must be in the guest's name (so "juan cruz" matches "Juan Dela Cruz")
  let hits = guests_(ss).filter(g => { const n = norm_(g.name).split(' '); return words.every(w => n.indexOf(w) !== -1); });
  const exact = hits.filter(g => norm_(g.name) === words.join(' '));
  if (exact.length) hits = exact;
  if (hits.length > 1) return json_({ ambiguous: true });
  if (!hits.length) return json_({ found: false });
  const g = hits[0], sheet = ss.getSheetByName('Responses'), r = responseRow_(sheet, g.id);
  let existing = null;
  if (r > 0) { const x = sheet.getRange(r, 1, 1, 8).getValues()[0]; existing = { attending: x[4], count: x[5] }; }
  return json_({ found: true, guest: g, existing: existing }); // never the whole guest list
}

// only what guests will see on the page
function config_(slug) {
  const v = site_(slug);
  if (!v || (v['Down payment received'] !== true && v['Balance paid'] !== true)) return { status: 'closed' };
  const day = d => d instanceof Date ? Utilities.formatDate(d, TZ, 'yyyy-MM-dd') : '';
  const design = Object.keys(DESIGNS).filter(k => DESIGNS[k] === v['Design'])[0] || '';
  const c = {
    design: design, couple: String(v['Couple']), date: day(v['Event date']), rsvpBy: day(v['RSVP deadline']), place: String(v['Place']),
    details: [['Ceremony', v['Ceremony']], ['Reception', v['Reception']], ['Dress code', v['Dress code']]].filter(x => x[1]).map(x => x[0] + ': ' + x[1]),
    songChoices: String(v['Songs']).split(/[,\n]/).map(x => x.trim().slice(0, 30)).filter(Boolean).slice(0, 4),
    photo: (/[-\w]{25,}/.exec(String(v['Photo (Google Drive link)'])) || [''])[0]
  };
  const missing = ['design', 'couple', 'date', 'rsvpBy', 'place'].filter(k => !c[k]);
  return missing.length ? { status: 'incomplete', missing: missing } : { status: v['Balance paid'] === true ? 'live' : 'preview', config: c };
}

function guests_(ss) {
  const s = ss.getSheetByName('Guests');
  if (s.getLastRow() < 2) return [];
  const read = () => s.getRange(2, 1, s.getLastRow() - 1, 5).getValues();
  let rows = read();
  if (rows.some(r => String(r[0]).trim() && !r[4])) {
    const lock = LockService.getScriptLock(), held = lock.hasLock();
    if (!held) lock.waitLock(20000);
    try { rows = read(); giveIds_(s, rows); SpreadsheetApp.flush(); } finally { if (!held) lock.releaseLock(); }
  }
  return rows.filter(r => String(r[0]).trim()).map(r => ({
    id: String(r[4]), name: String(r[0]).trim(), party: String(r[1] || r[0]).trim(), seats: Math.max(1, Number(r[2]) || 1)
  }));
}

// new names get a hidden ID, so a reply stays with its guest even if the name is corrected later
function giveIds_(s, rows) {
  rows.forEach((r, i) => {
    if (String(r[0]).trim() && !r[4]) { r[4] = Utilities.getUuid().slice(0, 8); s.getRange(i + 2, 5).setValue(r[4]); }
  });
}

function responseRow_(sheet, id) {
  const ids = sheet.getRange(1, 2, Math.max(sheet.getLastRow(), 1), 1).getValues();
  for (let i = ids.length - 1; i >= 1; i--) if (String(ids[i][0]) === id) return i + 1;
  return -1;
}

// ---------- save or update a reply ----------
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const v = site_(d.site);
    if (!v || v['Balance paid'] !== true) return json_({ ok: false, error: 'not open' });
    const ss = SpreadsheetApp.openById(v['Sheet ID']);
    const g = guests_(ss).filter(x => x.id === String(d.id))[0];
    if (!g) return json_({ ok: false, error: 'unknown guest' });
    const yes = d.attending === 'Yes';
    const text = (s, n) => safe_(String(s || '').slice(0, n));
    const mobile = String(d.mobile || '').replace(/[^\d+]/g, '').slice(0, 16);
    const email = String(d.email || '').trim().slice(0, 120);
    const row = [new Date(), g.id, safe_(g.name), safe_(g.party), yes ? 'Yes' : 'No', yes ? Math.min(Math.max(1, Math.floor(Number(d.count)) || 1), g.seats) : 0,
      text(d.song, 60), text(d.message, 500), yes && mobile ? "'" + mobile : '', // leading ' keeps the 0 in 09XX
      yes && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? safe_(email) : ''];
    const sheet = ss.getSheetByName('Responses'), r = responseRow_(sheet, g.id);
    sheet.getRange(r > 0 ? r : sheet.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'busy' });
  } finally {
    lock.releaseLock();
  }
}

// ---------- a made-up order, to check that everything works ----------
function testOrder() {
  const day = n => new Date(Date.now() + n * 864e5);
  const slug = addOrder_({
    'Names as they should appear': 'Test Miguel & Andrea', 'Your name': 'Test order', 'Package': 'Starter ₱699', 'Add-ons (optional)': 'Rush order ₱500',
    'Which design do you like?': 'Rustic Garden', 'Event date': day(150), 'RSVP deadline': day(110), 'Ceremony venue and time': 'Sample Church, Tagaytay, 2:00 PM',
    'Reception venue and time': 'Sample Garden, 5:00 PM', 'Dress code': 'Garden formal', 'Song choices for the RSVP chat': 'OPM classics, Disco'
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (closed until you tick a box in the Sites tab)');
}
