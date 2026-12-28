/**
 * The Guestlist Co. order engine. Lives in the business Google account.
 *
 * New order form answer → a row in the "Sites" tab and a guest list Sheet for the couple. The preview opens by itself,
 *                         free, for 3 days. Two kinds of order wait for you: one with a custom theme or a rush order
 *                         (paid first), and one with something missing, like the design. The venue and the RSVP deadline
 *                         can come later: the invitation says "Venue to follow" until you type them in.
 * "Preview open"        → for those that wait: the preview link works for 3 days and they can open their guest list.
 * "Paid in full"        → the site goes live and guests' replies are saved.
 *
 * An unpaid preview closes after the date in "Preview closes". Changing the couple's details or design starts the 3 days
 * again, within the package's rounds of changes ("Change rounds" lists them, one a day at most; delete a line to give one back).
 * Typing in a detail they didn't have yet, like the venue, is free: it's listed in "Still to make" and leaves by itself.
 * "Give 3 more days" is the one extension. None of these keep a preview open past 10 days from "Preview opened".
 * A later date you type in "Preview closes" yourself always wins. With no date the preview stays open.
 * remind() runs every morning and emails the clients whose unpaid preview closes the next day, once each.
 *
 * Every client gets a private page ("Couple page"), where they add their own photo. Classic, Premium and most add-ons
 * work by themselves there too: cards, videos, gift details, seats and guests' photos. "Includes" decides what's on it.
 * "Photo (Google Drive link)" is only a backup, for a client who can't use the page. The photo on their page comes first.
 *
 * Every order gets its own number (GC-1001), never used twice. When a client taps "I've paid" on the payment page, their screenshot
 * comes to the business inbox, and the "Payments" tab keeps one row for each payment, for checking and for disputes.
 *
 * "New private link"    → for a client who shared their private page by mistake. The old link stops working, and the new one is emailed
 *                         to them and put in "Couple page". Their photo, answers, payment page and printed QR codes stay the same.
 * A client who lost the link can get it again at theguestlistcoph.com/find, sent only to the address in "Their Gmail".
 *
 * A live page stays online for the package's months after the event (MONTHS), or until the date you type in "Keep online until".
 * Two weeks before that, the client is emailed. It closes only after that day has passed AND you ticked "OK to close", and then it's
 * only hidden: untick to bring it back. Nothing is ever deleted by the script; it emails you when it's time to (closings_ in Emails.gs).
 *
 * A flood of orders is put on hold (flood_). They stay in the form's answers tab, where ticking HELD makes the order.
 *
 * Emails.gs emails the client at each step while Settings says Automatic emails: On. While it's off, nothing is sent,
 * and the "Message to send" column has the words for you to copy.
 * Run turnOn() once. Run turnOff() to stop new orders from being set up.
 */
const ORDERS_ID = 'ORDERS_SHEET_ID';
const SITE_ROOT = 'https://theguestlistcoph.com/w/';
const TERMS = 'https://theguestlistcoph.com/terms/';
const PAY_QR = 'Payment QR'; // its row in the Settings tab: the picture as text (data:image/png;base64,…). Blank = clients are asked to message us
const TZ = 'Asia/Manila';

const COL = ['Link name', 'Couple', 'Package', 'Preview open', 'Paid in full', 'Message to send', 'Site link', 'Guest list Sheet',
  'Still to make', 'Design', 'Event date', 'RSVP deadline', 'Place', 'Ceremony', 'Reception', 'Dress code', 'Songs', 'Photo (Google Drive link)',
  'Total', 'Client', 'Their Gmail', 'Notes', 'Ordered', 'Sheet ID', 'Includes', 'Motif colours', 'Couple page', 'Couple key', 'Delete guest list after', 'Event type', 'Event name',
  'RSVP style', 'Meal choices', 'Trivia question', 'Emails sent', 'Music', 'Upfront extras', 'Preview closes', 'Give 3 more days', 'Preview opened', 'Change rounds', 'Order number', 'New private link', 'First key',
  'Keep online until', 'OK to close'];
const PREVIEW_DAYS = 3, MAX_DAYS = 10; // MAX_DAYS counts from the first time the preview opened
const MONTHS = { Starter: 3, Classic: 6, Premium: 12 }, NOTICE_DAYS = 14; // online after the event, as on the homepage and /terms; add-ons only = 3
const DAY_MOST = 60, SAME_MOST = 6; // new orders in 24 hours, from everyone and from one email address. Google allows 100 emails a day, and an order takes 1, or 2 if it needs you
const HELD = 'Make this held order';
// what the couple sees on their preview, so a change to one of these starts their days again
const SHOWN = ['Couple', 'Design', 'Event date', 'RSVP deadline', 'Place', 'Ceremony', 'Reception', 'Dress code', 'Songs', 'Photo (Google Drive link)',
  'Includes', 'Motif colours', 'Event type', 'Event name', 'RSVP style', 'Meal choices', 'Trivia question', 'Music'];
// the names clients pick from in the order form; the website has the wording for each (site-builder/events.mjs)
const EVENTS = { wedding: 'Wedding', debut: 'Debut', birthday: 'Birthday', binyag: 'Binyag', anniversary: 'Anniversary', company: 'Company event', other: 'Another celebration' };
const DESIGNS = { 'filipiniana': 'Filipiniana', 'rustic': 'Rustic Garden', 'tropical': 'Tropical Beach', 'moody': 'Moody Romance', 'jeepney': 'Jeepney',
  'celestial': 'Written in the Stars', 'sunflower': 'Sunflower', 'secret-garden': 'Secret Garden', 'romantic': 'Classic Romantic',
  'boho': 'Boho', 'retro': 'Retro 70s', 'minimalist': 'Minimalist', 'polaroid': 'Instant Film', 'passport': 'Passport', 'latte': 'Café Latte',
  'theatre': 'Opening Night', 'calendar': 'Desk Calendar', 'cathedral': 'Cathedral Doors', 'barn': 'Barn Doors', 'peony': 'Blush Peony',
  'typewriter': 'Love Letter', 'neon': 'Neon Sign', 'destination': 'Destination', 'fireworks': 'Fireworks', 'puzzle': 'Perfect Match',
  'snow-globe': 'Snow Globe', 'blinds': 'Window Blinds', 'departures': 'Departures Board', 'lanterns': 'Sky Lanterns', 'kraft': 'Kraft Envelope',
  'beach-sunset': 'Beach Sunset', 'photobooth': 'Photobooth Strip',
  // Other events
  'event-debut': 'The debut issue', 'event-birthday': 'Level 30', 'event-binyag': 'Baby mobile', 'event-anniversary': 'The silver edition',
  'event-corporate': 'Summit badge', 'event-first-birthday': 'Gift box', 'event-space-birthday': 'Space mission', 'event-graduation': 'Cap toss',
  'event-gender-reveal': 'Pop the balloon', 'event-bridal-shower': 'Tea party', 'event-engagement': 'Ring box', 'event-retirement': 'Clock out',
  'event-housewarming': 'Turn the key', 'event-reunion': 'Yearbook', 'event-christmas-party': 'Parol Night', 'event-golden-50th': 'Gold cake',
  'event-unicorn': 'Unicorn cake', 'event-debut-glam': 'Party popper', 'event-neon-21st': 'Neon 21', 'event-baby-shower': 'Baby bloom',
  'event-carnival': 'Carnival', 'event-monito': 'Monito-monita', 'event-new-year': 'New Year’s Eve', 'event-outing': 'Company outing',
  'event-grand-opening': 'Grand opening', 'event-book-launch': 'Press release', 'event-conference': 'Conference board', 'event-mid-autumn': 'Lantern dinner',
  'event-xmas-reunion': 'Christmas reunion', 'event-team-building': 'Team puzzle', 'event-golden-anniv': 'Our story book', 'event-fiesta': 'Barrio fiesta',
  'event-debut-roses': 'Eighteen roses', 'event-debut-ball': 'Royal ball', 'event-debut-butterfly': 'Butterfly garden', 'event-debut-mask': 'Masquerade', 'event-debut-bow': 'Ribbons and bows', 'event-debut-forest': 'Enchanted forest' };
// the music that plays on the invitation: the names on theguestlistcoph.com/music/, each with its file there (kit/song-<name>.aac)
const MUSIC = { 'piano': 'Romantic piano', 'first-dance': 'First dance', 'acoustic': 'Soft acoustic', 'golden-hour': 'Golden hour', 'strings': 'Soft strings',
  'harp-garden': 'Harp garden', 'candlelight': 'Candlelight', 'starlight': 'Starlight', 'garden-quartet': 'Garden quartet', 'evergreen': 'Evergreen',
  'paper-letters': 'Paper letters', 'paris-cafe': 'Paris café', 'canon-in-d': 'Canon in D', 'jesu-joy': 'Jesu, Joy of Man’s Desiring', 'gymnopedie': 'Gymnopédie No. 1',
  'blue-danube': 'The Blue Danube', 'minuet-in-g': 'Minuet in G', 'ode-to-joy': 'Ode to Joy', 'fur-elise': 'Für Elise', 'morning-mood': 'Morning Mood',
  'greensleeves': 'Greensleeves', 'harana': 'Harana guitar', 'rondalla': 'Rondalla', 'island-breeze': 'Island breeze', 'bossa-sunset': 'Bossa sunset',
  'town-fiesta': 'Town fiesta', 'gong-festival': 'Gong festival', 'lofi': 'Dreamy lo-fi', 'open-road': 'Open road', 'upbeat': 'Upbeat',
  'slow-jam': 'Slow jam', 'rainy-day': 'Rainy day', 'festive': 'Festive', 'dance-floor': 'Dance floor', 'neon-nights': 'Neon nights',
  'grand-entrance': 'Grand entrance', 'champagne-swing': 'Champagne swing', 'big-night': 'Big night', 'happy-birthday': 'Happy Birthday', 'latin-night': 'Latin night',
  'rooftop': 'Rooftop', 'level-up': 'Level up', 'music-box': 'Music box', 'cradle-song': 'Cradle Song', 'little-party': 'Little party',
  'chapel': 'Chapel', 'parol-lights': 'Parol lights', 'jingle-bells': 'Jingle Bells', 'silent-night': 'Silent Night', 'auld-lang-syne': 'Auld Lang Syne' };
// how guests reply: the homepage's RSVP tab (site-builder/styles/). Blank is the chat.
const STYLES = { 'chat': 'Chat with the couple', 'angpao': 'Red envelope', 'bingo': 'Bingo card', 'blush': 'Blush', 'boarding': 'Boarding pass',
  'cassette': 'Mixtape', 'cinema': 'Movie premiere', 'departures': 'Departures board', 'fest': 'Love Fest ’27', 'fiesta': 'Fiesta',
  'fortune': 'Fortune cookie', 'heritage': 'Heritage', 'hotel': 'Hotel key card', 'kape': 'Coffee order', 'library': 'Library card',
  'menu': 'Dinner menu', 'newspaper': 'Newspaper', 'now-playing': 'Now playing', 'postcard': 'Reply postcard', 'quiz': 'Couple trivia',
  'raffle': 'Raffle ticket', 'recipe': 'Recipe card', 'report-card': 'Report card', 'sarisari': 'Sari-sari store',
  'scrapbook': 'Kraft scrapbook', 'seed-packet': 'Seed packet', 'steps': 'Garden steps', 'swiss': 'Swiss minimal', 'telegram': 'Love telegram',
  'train': 'Love Rail ticket', 'weather': 'Forecast', 'wine-list': 'Wine list' };
// what the couple's own page and the extra guest pages can do; "Includes" holds these names, and you can add or remove them for an order
const EXTRAS = { simple: 'Simple invitation', invite: 'Full invitation', cards: 'QR cards', gifts: 'Gift registry', save: 'Save-the-date video', seat: 'Seat finder', photos: 'Photo wall', thanks: 'Thank-you video', ninong: 'Ninong and ninang video' };
const PACKS = { Starter: ['simple'], Classic: ['invite', 'cards', 'gifts', 'save'], Premium: ['invite', 'cards', 'gifts', 'save', 'seat', 'photos', 'thanks'] };   // the ninong and ninang video is only an add-on, and an invitation comes only with a package: simple in Starter, full in the others
const RESPONSE_HEADERS = ['Timestamp', 'GuestID', 'Name', 'Party', 'Attending', 'Count', 'Song', 'Message', 'Mobile', 'Email', 'Meals'];

// ---------- switch on / off ----------
function turnOn() {
  const ss = orders_();
  sites_(ss);
  turnOff();
  ScriptApp.newTrigger('onOrder').forSpreadsheet(ss).onFormSubmit().create();
  ScriptApp.newTrigger('onTick').forSpreadsheet(ss).onEdit().create();
  remindDaily();
  Logger.log('On. New orders will appear in the Sites tab: ' + ss.getUrl());
}

function turnOff() {
  ScriptApp.getProjectTriggers().filter(t => ['onOrder', 'onTick', 'remind'].indexOf(t.getHandlerFunction()) !== -1)
    .forEach(t => ScriptApp.deleteTrigger(t));
}

function orders_() { return SpreadsheetApp.openById(ORDERS_ID); }

// the Sites and Settings tabs, made the first time
function sites_(ss) {
  let set = ss.getSheetByName('Settings');
  if (!set) {
    set = ss.insertSheet('Settings');
    set.getRange('B:B').setNumberFormat('@');
    set.getRange(1, 1).setValue(PAY_QR).setFontWeight('bold');
  }
  let s = ss.getSheetByName('Sites');
  const had = s ? s.getLastColumn() : 0;
  if (s && had < COL.length) { // new columns on an older tab
    wide_(s);
    s.getRange(1, 1, 1, COL.length).setValues([COL]).setFontWeight('bold').setBackground('#F5F0E8');
    formats_(s);
    s.hideColumns(col_('Couple key'));
    s.hideColumns(col_('First key'));
    ['Give 3 more days', 'New private link', 'OK to close'].forEach(c => { if (had < col_(c) && s.getLastRow() > 1) s.getRange(2, col_(c), s.getLastRow() - 1, 1).insertCheckboxes(); });
  }
  if (!s) {
    s = ss.insertSheet('Sites', 0);
    wide_(s);
    s.getRange(1, 1, 1, COL.length).setValues([COL]).setFontWeight('bold').setBackground('#F5F0E8');
    s.setFrozenRows(1);
    s.setFrozenColumns(2);
    formats_(s);
    s.setColumnWidth(col_('Message to send'), 320);
    s.hideColumns(col_('Sheet ID'));
    s.hideColumns(col_('Couple key'));
    s.hideColumns(col_('First key'));
  }
  return s;
}
function formats_(s) {
  ['Event date', 'RSVP deadline', 'Ordered', 'Delete guest list after', 'Preview closes', 'Preview opened', 'Keep online until'].forEach(c => s.getRange(2, col_(c), 999, 1).setNumberFormat('mmm d, yyyy'));
  ['Total', 'Upfront extras'].forEach(c => s.getRange(2, col_(c), 999, 1).setNumberFormat('"₱"#,##0'));
}
// Run this once after changing the columns or the words in message_(): it updates the headings and every row's "Message to send",
// and gives a private page and an order number to orders that have none.
function refreshSites() {
  const s = sites_(orders_());
  s.getRange(1, 1, 1, COL.length).setValues([COL]);
  payments_(s.getParent());
  for (let r = 2; r <= s.getLastRow(); r++) {
    if (!s.getRange(r, 1).getValue()) continue;
    privatePage_(s, r, row_(s, r));
    if (!s.getRange(r, col_('Order number')).getValue()) s.getRange(r, col_('Order number')).setValue(orderNo_(s));
    s.getRange(r, col_('Message to send')).setFormula((only_(row_(s, r)) ? messageOnly_ : message_)(r, payLink_(row_(s, r))));
  }
}
// fills in "Couple page" if it's empty
function privatePage_(s, r, v) {
  if (v['Couple page'] || !v['Couple key'] || !v['Site link']) return;
  v['Couple page'] = v['Site link'] + page_(event_(v['Event type'])) + v['Couple key'];
  s.getRange(r, col_('Couple page')).setValue(v['Couple page']);
}
function wide_(s) { const more = COL.length - s.getMaxColumns(); if (more > 0) s.insertColumnsAfter(s.getMaxColumns(), more); } // a new tab has 26
function col_(name) { return COL.indexOf(name) + 1; }

// ---------- a new order ----------
function onOrder(e) {
  const sheet = e.range.getSheet();
  const heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const row = sheet.getRange(e.range.getRow(), 1, 1, heads.length).getValues()[0];
  const a = {};
  heads.forEach((h, i) => { a[h] = row[i]; });
  if (!a['Names as they should appear']) return;
  const slug = addOrder_(a, true);
  if (!slug) return hold_(sheet, e.range.getRow(), a);
  finish_(slug);
}
function finish_(slug) {
  const s = sites_(orders_());
  const at = s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(x => String(x[0])).indexOf(slug);
  if (at === -1) return;
  share_(row_(s, at + 2));
  mailSoon_(s, at + 2, true);
}

// Too many orders in the last 24 hours, from everyone or from one address. Normal clients never get near this.
function flood_(s, email) {
  const n = s.getLastRow() - 1;
  if (n < 1) return false;
  const since = Date.now() - 864e5, who = address_(email);
  const from = s.getRange(2, col_('Their Gmail'), n, 1).getValues(), at = s.getRange(2, col_('Ordered'), n, 1).getValues();
  const recent = from.filter((x, i) => at[i][0] instanceof Date && at[i][0].getTime() > since);
  return recent.length >= DAY_MOST || recent.filter(x => address_(x[0]) === who).length >= SAME_MOST;
}
// The order stays in the form's answers with a box to tick. You get one email an hour at most, however many there are.
function hold_(sheet, row, a) {
  const lock = LockService.getScriptLock(), held = lock.tryLock(20000);
  try {
    const heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim());
    let c = heads.indexOf(HELD) + 1;
    if (!c) { c = heads.length + 1; if (c > sheet.getMaxColumns()) sheet.insertColumnAfter(c - 1); sheet.getRange(1, c).setValue(HELD); }
    sheet.getRange(row, c).insertCheckboxes();
    SpreadsheetApp.flush();
  } finally { if (held) lock.releaseLock(); }
  const seen = CacheService.getScriptCache();
  if (seen.get('held')) return;
  seen.put('held', '1', 3600);
  const ss = sheet.getParent();
  post_(STUDIO, 'An order is on hold: ' + String(a['Names as they should appear']).slice(0, 60), [
    'This order couldn’t be made right away, usually because more orders than normal came in. No preview was made and no email went to the client. More may be waiting.',
    'Look through them in the form’s answers. For each real one, tick “' + HELD + '” in the last column, and it’s made and emailed like any other order. Leave the fake ones.',
    { url: ss.getUrl() + '#gid=' + sheet.getSheetId(), text: 'Open the form’s answers', main: true }]);
}
// You ticked a held order
function release_(e) {
  const sheet = e.range.getSheet(), heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(h => String(h).trim()), c = heads.indexOf(HELD) + 1;
  if (!c || e.range.getColumn() > c || e.range.getLastColumn() < c) return;
  for (let r = Math.max(e.range.getRow(), 2); r <= e.range.getLastRow(); r++) {
    const row = sheet.getRange(r, 1, 1, heads.length).getValues()[0], a = {};
    if (row[c - 1] !== true) continue;
    heads.forEach((h, i) => { a[h] = row[i]; });
    if (!a['Names as they should appear']) continue;
    sheet.getRange(r, c).removeCheckboxes().setValue('Made'); // first, so a second tap can't make it twice
    SpreadsheetApp.flush();
    let slug = '';
    try { slug = addOrder_(a); } finally { if (!slug) sheet.getRange(r, c).insertCheckboxes(); }
    finish_(slug);
  }
}

function addOrder_(a, check) {
  const lock = LockService.getScriptLock();
  let made = false;
  try {
    lock.waitLock(30000);
    const ss = orders_(), s = sites_(ss);
    if (check && flood_(s, a['Your email address'] || a['Your Gmail address'])) return '';
    const text = k => String(a[k] || '').trim();
    const event = event_(text('What are we celebrating?')), named = text('What is the event called?').slice(0, 60);
    const shown = text('Names as they should appear');
    const couple = (event === 'company' ? shown : shown.replace(/\s+(?:and|at|\+)\s+/i, ' & ')).slice(0, 60);
    const date = a['Event date'];
    const taken = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
    const slug = slug_(couple, date, taken);
    const link = SITE_ROOT + slug;
    const guest = guestSheet_(couple, link);
    const pack = text('Package'), adds = text('Add-ons (optional)');
    const main = text('Main venue and time') || text('Ceremony venue and time'), second = text('Second venue and time') || text('Reception venue and time');
    const ceremony = tba_(main) || none_(main) ? '' : main, reception = tba_(second) || none_(second) ? '' : second;
    const by = a['RSVP deadline'] instanceof Date ? a['RSVP deadline'] : '';
    const key = newKey_(), has = includes_(pack, adds);
    const asked = text('Which design do you like?'), look = pick_(asked, text('Which RSVP style do you like?'));
    const meals = text('Meal choices').replace(/\s*\n\s*/g, ', ').slice(0, 300), trivia = text('Trivia question').slice(0, 600);
    const upfront = upfront_(adds), place = place_(ceremony);
    // the free preview opens right away, unless something has to be paid first or the invitation would have a gap
    const only = only_({ 'Package': pack, 'Includes': has.join(', ') }), stuck = only && (!has.length || has.indexOf(EXTRAS.cards) !== -1);   // the QR invite needs an invitation to open
    const ready = !upfront && !stuck && !!(couple && date instanceof Date && (look.design || (look.style && look.style !== STYLES.chat)));
    const v = {
      'Order number': orderNo_(s), 'Link name': slug, 'Couple': couple, 'Package': pack, 'Preview open': ready, 'Paid in full': false, 'Upfront extras': upfront, 'Preview closes': ready ? closes_({}) : '',
      'Give 3 more days': false, 'New private link': false, 'Preview opened': ready ? day_(0) : '',
      'Site link': link, 'Guest list Sheet': guest.getUrl(), 'Still to make': toMake_(pack, adds, asked, { place: place, second: !!reception || none_(second) || (!second && event !== 'wedding'), by: by, motif: text('Motif or colours'), only: only, stuck: stuck }, event, named, look, meals, trivia), 'Design': look.design,
      'Event date': date, 'RSVP deadline': by, 'Place': place, 'Ceremony': ceremony,
      'Reception': reception, 'Dress code': text('Dress code'),
      'Songs': text('Song choices for the RSVP chat').replace(/\s*\n\s*/g, ', '), 'Photo (Google Drive link)': '',
      'Total': total_(pack, adds), 'Client': [text('Your name'), text('Your Facebook or Instagram name'), text('Mobile number')].filter(Boolean).join(' · '),
      'Their Gmail': text('Your email address') || text('Your Gmail address'),
      'Notes': [main && !ceremony && 'Main venue: ' + main, tba_(second) && 'Second venue: ' + second, asked && 'Asked for design: ' + asked, text('Motif or colours') && 'Motif: ' + text('Motif or colours'),
        text('How many guests?') && 'Guests: ' + text('How many guests?'), text('Anything else we should know?')].filter(Boolean).join('\n'),
      'Ordered': new Date(), 'Sheet ID': guest.getId(), 'Includes': has.join(', '),
      'Motif colours': text('Motif or colours'), 'Couple page': link + page_(event) + key, 'Couple key': key, 'Event type': EVENTS[event], 'Event name': named,
      'RSVP style': look.style || STYLES.chat, 'Meal choices': meals, 'Trivia question': trivia, 'Music': music_(text('Music for your invitation')),
      'OK to close': false, 'Delete guest list after': date instanceof Date ? new Date(ends_({ 'Package': pack, 'Event date': date }).getTime() + 30 * 864e5) : ''
    };
    const r = s.getLastRow() + 1;
    s.getRange(r, 1, 1, COL.length).setValues([COL.map(c => typeof v[c] === 'string' ? safe_(v[c]) : v[c] === undefined ? '' : v[c])]);
    made = true;
    s.getRange(r, col_('Preview open'), 1, 2).insertCheckboxes();
    ['Give 3 more days', 'New private link', 'OK to close'].forEach(c => s.getRange(r, col_(c)).insertCheckboxes());
    [['Design', DESIGNS], ['Event type', EVENTS], ['RSVP style', STYLES]].forEach(x => {
      s.getRange(r, col_(x[0])).setDataValidation(SpreadsheetApp.newDataValidation()
        .requireValueInList(Object.keys(x[1]).map(k => x[1][k]), true).setAllowInvalid(false).build());
    });
    s.getRange(r, col_('Music')).setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(Object.keys(MUSIC).map(k => MUSIC[k]), true).setAllowInvalid(false).build());
    s.getRange(r, col_('Message to send')).setFormula((only ? messageOnly_ : message_)(r, payLink_(v)));
    prepare_(guest, has);
    return slug;
  } catch (err) {
    if (!check || made) throw err;
    console.error(err.message); // too busy, or a Google limit was reached: hold it, so it isn't lost
    return '';
  } finally {
    lock.releaseLock();
  }
}

// the message changes by itself when you tick a box, and has the payment page's link once Settings has a payment QR
function message_(r, pay) {
  const c = n => '$' + letter_(col_(n)) + r;
  const rest = 'SUBSTITUTE(' + c('Includes') + ',"Simple invitation","")';   // what's on the private page besides Starter's invitation
  const list = 'IF(' + c('Couple page') + '="",' + c('Guest list Sheet') + ',REGEXREPLACE(' + c('Couple page') + ',"/(couple|host)\\?","/guests?"))'; // the same link as listLink_
  const peso = x => 'TEXT(' + x + ',"₱#,##0")';
  const left = c('Total') + '-N(' + c('Upfront extras') + ')', ask = '". Message us here and we\'ll send you the payment details."';
  const send = '&' + (pay ? 'IF(IFERROR(VLOOKUP("' + PAY_QR + '",Settings!$A:$B,2,FALSE),"")="",' + ask + '," by QR from your bank app, GCash or Maya. Open this link for the QR: ' + pay + ' After you pay, tap “I’ve paid” there.")' : ask) + '&"';
  return '="Order number: "&' + c('Order number') + '&CHAR(10)&CHAR(10)&IF(' + c('Paid in full') + ',"Your invitation is live! 🎉 Here\'s the link to share: "&' + c('Site link') +
    '&CHAR(10)&CHAR(10)&"One link works for everyone. Guests type their name to find their invitation. See who\'s coming on your guest list: "&' + list +
    '&IF(' + c('Couple page') + '="","",CHAR(10)&CHAR(10)&IF(' + rest + '="","You can still change your invitation and photo on your private page: ","Your cards, videos and everything else are ready to download on your private page: ")&' + c('Couple page') + ')' +
    ',IF(' + c('Preview open') + ',"Your preview is ready! 💌 Look through your invitation here: "&' + c('Site link') +
    '&CHAR(10)&CHAR(10)&"Please add your guests here, one by one or by pasting a list. Keep this link private too: "&' + list +
    '&IF(OR(' + c('Place') + '="",' + c('RSVP deadline') + '=""),CHAR(10)&CHAR(10)&"No venue or RSVP deadline yet? No rush, your invitation says it\'s to follow. Send it when you have it, and adding it is free.","")' +
    '&IF(' + c('Couple page') + '="","",CHAR(10)&CHAR(10)&IF(ISNUMBER(SEARCH("invitation",' + c('Includes') + ')),"Fill in your invitation and add your photo on your private page","Add your photo on your private page")&IF(' + rest + '="","",", where you\'ll also find the rest of your package")&". Please don\'t share this link: "&' + c('Couple page') + ')' +
    '&CHAR(10)&CHAR(10)&"Tell us your changes in one message. Once you love it, please send one payment of "&' + peso(left) + send + ' Your invitation goes live after we check it."' +
    '&IF(' + c('Preview closes') + '="","",CHAR(10)&CHAR(10)&"Your preview stays open until "&TEXT(' + c('Preview closes') + ',"mmmm d")&"."&IF(' + c('Give 3 more days') + ',""," Need more time? Tell us and we\'ll add 3 more days, once."))&CHAR(10)&CHAR(10)&"Our payment and refund terms: ' + TERMS + '"' +
    ',"Yay, let\'s get started! Your total is "&' + peso(c('Total')) + '&"."&IF(N(' + c('Upfront extras') + ')>0," Your custom theme or rush order is paid first, so please send "&' + peso(c('Upfront extras')) + send +
    ' You pay the rest only after you see your preview."," We\'ll send your free preview as soon as we have all your details.")&" Our payment and refund terms: ' + TERMS + '"))';
}
// the same for add-ons on their own, which have no invitation to open or send
function messageOnly_(r, pay) {
  const c = n => '$' + letter_(col_(n)) + r, n = 'CHAR(10)&CHAR(10)', peso = x => 'TEXT(' + x + ',"₱#,##0")';
  const ask = '". Message us here and we\'ll send you the payment details."';
  const send = pay ? 'IF(IFERROR(VLOOKUP("' + PAY_QR + '",Settings!$A:$B,2,FALSE),"")="",' + ask + '," by QR from your bank app, GCash or Maya. Open this link for the QR: ' + pay + ' After you pay, tap “I’ve paid” there.")' : ask;
  return '="Order number: "&' + c('Order number') + '&' + n + '&IF(' + c('Paid in full') + ',"Your order is live! 🎉 Everything is on your private page: "&' + c('Couple page') +
    ',IF(' + c('Preview open') + ',"Your preview is ready! 💌 You ordered: "&' + c('Includes') + '&". Try it on your private page, and please don\'t share this link: "&' + c('Couple page') +
    '&' + n + '&"Once you love it, please send one payment of "&' + peso(c('Total') + '-N(' + c('Upfront extras') + ')') + '&' + send + '&" It goes live after we check it."' +
    '&IF(' + c('Preview closes') + '="","",' + n + '&"Your preview stays open until "&TEXT(' + c('Preview closes') + ',"mmmm d")&".")' +
    ',"Yay, let\'s get started! Your total is "&' + peso(c('Total')) + '&"."&IF(N(' + c('Upfront extras') + ')>0," Your custom theme or rush order is paid first, so please send "&' + peso(c('Upfront extras')) + '&' + send + ',"")' +
    ')&' + n + '&"Our payment and refund terms: ' + TERMS + '")';
}
function letter_(n) { let s = ''; while (n) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; }

// ---------- your ticks ----------
// Ticking "Preview open" starts its 3 days and lets the couple open their own guest list, if they gave a Gmail address (or once you type one).
// Changing what the couple sees starts the days again, and "Give 3 more days" adds to them (limits: see the top). Changing "Includes" adds what the guest list Sheet needs for it.
// Any change to an order then sends the email it's due, if emails are on (Emails.gs).
function onTick(e) {
  const s = e.range.getSheet(), from = e.range.getColumn(), to = from + e.range.getNumColumns() - 1;
  if (s.getName() === 'Settings') return paymentAlert_(e);
  if (s.getName() === 'Payments') return received_(e);
  if (s.getName() !== 'Sites') return s.getFormUrl() ? release_(e) : undefined;
  const hit = name => col_(name) >= from && col_(name) <= to;
  const last = Math.min(e.range.getRow() + e.range.getNumRows() - 1, s.getLastRow());
  for (let r = Math.max(e.range.getRow(), 2); r <= last; r++) {
    const v = row_(s, r);
    const free = arrived_(s, r, v, hit);
    if (v['Preview open'] === true && v['Paid in full'] !== true) timing_(s, r, v, hit, free);
    if (hit('Includes')) {
      const has = extras_(v);
      privatePage_(s, r, v);
      if (v['Sheet ID']) prepare_(SpreadsheetApp.openById(v['Sheet ID']), has.map(k => EXTRAS[k]));
    }
    if (hit('New private link') && v['New private link'] === true) newLink_(s, r);
    if (hit('Preview open') || hit('Paid in full')) settle_(s.getParent(), v, hit);
    if (hit('Preview open') || hit('Paid in full') || hit('Their Gmail')) share_(v);
    mailSoon_(s, r);
  }
  catchUp_(s);
}

// Clients pay to what's in Settings, so every edit there is emailed to you, whoever made it. (The Payment QR window, PaymentQr.gs, sends its own.)
function paymentAlert_(e) {
  const s = e.range.getSheet(), n = e.range.getNumRows(), pay = pay_(s.getParent());
  const what = s.getRange(e.range.getRow(), 1, n, 1).getDisplayValues().map(x => x[0]).filter(Boolean).slice(0, 5).join(', ') || e.range.getA1Notation();
  post_(STUDIO, 'Your payment details were edited: ' + what, ['Someone changed this in the Settings tab of your Orders Sheet: ' + what + '.', { title: 'What clients see now', rows: [['Payment QR', pay.qr ? 'On' : 'Missing or damaged, so clients are asked to message you']] },
    'If this was you, there’s nothing to do. If it wasn’t, check the details right away, then change the password of your business Gmail.', { url: s.getParent().getUrl() + '#gid=' + s.getSheetId(), text: 'Check your payment details' }]);
}
// Run once: only this account can edit the Settings tab, even if the Orders Sheet is shared with someone later.
function lockPayment() { const s = orders_().getSheetByName('Settings'); lock_(s, s, 'Payment details'); }

// When boxes are ticked within a second or two of each other, Google may report only the first tick. This looks at every
// order for a tick that was missed and does what it should have done. The morning reminders run it too.
function catchUp_(s) {
  SpreadsheetApp.flush();
  if (s.getLastRow() < 2) return;
  s.getRange(2, 1, s.getLastRow() - 1, COL.length).getValues().forEach((x, i) => {
    const v = {}, r = i + 2, log = String(x[col_('Emails sent') - 1] || '');
    COL.forEach((c, k) => { v[c] = x[k]; });
    if (!v['Link name'] || !log) return; // orders from before the emails are left alone
    const open = v['Preview open'] === true, paid = v['Paid in full'] === true;
    if (open && !paid && !(v['Preview opened'] instanceof Date)) timing_(s, r, v, name => name === 'Preview open', []);
    const stage = paid ? 'Live link' : open ? 'Preview' : '';
    if (!stage || /^Waiting: (?!sending$)/m.test(log) || log.indexOf('Live link sent') !== -1 || log.indexOf(stage + ' sent') !== -1) return;
    settle_(s.getParent(), v, name => name === 'Preview open' || (paid && name === 'Paid in full'));
    share_(v);
    mailSoon_(s, r);
  });
}

// The couple can open their own guest list once their preview is open. A mistyped address must not stop the order.
function share_(v) {
  if ((v['Preview open'] !== true && v['Paid in full'] !== true) || !v['Sheet ID'] || !/^[^\s@,]+@gmail\.com$/i.test(v['Their Gmail'])) return;
  try { SpreadsheetApp.openById(v['Sheet ID']).addEditor(v['Their Gmail']); } catch (err) { console.warn(err.message); }
}

// Details a client can send later: the line in "Still to make" that asks for each, and the columns it's typed in.
const LATER = { 'Ask for the main venue': ['Ceremony', 'Place'], 'Ask for the second venue': ['Reception'], 'Ask for the RSVP deadline': ['RSVP deadline'],
  'Ask for the meal choices': ['Meal choices'], 'Ask for a trivia question': ['Trivia question'], 'Ask what the event is called': ['Event name'] };

// A detail we were waiting for was typed in: takes its line off "Still to make" and says which columns don't count as a change.
function arrived_(s, r, v, hit) {
  const free = [], list = String(v['Still to make']).split('\n');
  const left = list.filter(line => {
    const cols = LATER[Object.keys(LATER).filter(k => line.indexOf(k) === 0)[0]] || [];
    const typed = cols.filter(c => hit(c) && String(v[c]).trim());
    if (!typed.length) return true;
    if (cols[0] === 'Ceremony' && !v['Place']) { // "San Agustin Church, 2:00 PM" gives the place too
      v['Place'] = place_(String(v['Ceremony']));
      s.getRange(r, col_('Place')).setValue(safe_(v['Place']));
    }
    free.push.apply(free, cols);
    return cols.some(c => !String(v[c]).trim()); // a place with no time yet stays on the list
  });
  if (left.length < list.length) s.getRange(r, col_('Still to make')).setValue(v['Still to make'] = left.join('\n'));
  return free;
}

// Moves "Preview closes" after a tick or a change to an open, unpaid preview.
function timing_(s, r, v, hit, free) {
  const put = (name, x) => { v[name] = x; s.getRange(r, col_(name)).setValue(x); };
  const later = d => { if (!(v['Preview closes'] instanceof Date) || d > v['Preview closes']) put('Preview closes', d); }; // never sooner than a date you typed yourself
  const dated = v['Preview closes'] instanceof Date;
  if (!(v['Preview opened'] instanceof Date) && (dated || hit('Preview open'))) put('Preview opened', dated ? new Date(v['Preview closes'].getTime() - PREVIEW_DAYS * 864e5) : day_(0));
  if (hit('Preview open')) later(closes_(v));
  if (!dated) return;
  if (hit('Give 3 more days') && v['Give 3 more days'] === true) later(closes_(v, new Date(Math.max(v['Preview closes'], day_(0)))));
  if (free.some(hit)) later(closes_(v));
  if (SHOWN.some(c => hit(c) && free.indexOf(c) === -1)) {
    const today = Utilities.formatDate(new Date(), TZ, 'MMM d'), list = String(v['Change rounds'] || '').split('\n').filter(Boolean);
    if (!list.some(x => x.endsWith(', ' + today))) {
      list.push((list.length < rounds_(v) ? 'Round ' + (list.length + 1) : 'Extra round (₱150)') + ', ' + today);
      put('Change rounds', list.join('\n'));
    }
    if (list.length <= rounds_(v)) later(closes_(v));
  }
}
function rounds_(v) { return /^Premium/.test(v['Package']) ? 3 : /^Classic/.test(v['Package']) ? 2 : 1; } // the rounds of changes in the package

// midnight in Manila, some days from now
function day_(days) { return new Date(Utilities.formatDate(new Date(Date.now() + days * 864e5), TZ, "yyyy-MM-dd'T'00:00:00XXX")); }
// the last day a preview is open: 3 days from today (or from a later day), but no more than 10 from the first day
function limit_(v) { return new Date((v['Preview opened'] instanceof Date ? v['Preview opened'] : day_(0)).getTime() + MAX_DAYS * 864e5); }
function closes_(v, from) { return new Date(Math.min((from || day_(0)).getTime() + PREVIEW_DAYS * 864e5, limit_(v).getTime())); }
function closed_(v) { return v['Paid in full'] !== true && v['Preview closes'] instanceof Date && Date.now() >= v['Preview closes'].getTime() + 864e5; }

// ---------- when a live page's time is up ----------
// the last day it's online: the date you typed, or the package's months after the event
function ends_(v) {
  if (v['Keep online until'] instanceof Date) return v['Keep online until'];
  if (!(v['Event date'] instanceof Date)) return null;
  const d = new Date(v['Event date']), pack = String(v['Package']).split(' ')[0];
  d.setMonth(d.getMonth() + (MONTHS[pack] || 3));
  return d;
}
function ymd_(d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); }
// The last day we told the client, from "Emails sent". Moving the event later makes it out of date, so they're told again before anything closes.
function told_(v) {
  const all = String(v['Emails sent'] || '').match(/^Closing notice.*\(online until \d{4}-\d\d-\d\d\)$/gm), end = ends_(v);
  const day = all ? all.pop().slice(-11, -1) : '';
  return day && end && day >= ymd_(end) ? day : '';
}
// Hidden, not deleted: needs the client's notice, the day to have passed, and your tick
function ended_(v) { const day = v['Paid in full'] === true && v['OK to close'] === true && told_(v); return !!day && ymd_(new Date()) > day; }
function live_(v) { return !!v && v['Paid in full'] === true && !ended_(v); }

// ---------- the couple's guest list ----------
function guestSheet_(couple, link) {
  const ss = SpreadsheetApp.create('Guest list | ' + couple);
  ss.setSpreadsheetTimeZone(TZ);
  const g = ss.getSheets()[0].setName('Guests');
  guestTab_(g, link);
  const r = ss.insertSheet('Responses');
  r.getRange(1, 1, 1, RESPONSE_HEADERS.length).setValues([RESPONSE_HEADERS]).setFontWeight('bold').setBackground('#F5F0E8');
  r.setFrozenRows(1);
  r.getRange('I:I').setNumberFormat('@'); // keep the leading 0 of mobile numbers
  r.hideColumns(2);
  summary_(ss.insertSheet('Summary'));
  return ss;
}

// The Guests tab: headings, examples, hints and personal links; safe to run again on a list with guests in it.
// The links' formula sits in the locked heading row, so couples can sort, add and delete guests without breaking it.
// Its ranges start at row 1 because a range from row 2 would move down when someone adds a row above the first guest.
function guestTab_(g, link) {
  g.getRange('A1:E1').setValues([['Name (as on the invitation)', 'Group or family name', 'Seats', '', 'GuestID']])
    .setFontWeight('bold').setBackground('#F5F0E8').setWrap(true).setVerticalAlignment('middle');
  g.getRange('D2:D').clearContent();
  g.getRange('D1').setFormula('=ARRAYFORMULA(IF(ROW(A1:A)=1,"Personal link",IF(A1:A="","",IF(LEFT(A1:A,8)="Example:","Example only. Type over it, or delete the row.","' + link + '?to="&ENCODEURL(A1:A)))))');
  // something pasted under "Personal link" stops every link, so the heading beside it says how to get them back
  g.getRange('B1').setFormula('=IF(ISERROR(D1),"⚠ The links stopped. Press Ctrl+Z, or delete what was added under Personal link.","Group or family name")');
  g.getRange('A1:D1').setNotes([['One row for each invitation. Type the name the way it is on the invitation, because guests type it to find theirs.',
    'How the RSVP greets them, like “Dela Cruz family”. Leave it blank to use the name.', 'How many people this invitation is for, as a number.',
    'These links make themselves when you type a name. Send each guest their own link and they won’t need to type their name.']]);
  g.setFrozenRows(1);
  g.setColumnWidth(1, 240); g.setColumnWidth(2, 200); g.setColumnWidth(4, 420);
  g.hideColumns(5);
  if (!g.getRange('A2:A').getValues().some(x => String(x[0]).trim())) g.getRange('A2:C4').setValues([
    ['Example: Juan Dela Cruz', 'Dela Cruz family', 4], ['Example: Tita Lorna Reyes', 'Tita Lorna and Tito Boy', 2], ['Example: Paolo Santos', '', 1]]);
  const rule = () => SpreadsheetApp.newDataValidation().setAllowInvalid(false);
  g.getRange('C2:C').setDataValidation(rule().requireNumberBetween(1, 200).setHelpText('Type only a number here, like 2.').build());
  g.getRange('D2:D').setDataValidation(rule().requireFormulaSatisfied('=D2=IF($A2="","",IF(LEFT($A2,8)="Example:","Example only. Type over it, or delete the row.","' + link + '?to="&ENCODEURL($A2)))')
    .setHelpText('Please leave this column as it is. The link makes itself when you type a name in the first column.').build());
  const look = (when, on) => SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(when).setRanges([g.getRange(on)]);
  g.setConditionalFormatRules([look('=LEFT($A2,8)="Example:"', 'A2:G').setItalic(true).setFontColor('#8A8178').build(),
    look('=LEFT(F2,8)="Example:"', 'F2:G').setItalic(true).setFontColor('#8A8178').build(),
    look('=ISERROR($D$1)', 'A1:D1').setBackground('#F8D7D3').setFontColor('#A3261B').build()]);
  lock_(g, g.getRange('1:1'), 'Headings and personal links');
}
function example_(name) { return /^\s*example:/i.test(name); } // an example is never a guest

function summary_(m) {
  m.getRange('A1:B6').setValues([
    ['Invitations', '=COUNTA(Guests!A1:A)-1-COUNTIF(Guests!A1:A,"Example:*")'],
    ['Seats offered', '=SUM(Guests!C1:C)-SUMIF(Guests!A1:A,"Example:*",Guests!C1:C)'],
    ['Replies', '=COUNTA(Responses!B2:B)'],
    ['Guests coming', '=SUMIF(Responses!E2:E,"Yes",Responses!F2:F)'],
    ['Can\'t come', '=COUNTIF(Responses!E2:E,"No")'],
    ['Still waiting', '=B1-B3']
  ]);
  m.getRange('A1:A6').setFontWeight('bold');
  m.setColumnWidth(1, 160);
  lock_(m, m, 'Totals');
}

// only this account can change it; the couple sees Google's "protected cell" message
function lock_(sheet, what, name) {
  [SpreadsheetApp.ProtectionType.RANGE, SpreadsheetApp.ProtectionType.SHEET].forEach(t => sheet.getProtections(t).filter(p => p.getDescription() === name).forEach(p => p.remove()));
  const p = what.protect().setDescription(name);
  p.removeEditors(p.getEditors());
}

// Run this once to give the guest lists made before Dec 26, 2026 the same examples, hints and locks. Guests already typed in stay as they are.
function freshenLists() {
  const s = orders_().getSheetByName('Sites');
  for (let r = 2; r <= s.getLastRow(); r++) {
    const v = row_(s, r);
    if (!v['Sheet ID']) continue;
    try {
      const ss = SpreadsheetApp.openById(v['Sheet ID']);
      guestTab_(ss.getSheetByName('Guests'), v['Site link']);
      summary_(ss.getSheetByName('Summary'));
      prepare_(ss, extras_(v).map(k => EXTRAS[k]));
      Logger.log('Done: ' + v['Couple']);
    } catch (err) { Logger.log('Not done: ' + v['Couple'] + ' (' + err.message + ')'); }
  }
}

// the parts of the guest list Sheet that the seat finder and gift notes use; safe to run again
function prepare_(ss, has) {
  if (has.indexOf(EXTRAS.seat) !== -1 && !ss.getSheetByName('Tables')) {
    const g = ss.getSheetByName('Guests');
    g.getRange('F:F').setNumberFormat('@');
    g.setColumnWidth(7, 340);
    const t = ss.insertSheet('Tables');
    t.getRange('A1:D1').setFontWeight('bold').setBackground('#F5F0E8').setWrap(true).setVerticalAlignment('middle');
    t.getRange('A:A').setNumberFormat('@');
    t.getRange('A2:A21').setValues(Array.from({ length: 20 }, (_, i) => [String(i + 1)]));
    // replies counted per table, matched by the guest's hidden ID; in the locked heading row, like the personal links
    t.getRange('D1').setFormula('=ARRAYFORMULA(IF(ROW(A1:A)=1,"Guests coming",IF(A1:A="","",MMULT((A1:A=TRANSPOSE(Guests!F1:F))*1,IFERROR(VLOOKUP(Guests!E1:E,Responses!B2:F,5,FALSE),0)*(Guests!E1:E<>"")))))');
    t.setFrozenRows(1);
    t.setColumnWidth(2, 190); t.setColumnWidth(3, 340);
    lock_(t, t.getRange('1:1'), 'Headings and guests coming');
  }
  if (has.indexOf(EXTRAS.seat) !== -1) {
    const t = ss.getSheetByName('Tables');
    // lists made before Dec 26, 2026 had Row and Place columns for a drawn map; anything typed there is hidden, not deleted
    if (/^Row/.test(t.getRange('D1').getValue())) {
      if (t.getRange('D2:E').getValues().some(x => String(x[0]) + x[1])) t.hideColumns(4, 2); else t.deleteColumns(4, 2);
      t.setColumnWidth(3, 340);
    }
    t.getRange('A1:C1').setValues([['Table', 'Table name (optional)', 'Where it is, like “Left side, near the buffet”']]).setWrap(true)
      .setNotes([['The same number or name you type in the Table column of the Guests tab.', 'If your tables have names, like “Sampaguita”.',
        'A short direction or landmark that guests see under their table number, like “Near the stage”, “Beside the dance floor” or “Back row, by the garden doors”. Leave it blank to show only the table number.']]);
    // the examples show how to fill in the seat columns too
    const g = ss.getSheetByName('Guests');
    g.getRange('F1:G1').setValues([['Table', 'Companions’ names (for the seat finder)']]).setFontWeight('bold').setBackground('#F5F0E8')
      .setNotes([['Fill this in when your seating is final.', 'Fill this in when your seating is final. Type the names of the people coming with this guest, with commas between, so each of them can find their table.']]);
    // They start with "Example:" too, so when someone types over only the name, the seat finder doesn't use our made-up table
    const seats = [['5', 'Maria Dela Cruz, Ana Dela Cruz, Jose Dela Cruz'], ['2', 'Boy Reyes'], ['8', '']];
    g.getRange('A2:G4').getValues().forEach((r, i) => {
      const ours = String(r[5]) === seats[i][0] && r[6] === seats[i][1]; // from before the word "Example:" was added here
      if (example_(r[0]) && (r[5] === '' || ours)) g.getRange(i + 2, 6, 1, 2).setValues([seats[i].map(x => x && 'Example: ' + x)]);
      else if (ours) g.getRange(i + 2, 6, 1, 2).clearContent();
    });
  }
  if (has.indexOf(EXTRAS.gifts) !== -1 && !ss.getSheetByName('Gift notes')) {
    const n = ss.insertSheet('Gift notes');
    n.getRange('A1:C1').setValues([['When', 'From', 'Note']]).setFontWeight('bold').setBackground('#F5F0E8');
    n.setFrozenRows(1); n.setColumnWidth(3, 480);
  }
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

// an add-on that already comes with the package is not charged again
function total_(pack, adds) {
  const inside = includes_(pack, ''), sum = s => (s.match(/₱\d{1,3}(?:,\d{3})*/g) || []).reduce((t, x) => t + Number(x.replace(/[₱,]/g, '')), 0);
  return sum(pack) + adds.split(/,\s+(?=[A-Z])/).filter(x => !includes_('', x).some(n => inside.indexOf(n) !== -1)).reduce((t, x) => t + sum(x), 0);
}

// what is paid before the preview: only the custom theme and the rush order
function upfront_(adds) { return total_('', adds.split(/,\s+(?=[A-Z])/).filter(x => /^(Custom theme|Rush order)/.test(x)).join(', ')); }

// "TBA", "Not sure yet", "Wala pa" → they'll tell us later. "Same", "None" → there's no second venue.
function tba_(s) { return /^(tba|tbd|tbc|(venue )?to follow|to be (announced|confirmed|decided|determined)|(still )?not (yet )?(sure|final|decided|booked)|not yet|no venue|none yet|wala pa|(di|hindi) pa|undecided|pending)\b/.test(norm_(s)); }
function none_(s) { return !tba_(s) && /^(same|pareho|none|wala|n ?a)\b/.test(norm_(s)); }

// "San Agustin Church, 2:00 PM" → "San Agustin Church"
function place_(s) {
  return s.replace(/[\s,;–-]*(?:\b(?:at|by)\s+)?\b\d{1,2}(?::\d{2})?\s*(?:am|pm|nn|noon|a\.m\.?|p\.m\.?)\b.*$/i, '').trim().slice(0, 60);
}

// "Company event" → company; blank (older orders) → wedding
function event_(s) {
  const q = norm_(s);
  if (!q) return 'wedding';
  return Object.keys(EVENTS).filter(k => q.indexOf(norm_(EVENTS[k])) === 0)[0] || 'other';
}
function page_(event) { return event === 'wedding' ? '/couple?k=' : '/host?k='; } // the same private page

function design_(s) {
  const q = norm_(s).replace(/ /g, '');
  if (!q) return '';
  let best = '', most = 0;   // the longest name found wins, so "Neon 21" isn't taken for "Neon Sign"
  Object.keys(DESIGNS).forEach(k => {
    const n = norm_(DESIGNS[k]).replace(/ /g, ''), i = k.replace(/-/g, '');
    const fits = n === q ? 1000 : Math.max(q.indexOf(n) !== -1 ? n.length : 0, q.indexOf(i) !== -1 ? i.length : 0, q.length > 4 && n.indexOf(q) === 0 ? q.length : 0);
    if (fits > most) { most = fits; best = DESIGNS[k]; }
  });
  return best;
}

// The design and the RSVP style an order asks for. Clients may type a style's name in the design question, so what's left
// after the design's own name is checked for one: "Blush Peony" is only a design, "Barn Doors and Boarding pass" is both.
function pick_(asked, chosen) {
  const flat = x => norm_(x).replace(/ /g, ''), all = Object.keys(STYLES).map(k => STYLES[k]), q = flat(asked);
  const isDesign = Object.keys(DESIGNS).some(k => flat(DESIGNS[k]) === q);
  const exact = isDesign ? '' : all.filter(n => flat(n) === q)[0] || '';
  const design = exact ? '' : design_(asked);
  const rest = design ? q.replace(flat(design), '') : q;
  const typed = exact || (design && rest === q ? '' : all.filter(n => rest.indexOf(flat(n).replace(/27$/, '')) !== -1).sort((a, b) => b.length - a.length)[0] || '');
  return { design: design, style: all.filter(n => flat(n) === flat(chosen))[0] || typed };
}

// what the order includes, by the names in EXTRAS
function includes_(pack, adds) {
  const has = PACKS[pack.split(' ')[0]] || [];
  const sold = { simple: /Simple invitation/i, invite: /Full invitation/i, cards: /QR invite/i, gifts: /Gift registry/i, save: /Save-the-date video/i, seat: /Seat finder/i, photos: /photo wall/i, thanks: /Thank-you video/i, ninong: /Ninong and ninang/i };
  return Object.keys(EXTRAS).filter(k => has.indexOf(k) !== -1 || sold[k].test(adds)).map(k => EXTRAS[k]);
}
// Add-ons ordered without a package: no invitation, no RSVP and no guest replies. Adding an invitation to "Includes" makes it a normal order.
function only_(v) { return /^Add-ons only/i.test(String(v['Package'])) && !/invitation/i.test(String(v['Includes'])); }
function extras_(v) {
  const said = String(v['Includes'] || '').toLowerCase();
  return Object.keys(EXTRAS).filter(k => said.indexOf(EXTRAS[k].toLowerCase()) !== -1);
}

// The couple's page and photo wall open only with a secret key. The website gets just their fingerprints.
function newKey_() { const u = Utilities.getUuid().replace(/-/g, ''); return u.slice(0, 12) + u.slice(24); }
// What was printed or emailed with the first key keeps working after "New private link": the photo wall's QR code and the payment page.
function firstKey_(v) { return String(v['First key'] || v['Couple key'] || ''); }
function guestKey_(v) { return print_('guest:' + firstKey_(v)).slice(0, 20); }
// The guest key, hidden so that only the current private link can read it (kit/lib.js), because anyone can ask for config_().
function sealed_(v) {
  const pad = print_('wall:' + v['Couple key']);
  return guestKey_(v).split('').map((c, i) => (parseInt(c, 16) ^ parseInt(pad[i], 16)).toString(16)).join('');
}
function newLink_(s, r) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  let v;
  try {
    SpreadsheetApp.flush();
    v = row_(s, r);
    if (v['New private link'] !== true) return; // a second tap on the same tick
    const put = (name, x) => { v[name] = x; s.getRange(r, col_(name)).setValue(x); };
    put('New private link', false);
    if (!v['Couple key'] || !v['Site link']) return;
    put('First key', firstKey_(v));
    put('Couple key', newKey_());
    put('Couple page', v['Site link'] + page_(event_(v['Event type'])) + v['Couple key']);
    // a blank log means the order is from before the emails, and must stay blank
    if (v['Emails sent']) put('Emails sent', v['Emails sent'] + '\nPrivate link replaced ' + Utilities.formatDate(new Date(), TZ, 'MMM d, h:mm a'));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  mailNewLink_(s.getParent(), v); // Emails.gs
}
function print_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

// The page a client pays from. Its own key, so they can send the link to whoever pays without sharing their private page.
function payKey_(v) { const k = firstKey_(v); return k.length >= 16 ? print_('pay:' + k).slice(0, 20) : ''; }
function payLink_(v) { const k = payKey_(v); return k && v['Site link'] ? v['Site link'] + '/pay?k=' + k : ''; }
// only for the right key, and only while something is due
function due_(p) {
  const v = payer_(p);
  if (!v) return { status: 'closed' };
  const x = owed_(v), ss = orders_();
  if (v['Paid in full'] === true) return { status: 'paid' };
  if (!x) return { status: 'nothing' };
  const got = v.sample ? null : payment_(ss, v, x), sent = got && got['Proof sent'];
  if (got && got['Confirmed paid']) return { status: 'paid' };
  const pay = pay_(ss);
  if (!pay.qr && !v.sample) noQr_(v);
  if (!pay.qr) return { status: 'ask' };
  return { status: 'due', couple: v['Couple'], order: v['Order number'], label: x.label, amount: peso_(x.amount), qr: pay.qr, only: only_(v), first: x.first, sent: sent ? String(sent).split('\n').pop() : '' };
}
// the order, if the key is right. "sample" is the made-up order in sendSamples(): its key is random, so only you have a link that shows the real QR
function payer_(p) {
  const v = p.site === 'sample' ? sample_() : site_(p.site);
  return v && payKey_(v) && p.k === payKey_(v) ? v : null;
}
// what an order has to pay next: the extras paid before the preview, or the rest after it
function owed_(v) {
  if (v['Paid in full'] === true) return null;
  const open = v['Preview open'] === true, extra = upfront_of_(v), amount = open ? left_(v) : extra; // Emails.gs
  return amount > 0 ? { first: !open, name: open ? REST : EXTRA, amount: amount, label: !open ? 'To pay now' : extra ? 'Left to pay' : 'Total to pay' } : null;
}

// ---------- order numbers and the Payments tab ----------
const PAID = ['Order number', 'Couple', 'Payment for', 'Amount due', 'Reference number', 'Proof sent', 'Screenshot', 'Check this', 'Amount received', 'Confirmed paid', 'Link name'];
const EXTRA = 'Extras paid first', REST = 'Full payment', TRIES = 5;

// The next number. The last one given is remembered apart from the Sheet, so deleting or sorting rows never brings one back.
function orderNo_(s) {
  const store = PropertiesService.getScriptProperties(), n = s.getLastRow() - 1;
  const used = n > 0 ? s.getRange(2, col_('Order number'), n, 1).getValues().map(x => Number(String(x[0]).replace(/\D/g, '')) || 0) : [];
  const next = Math.max.apply(null, [1000, Number(store.getProperty('lastOrder')) || 0].concat(used)) + 1;
  store.setProperty('lastOrder', String(next));
  return 'GC-' + next;
}

function payments_(ss) {
  let p = ss.getSheetByName('Payments');
  if (p) return p;
  p = ss.insertSheet('Payments', 1);
  p.getRange(1, 1, 1, PAID.length).setValues([PAID]).setFontWeight('bold').setBackground('#F5F0E8');
  p.getRange(1, 1, 1, PAID.length).setNotes([['', '', 'Extras paid first: a custom theme or a rush order. Full payment: the one after the preview.', '', 'What the client typed. The newest is last.', 'When the client tapped “I’ve paid”.', 'Opens the email with their screenshot.',
    'Filled in when something looks off, like a reference number used before.', 'Type what arrived in GCash. If it’s blank when you tick “Paid in full”, the amount due goes here.', 'Fills in by itself.', '']]);
  p.setFrozenRows(1);
  p.getRange('E:F').setNumberFormat('@');
  ['D2:D', 'I2:I'].forEach(a => p.getRange(a).setNumberFormat('"₱"#,##0'));
  p.getRange('J2:J').setNumberFormat('mmm d, yyyy h:mm am/pm');
  [130, 190, 140, 100, 170, 170, 150, 260, 130, 170, 160].forEach((w, i) => p.setColumnWidth(i + 1, w));
  p.getRange('A2:K').setVerticalAlignment('top').setWrap(true);
  return p;
}
// one payment's row as { heading: value, row }, or null
function payment_(ss, v, x) {
  const p = payments_(ss);
  if (p.getLastRow() < 2) return null;
  const all = p.getRange(2, 1, p.getLastRow() - 1, PAID.length).getValues(), i = all.map(r => r[0] + '|' + r[2]).indexOf(v['Order number'] + '|' + x.name);
  if (i === -1) return null;
  const o = { row: i + 2 };
  PAID.forEach((c, k) => { o[c] = all[i][k]; });
  return o;
}
// writes the given columns of a payment's row, and starts the row if it's new
function keep_(ss, v, x, set) {
  const p = payments_(ss), old = payment_(ss, v, x), r = old ? old.row : p.getLastRow() + 1;
  const all = Object.assign(old ? {} : { 'Order number': v['Order number'], 'Couple': safe_(String(v['Couple'])), 'Payment for': x.name, 'Amount due': x.amount, 'Link name': v['Link name'] }, set);
  Object.keys(all).forEach(k => p.getRange(r, PAID.indexOf(k) + 1).setValue(all[k]));
}

// The client tapped "I've paid". This only tells you and keeps a record: the site goes live when you tick "Paid in full".
// The screenshot goes to the business inbox and nowhere else, so nobody without that Gmail can open it.
function proof_(d) {
  const v = payer_(d), x = v && owed_(v), ss = orders_();
  if (!v) return { ok: false, error: 'closed' };
  if (!x) return { ok: false, error: v['Paid in full'] === true ? 'paid' : 'closed' };
  const ref = String(d.ref || '').replace(/[^A-Za-z0-9 \-]/g, '').trim().slice(0, 40), bare = s => String(s).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const pic = typeof d.picture === 'string' && d.picture.length < 3e6 && /^data:image\/jpeg;base64,\/9j\/[\w+\/=]+$/.test(d.picture) ? d.picture.split(',')[1] : '';
  if (!pic && bare(ref).length < 4) return { ok: false, error: 'empty' };
  const old = v.sample ? null : payment_(ss, v, x);
  if (old && old['Confirmed paid']) return { ok: false, error: 'paid' };
  const times = old && old['Proof sent'] ? String(old['Proof sent']).split('\n') : [], refs = old && old['Reference number'] ? String(old['Reference number']).split('\n') : [];
  if (times.length >= TRIES) return { ok: false, error: 'many' };
  if (MailApp.getRemainingDailyQuota() < 5) return { ok: false, error: 'later' };
  // the same reference number on another payment means one transfer is being shown twice
  const p = payments_(ss), n = p.getLastRow() - 1;
  const twice = bare(ref).length < 4 || n < 1 ? [] : p.getRange(2, 1, n, PAID.length).getValues().filter((r, i) => !(old && i + 2 === old.row) && String(r[4]).split('\n').some(q => bare(q) === bare(ref)));
  const check = twice.length ? 'Reference number ' + ref + ' was already used for ' + twice.map(r => r[0] + ' (' + r[2] + ')').join(' and ') : '';
  const no = v['Order number'], now = Utilities.formatDate(new Date(), TZ, 'MMM d, yyyy, h:mm a');
  post_(STUDIO, (v.sample ? '[Sample] ' : '') + (check ? 'Check this payment: ' : 'Payment to check: ') + no + ', ' + v['Couple'] + ', ' + peso_(x.amount), [
    v['Couple'] + ' says they’ve paid ' + peso_(x.amount) + '. ' + (pic ? 'Their screenshot is attached.' : 'They typed the reference number and sent no screenshot.'), check && 'Look closely: ' + check + '.',
    'Check that the money is in your GCash app, because a screenshot can be edited. Then ' + (x.first ? 'type the amount in “Amount received” in the Payments tab, and we’ll email the client that you got it.' : 'tick “Paid in full” in the Sites tab. Their invitation goes live and we’ll email them.'),
    { url: ss.getUrl() + '#gid=' + (x.first ? p : ss.getSheetByName('Sites')).getSheetId(), text: 'Open the Orders Sheet', main: true },
    { title: 'This payment', rows: [['Order number', no], ['Client', String(v['Client'])], ['Payment for', x.name], ['Amount due', peso_(x.amount)], ['Reference number', ref || 'Not given'], ['Sent', now]] }].filter(Boolean),
    '', null, pic ? [Utilities.newBlob(Utilities.base64Decode(pic), 'image/jpeg', no + '-payment.jpg')] : null);
  if (v.sample) return { ok: true };
  const set = { 'Reference number': refs.concat(ref || []).join('\n'), 'Proof sent': times.concat(now).join('\n') };
  if (check) set['Check this'] = check;
  if (pic) set['Screenshot'] = '=HYPERLINK("https://mail.google.com/mail/u/?authuser=' + STUDIO + '#search/' + encodeURIComponent('"' + no + '" has:attachment') + '","Open the email")';
  keep_(ss, v, x, set);
  // the preview mustn't close while you're checking
  const s = ss.getSheetByName('Sites'), r = s.getRange(2, 1, s.getLastRow() - 1, 1).getValues().map(q => String(q[0])).indexOf(v['Link name']) + 2;
  if (!times.length && v['Preview open'] === true && v['Preview closes'] instanceof Date && v['Preview closes'] < day_(PREVIEW_DAYS)) s.getRange(r, col_('Preview closes')).setValue(day_(PREVIEW_DAYS));
  SpreadsheetApp.flush();
  return { ok: true };
}

// You ticked "Preview open" (after the extras were paid) or "Paid in full": writes down when. Unticking takes it back.
function settle_(ss, v, hit) {
  if (!v['Order number']) return;
  const now = (x, on) => {
    if (!(x.amount > 0)) return;
    const got = payment_(ss, v, x);
    if (on && !(got && got['Confirmed paid'])) keep_(ss, v, x, Object.assign({ 'Confirmed paid': new Date() }, got && got['Amount received'] !== '' ? {} : { 'Amount received': x.amount }));
    if (!on && got && got['Confirmed paid']) keep_(ss, v, x, { 'Confirmed paid': '' });
  };
  if (hit('Preview open') && v['Preview open'] === true) now({ name: EXTRA, amount: upfront_of_(v) }, true);
  if (hit('Paid in full')) now({ name: REST, amount: left_(v) }, v['Paid in full'] === true);
}

// You typed in "Amount received": says so if it's short. For extras paid first, it also confirms the payment and tells the client.
function received_(e) {
  const p = e.range.getSheet(), c = PAID.indexOf('Amount received') + 1, ss = p.getParent();
  if (e.range.getColumn() > c || e.range.getLastColumn() < c) return;
  for (let r = Math.max(e.range.getRow(), 2); r <= Math.min(e.range.getLastRow(), p.getLastRow()); r++) {
    const o = {};
    p.getRange(r, 1, 1, PAID.length).getValues()[0].forEach((x, i) => { o[PAID[i]] = x; });
    const got = Number(o['Amount received']) || 0, short = Number(o['Amount due']) - got, note = p.getRange(r, PAID.indexOf('Check this') + 1);
    const others = String(o['Check this']).split('\n').filter(x => x && !/^Short by /.test(x));
    note.setValue(others.concat(got && short > 0 ? 'Short by ' + peso_(short) : []).join('\n'));
    if (o['Payment for'] !== EXTRA || o['Confirmed paid'] || !got || short > 0) continue;
    p.getRange(r, PAID.indexOf('Confirmed paid') + 1).setValue(new Date());
    const v = site_(String(o['Link name']));
    if (v && emailsOn_(ss) && v['Preview open'] !== true && v['Their Gmail']) thanks_(v, got); // Emails.gs
  }
}

// what still needs a person
function toMake_(pack, adds, asked, got, event, named, look, meals, trivia) {
  const list = [], ready = /QR invite|Gift registry|Save-the-date video|Seat finder|photo wall|Thank-you video|Ninong and ninang/i;
  const own = look.style && look.style !== STYLES.chat;   // an RSVP style can open the site by itself, with no design
  if (upfront_(adds)) list.push('Get the payment for the extras below first. Tick "Preview open" once it’s in and the preview is ready to show');
  if (got.stuck) list.push('Ask which package they want. The QR invite, a custom theme or a rush order can’t go on its own. Then change "Package", "Includes" and "Total"');
  if (!got.place && !got.only) list.push('Ask for the main venue and time when they have it, then type both in "Ceremony". "Place" fills in by itself');
  if (!got.second && !got.only) list.push('Ask for the second venue and time when they have it, then type both in "Reception". Delete this line if it’s all in one place');
  if (!got.by && !got.only) list.push('Ask for the RSVP deadline when they have it, then type it in "RSVP deadline"');
  if (!look.design && !own) list.push('Choose a design or an RSVP style before you tick anything' + (asked ? ' (asked for: ' + asked + ')' : ''));
  // the site can open in the RSVP style alone, so say when the design they typed wasn't recognised
  if (!look.design && own && asked && !pick_(asked, '').style) list.push('Ask which design they mean by "' + asked + '", then choose it in "Design"');
  if (look.style === STYLES.menu && !meals) list.push('Ask for the meal choices, then type them in "Meal choices", like Beef, Chicken, Vegetarian');
  if (look.style === STYLES.quiz && !trivia) list.push('Ask for a trivia question, then type it in "Trivia question", like Where did we meet? | At a birthday | At school | Online (right answer first)');
  if ((event === 'company' || event === 'other') && !named) list.push('Ask what the event is called, then type it in "Event name"');
  if (got.motif) list.push('Check the motif colours');
  adds.split(/,\s+(?=[A-Z])/).forEach(x => {
    const n = x.replace(/,?\s*₱.*$/, '').trim();
    if (n && !ready.test(n)) list.push(n);
  });
  return list.join('\n');
}

// what they picked for "Music for your invitation": a name from MUSIC, or '' for no music
function music_(said) {
  const k = Object.keys(MUSIC).filter(x => norm_(MUSIC[x]) === norm_(said))[0];
  return k ? MUSIC[k] : '';
}
// the "Music" column → the name of the file the site plays.
function tune_(said) {
  return Object.keys(MUSIC).filter(x => norm_(MUSIC[x]) === norm_(String(said || '')))[0] || '';
}

function norm_(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function row_(s, r) {
  const x = s.getRange(r, 1, 1, Math.min(COL.length, s.getMaxColumns())).getValues()[0], v = {};
  COL.forEach((c, i) => { v[c] = x[i] === undefined ? '' : x[i]; });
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
  if (p.action === 'seat') return json_(seat_(p));
  if (p.action === 'pay') return json_(due_(p));
  if (p.action === 'mail') return json_(mailNow_(p.site)); // Emails.gs
  if (p.action !== 'search') return json_({ ok: true, service: 'guestlist' });
  const v = site_(p.site);
  if (!live_(v)) return json_({ found: false });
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

// one guest's table and where it is; never who else sits there
function seat_(p) {
  const v = site_(p.site);
  if (!live_(v) || extras_(v).indexOf('seat') === -1) return { found: false };
  const ss = SpreadsheetApp.openById(v['Sheet ID']), s = ss.getSheetByName('Guests'), t = ss.getSheetByName('Tables');
  if (!t || s.getLastRow() < 2) return { found: false };
  const titles = /^(tita|tito|ninong|ninang|lola|lolo|ate|kuya|mr|mrs|ms|dr|dra|atty|engr|sir|maam|mam)$/;
  const all = norm_(p.name).split(' ').filter(Boolean), bare = all.filter(w => !titles.test(w));
  const people = [];
  s.getRange(2, 1, s.getLastRow() - 1, 7).getValues().forEach((r, i) => {
    if (guest_(r)) [r[0]].concat((example_(r[6]) ? '' : String(r[6])).split(/[,\n;]/)).map(n => String(n).trim()).filter(Boolean).forEach(n => people.push({ name: n, r: r, i: i }));
  });
  const look = words => {
    if (!words.length) return [];
    const hits = people.filter(g => { const n = norm_(g.name).split(' '); return words.every(w => n.indexOf(w) !== -1); });
    const exact = hits.filter(g => norm_(g.name) === words.join(' '));
    return exact.length ? exact : hits;
  };
  let hits = look(all);
  if (!hits.length) hits = look(bare);
  if (!hits.length) return { found: false };
  if (hits.some(h => h.i !== hits[0].i)) return { found: false, ambiguous: true }; // two different invitations
  const g = hits[0], table = example_(g.r[5]) ? '' : String(g.r[5]).trim();
  const tables = t.getLastRow() < 2 ? [] : t.getRange(2, 1, t.getLastRow() - 1, 3).getValues().map(x => ({ table: String(x[0]).trim(), name: String(x[1]).trim(), where: String(x[2]).trim() })).filter(x => x.table);
  const mine = tables.filter(x => x.table.toLowerCase() === table.toLowerCase())[0] || {};
  return { found: true, name: g.name, group: String(g.r[1] || '').trim(), table: mine.table || table, tableName: mine.name || '', directions: mine.where || '' };
}

// a note left on the gift registry page
function note_(d) {
  const v = site_(d.site);
  if (!live_(v) || extras_(v).indexOf('gifts') === -1) return { ok: false, error: 'not open' };
  const n = SpreadsheetApp.openById(v['Sheet ID']).getSheetByName('Gift notes'), message = String(d.message || '').trim().slice(0, 500);
  if (!n || !message || n.getLastRow() > 1000) return { ok: false, error: 'note' };
  n.getRange(n.getLastRow() + 1, 1, 1, 3).setValues([[new Date(), safe_(String(d.name || '').trim().slice(0, 60)), safe_(message)]]);
  SpreadsheetApp.flush();
  return { ok: true };
}

// only what guests will see on the page
function config_(slug) {
  const v = site_(slug);
  if (!v || (v['Preview open'] !== true && v['Paid in full'] !== true)) return { status: 'closed' };
  if (closed_(v)) return { status: 'closed', expired: true };
  if (ended_(v)) return { status: 'closed', ended: true };
  const day = d => d instanceof Date ? Utilities.formatDate(d, TZ, 'yyyy-MM-dd') : '';
  const design = Object.keys(DESIGNS).filter(k => DESIGNS[k] === v['Design'])[0] || '';
  const style = Object.keys(STYLES).filter(k => STYLES[k] === v['RSVP style'])[0] || 'chat';
  const c = {
    design: design, rsvp: style === 'chat' ? '' : style, meals: String(v['Meal choices'] || '').slice(0, 300), trivia: String(v['Trivia question'] || '').slice(0, 600), event: event_(v['Event type']), eventName: String(v['Event name'] || ''), couple: String(v['Couple']), date: day(v['Event date']), ordered: v['Ordered'] instanceof Date ? Utilities.formatDate(v['Ordered'], TZ, 'yyyy-MM-dd HH:mm') : '', rsvpBy: day(v['RSVP deadline']), place: String(v['Place']).trim(),
    details: [['Ceremony', v['Ceremony']], ['Reception', v['Reception']], ['Dress code', v['Dress code']]].filter(x => x[1]).map(x => x[0] + ': ' + x[1]),
    songChoices: String(v['Songs']).split(/[,\n]/).map(x => x.trim().slice(0, 30)).filter(Boolean).slice(0, 4),
    only: only_(v), photo: (/[-\w]{25,}/.exec(String(v['Photo (Google Drive link)'])) || [''])[0], music: tune_(v['Music']), motif: String(v['Motif colours'] || '').slice(0, 80), has: extras_(v)
  };
  const key = String(v['Couple key'] || '');
  if (key.length >= 16) { c.coupleKey = print_(key); c.guestKey = print_(guestKey_(v)); if (v['First key']) c.wall = sealed_(v); }
  const missing = ['design', 'couple', 'date'].filter(k => !c[k] && !(k === 'design' && c.rsvp));
  return missing.length ? { status: 'incomplete', missing: missing } : { status: v['Paid in full'] === true ? 'live' : 'preview', config: c };
}

function guest_(r) { return !!String(r[0]).trim() && !example_(r[0]); }
function guests_(ss) {
  const s = ss.getSheetByName('Guests');
  if (s.getLastRow() < 2) return [];
  const read = () => s.getRange(2, 1, s.getLastRow() - 1, 5).getValues();
  let rows = read();
  if (rows.some(r => guest_(r) && !r[4])) {
    const lock = LockService.getScriptLock(), held = lock.hasLock();
    if (!held) lock.waitLock(20000);
    try { rows = read(); giveIds_(s, rows); SpreadsheetApp.flush(); } finally { if (!held) lock.releaseLock(); }
  }
  return rows.filter(guest_).map(r => ({
    id: String(r[4]), name: String(r[0]).trim(), party: String(r[1] || r[0]).trim(), seats: Math.max(1, Number(r[2]) || 1)
  }));
}

// new names get a hidden ID, so a reply stays with its guest even if the name is corrected later
function giveIds_(s, rows) {
  rows.forEach((r, i) => {
    if (guest_(r) && !r[4]) { r[4] = Utilities.getUuid().slice(0, 8); s.getRange(i + 2, 5).setValue(r[4]); }
  });
}

function responseRow_(sheet, id) {
  const ids = sheet.getRange(1, 2, Math.max(sheet.getLastRow(), 1), 1).getValues();
  for (let i = ids.length - 1; i >= 1; i--) if (String(ids[i][0]) === id) return i + 1;
  return -1;
}

// ---------- save or update a reply ----------
function doPost(e) {
  try { const d = JSON.parse(e.postData.contents); if (d.kind === 'find') return json_(find_(d)); } catch (err) { return json_({ ok: false, error: 'busy' }); } // before the lock: it waits, and guests' replies mustn't
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.kind === 'guests') return json_(guestList_(d)); // Guests.gs; it locks only while it writes
    lock.waitLock(20000);
    if (d.kind === 'note') return json_(note_(d));
    if (d.kind === 'paid') return json_(proof_(d));
    const v = site_(d.site);
    if (!live_(v)) return json_({ ok: false, error: 'not open' });
    const ss = SpreadsheetApp.openById(v['Sheet ID']);
    const g = guests_(ss).filter(x => x.id === String(d.id))[0];
    if (!g) return json_({ ok: false, error: 'unknown guest' });
    const yes = d.attending === 'Yes';
    const text = (s, n) => safe_(String(s || '').slice(0, n));
    const mobile = String(d.mobile || '').replace(/[^\d+]/g, '').slice(0, 16);
    const email = String(d.email || '').trim().slice(0, 120);
    const row = [new Date(), g.id, safe_(g.name), safe_(g.party), yes ? 'Yes' : 'No', yes ? Math.min(Math.max(1, Math.floor(Number(d.count)) || 1), g.seats) : 0,
      text(d.song, 60), text(d.message, 500), yes && mobile ? "'" + mobile : '', // leading ' keeps the 0 in 09XX
      yes && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? safe_(email) : '', yes ? text(d.meals, 300) : ''];
    const sheet = ss.getSheetByName('Responses'), r = responseRow_(sheet, g.id);
    if (sheet.getLastColumn() < RESPONSE_HEADERS.length) {   // a guest list Sheet from before the meal question
      const more = RESPONSE_HEADERS.length - sheet.getMaxColumns();
      if (more > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), more);
      sheet.getRange(1, 1, 1, RESPONSE_HEADERS.length).setValues([RESPONSE_HEADERS]).setFontWeight('bold').setBackground('#F5F0E8');
    }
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
    'Names as they should appear': 'Test Miguel & Andrea', 'Your name': 'Test order', 'Package': 'Starter ₱699', 'Add-ons (optional)': 'Rush order ₱499 (paid upfront)',
    'Which design do you like?': 'Rustic Garden', 'Event date': day(150), 'RSVP deadline': day(110), 'Ceremony venue and time': 'Sample Church, Tagaytay, 2:00 PM',
    'Reception venue and time': 'Sample Garden, 5:00 PM', 'Dress code': 'Garden formal', 'Song choices for the RSVP chat': 'OPM classics, Disco', 'Music for your invitation': 'Romantic piano'
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (see "Preview open" in the Sites tab)');
}

// The same, for a company event.
function testCompany() {
  const day = n => new Date(Date.now() + n * 864e5);
  const slug = addOrder_({
    'What are we celebrating?': 'Company event', 'What is the event called?': 'Year-End Party 2027', 'Names as they should appear': 'Test Nova Foods', 'Your name': 'Test order', 'Package': 'Premium ₱2,499',
    'Motif or colours': 'Navy and gold', 'Which design do you like?': 'Moody Romance', 'Event date': day(150), 'RSVP deadline': day(110), 'Main venue and time': 'Sample Hall, Makati, 6:00 PM', 'Second venue and time': 'same'
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (see "Preview open" in the Sites tab)');
}

// The same, for an RSVP style with no save-the-date design.
function testStyle() {
  const day = n => new Date(Date.now() + n * 864e5);
  const slug = addOrder_({
    'Names as they should appear': 'Test Paolo & Grace', 'Your name': 'Test order', 'Package': 'Starter ₱699', 'Which design do you like?': 'Dinner menu', 'Meal choices': 'Beef, Chicken, Vegetarian',
    'Event date': day(150), 'RSVP deadline': day(110), 'Main venue and time': 'Sample Church, Tagaytay, 2:00 PM', 'Second venue and time': 'Sample Garden, 5:00 PM'
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (see "Preview open" in the Sites tab)');
}

// The same, for the Premium extras.
function testPremium() {
  const day = n => new Date(Date.now() + n * 864e5);
  const slug = addOrder_({
    'Names as they should appear': 'Test Carlo & Jessa', 'Your name': 'Test order', 'Package': 'Premium ₱2,499', 'Motif or colours': 'Dusty blue and gold', 'Which design do you like?': 'Moody Romance',
    'Event date': day(150), 'RSVP deadline': day(110), 'Ceremony venue and time': 'Sample Church, Tagaytay, 2:00 PM', 'Reception venue and time': 'Sample Garden, 5:00 PM'
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (see "Preview open" in the Sites tab)');
}

// The same, for a couple who has no venue or RSVP deadline yet.
function testLater() {
  const slug = addOrder_({
    'Names as they should appear': 'Test Marco & Bianca', 'Your name': 'Test order', 'Package': 'Premium ₱2,499', 'Which design do you like?': 'Rustic Garden',
    'Event date': new Date(Date.now() + 300 * 864e5), 'Main venue and time': 'Not sure yet', 'Second venue and time': '', 'RSVP deadline': ''
  });
  Logger.log('Made ' + SITE_ROOT + slug + ' (see "Still to make" in the Sites tab)');
}
