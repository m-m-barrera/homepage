/**
 * Emails the client by itself. Sits beside Engine.gs in the "Guestlist order form" script.
 *
 * New order form answer → "preview" (preview link, guest list, private page, the total and how to pay), or
 *                         "order" if the preview has to wait: a custom theme or rush order is paid first, or a detail is missing
 * "Preview open"        → "preview", for the orders that waited
 * "Paid in full"        → "live" (the link to share)
 * Every morning         → "reminder", once, to clients whose unpaid preview closes the next day
 *
 * "New private link"    → the client's new private link, and why the old one stopped working
 * "Find my page" on the website → the client's private link again. This one goes out even while Automatic emails is Off,
 *                         because the client is waiting for it.
 *
 * Two weeks before a live page's time is up → a notice to the client, and to you with what to tick (closings_)
 *
 * It only sends while Settings says Automatic emails: On, and only for orders that came in while it was on.
 * You're emailed about a new order only when it needs you: something to pay first, to fill in or to make by hand.
 * Each email goes out once, even if you untick and tick again. If something is missing, "Emails sent" says
 * what, you get an email about it, and it tries again the next time you change that row.
 *
 * First time: run setUpEmails(), then sendSamples() to see them in the business inbox.
 */
const STUDIO = 'theguestlistco.studio@gmail.com'; // replies and your own alerts go here
const SWITCH = 'Automatic emails';
const STAGES = { order: 'Order received', preview: 'Preview', live: 'Live link' };

function setUpEmails() {
  const ss = orders_(), set = (sites_(ss), ss.getSheetByName('Settings'));
  const names = set.getRange(1, 1, Math.max(set.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
  if (names.indexOf(SWITCH) !== -1) return;
  const r = Math.max(set.getLastRow(), 2) + 1;
  set.getRange(r, 1, 1, 2).setValues([[SWITCH, 'Off']]);
  set.getRange(r, 1).setFontWeight('bold');
  set.getRange(r, 2).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['On', 'Off'], true).setAllowInvalid(false).build());
}

// The emails for a made-up order with a custom theme, plus the preview email of a plain order, sent only to the business inbox.
function sendSamples() {
  const pay = pay_(orders_());
  const v = sample_();
  const themed = Object.assign({}, v, { 'Total': 2098, 'Upfront extras': 799, 'Still to make': 'Custom theme' });
  [['preview', v], ['order', themed], ['preview', themed], ['reminder', themed], ['live', themed]].forEach(x => { const m = words_(x[0], x[1], pay); post_(STUDIO, '[Sample] ' + m.subject, m.lines, x[0], pay); });
}
// Its payment page works like a real one, with your real QR. The key is random and kept here, so nobody else can open it.
function sample_() {
  const store = PropertiesService.getScriptProperties();
  let key = store.getProperty('sampleKey');
  if (!key) store.setProperty('sampleKey', key = newKey_());
  return { sample: true, 'Order number': 'GC-SAMPLE', 'Preview open': true, 'Link name': 'sample', 'Couple': 'Miguel & Andrea', 'Client': 'Andrea Cruz · Andrea Cruz · 0917 000 0000', 'Package': 'Classic ₱1,299', 'Includes': 'Full invitation, QR cards, Gift registry, Save-the-date video', 'Event date': new Date(2027, 5, 12), 'Couple key': key, 'Total': 1299, 'Their Gmail': 'andrea.sample@gmail.com', 'Design': 'Rustic Garden', 'Event type': 'Wedding',
    'Site link': SITE_ROOT + 'sample', 'Guest list Sheet': 'https://docs.google.com/spreadsheets/', 'Couple page': SITE_ROOT + 'sample/couple', 'Still to make': '', 'Upfront extras': 0, 'Preview opened': day_(0), 'Preview closes': closes_({}) };
}

// ---------- when to send ----------
function emailsOn_(ss) {
  const set = ss.getSheetByName('Settings');
  return !!set && set.getDataRange().getValues().some(r => r[0] === SWITCH && r[1] === 'On');
}
// The payment QR, or '' if it's missing or the picture is damaged. Clients never get your number or name, only this.
function pay_(ss) {
  const qr = ss.getSheetByName('Settings').getDataRange().getDisplayValues().filter(r => r[0] === PAY_QR).map(r => r[1].trim())[0] || '';
  return { qr: whole_(qr) ? qr : '' };
}
function whole_(qr) {
  if (!/^data:image\/png;base64,iVBOR[\w+\/=]+$/.test(qr)) return false;
  try { return Utilities.base64Decode(qr.split(',')[1]).slice(-8).map(b => b & 255).join() === '73,69,78,68,174,66,96,130'; } catch (err) { return false; } // how every full PNG ends
}
// Tells you that a client has something to pay and there's no QR to show them. At most once an hour for each order.
function noQr_(v) {
  const seen = CacheService.getScriptCache(), k = 'noqr:' + v['Link name'];
  if (seen.get(k)) return;
  seen.put(k, '1', 3600);
  post_(STUDIO, 'Your payment QR is missing: ' + String(v['Couple']), [String(v['Couple']) + ' has a payment to send, but there’s no working payment QR in your Orders Sheet. We asked them to message you for the payment details.',
    'Add it again in the Orders Sheet: Guestlist > Payment QR.', { url: orders_().getUrl(), text: 'Open your Orders Sheet' }]);
}

// Google delivers mail from triggers 10 minutes late or more, but mail from the web app at once. So the triggers ask the
// web app to send. The address is open to anyone, which is fine: it only sends what a row is due, once.
const WEB_APP = 'https://script.google.com/macros/s/AKfycbxWqnQlAcEmHB3J6QtK-zzN-WFXTKFOeUxOPV3_5VCWQbFDCdcMcr0kN9l3zHOD0OzP/exec';
const QUEUED = 'Waiting: sending';

function mailSoon_(s, r, fresh) {
  if (!emailsOn_(s.getParent())) return;
  const cell = s.getRange(r, col_('Emails sent')), site = String(s.getRange(r, 1).getValue());
  if (!site || (!fresh && !cell.getValue())) return;
  if (fresh) cell.setValue(QUEUED);
  SpreadsheetApp.flush();
  try {
    const res = UrlFetchApp.fetch(WEB_APP + '?action=mail&site=' + encodeURIComponent(site), { muteHttpExceptions: true });
    if (JSON.parse(res.getContentText()).ok) return;
  } catch (err) { console.warn(err.message); }
  mail_(s, r, fresh); // late is better than never; it won't send twice
}

function mailNow_(site) {
  const s = sites_(orders_()), n = s.getLastRow() - 1;
  const at = site && n > 0 ? s.getRange(2, 1, n, 1).getValues().map(x => String(x[0])).indexOf(String(site)) : -1;
  if (at === -1) return { ok: false };
  mail_(s, at + 2);
  return { ok: true };
}

// Sends the email this row is due, if any. A row takes part only if "Emails sent" isn't blank: "fresh" is for a new order.
function mail_(s, r, fresh) {
  const ss = s.getParent();
  if (!emailsOn_(ss)) return;
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    SpreadsheetApp.flush();
    const v = row_(s, r), cell = s.getRange(r, col_('Emails sent')), log = String(v['Emails sent'] || '');
    if (!v['Link name'] || (!log && !fresh)) return;
    const stage = v['Paid in full'] === true ? 'live' : v['Preview open'] === true ? 'preview' : 'order';
    if (stage === 'preview' && closed_(v)) return;
    const sent = log.split('\n').filter(x => x && !/^Waiting: /.test(x));
    // once a later email has gone out, unticking a box never sends an earlier one
    const order = Object.keys(STAGES), done = order.filter(k => sent.some(x => x.indexOf(STAGES[k] + ' sent') === 0));
    if (done.some(k => order.indexOf(k) >= order.indexOf(stage))) return;
    const pay = pay_(ss);
    let why = missing_(stage, v);
    if (!why) {
      const m = words_(stage, v, pay);
      try {
        post_(v['Their Gmail'], m.subject, m.lines, m.plain ? '' : stage, pay);   // the live banner says "Your invitation is live"
        if (!pay.qr && (stage === 'preview' ? left_(v) : stage === 'order' && upfront_of_(v))) noQr_(v);
        sent.push(STAGES[stage] + ' sent ' + Utilities.formatDate(new Date(), TZ, 'MMM d, h:mm a'));
      } catch (err) { why = 'the email didn’t go out (' + err.message + ')'; }
    }
    if (why) sent.push('Waiting: ' + why);
    const now = sent.join('\n');
    cell.setValue(now);
    SpreadsheetApp.flush();
    // an order that needs nothing from you sends you no email: it's in the Sites tab, and the client's email comes first in Google's daily limit
    if (!log || log === QUEUED) { if (why || stage !== 'preview' || hand_(v).length) tell_('New order: ' + v['Couple'], v, why || (stage === 'preview' ? 'The preview was emailed. If they like it, they’ll send ' + peso_(left_(v)) + '. Check GCash that it’s in, then tick "Paid in full"'
      : upfront_of_(v) ? 'We asked for ' + peso_(upfront_of_(v)) + ' upfront. Check GCash, then tick "Preview open" when the preview is ready to show' : 'The preview can’t open yet, so we emailed the client about what’s missing. Fill it in, then tick "Preview open"'), ss); }
    else if (why && now !== log) tell_('Needs you: ' + v['Couple'], v, why, ss);
  } finally {
    lock.releaseLock();
  }
}

// Run once to switch the morning reminders on; turnOn() does it too.
function remindDaily() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'remind').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('remind').timeBased().everyDays(1).atHour(9).inTimezone(TZ).create();
}

// Reminds each client once, the day before their unpaid preview closes (or on the last day, if the morning before was missed).
function remind() {
  const ss = orders_();
  try { catchUp_(sites_(ss)); } catch (err) { console.warn(err.message); } // must never stop the reminders
  if (!emailsOn_(ss)) return;
  try { closings_(ss); } catch (err) { console.warn(err.message); }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const s = sites_(ss), day = d => Utilities.formatDate(d, TZ, 'yyyy-MM-dd'), soon = [day(new Date()), day(new Date(Date.now() + 864e5))], pay = pay_(ss);
    for (let r = 2; r <= s.getLastRow(); r++) {
      const v = row_(s, r), log = String(v['Emails sent'] || '');
      if (v['Preview open'] !== true || v['Paid in full'] === true || !(v['Preview closes'] instanceof Date) || soon.indexOf(day(v['Preview closes'])) === -1) continue;
      if (!/^Preview sent/m.test(log) || /^Reminder sent/m.test(log) || !left_(v) || missing_('preview', v)) continue;
      const x = owed_(v), got = x && payment_(ss, v, x);
      if (got && got['Proof sent']) continue; // they've paid, and it's waiting for you
      const m = words_('reminder', v, pay);
      try {
        post_(v['Their Gmail'], m.subject, m.lines, 'reminder', pay);
        if (!pay.qr) noQr_(v);
        s.getRange(r, col_('Emails sent')).setValue(log + '\nReminder sent ' + Utilities.formatDate(new Date(), TZ, 'MMM d, h:mm a'));
        SpreadsheetApp.flush();
      } catch (err) { console.warn(err.message); }
    }
  } finally {
    lock.releaseLock();
  }
}

// Pages whose time online is nearly up, once each morning. Each step happens once and is written in "Emails sent".
// Nothing here closes or deletes a page: closing needs your tick (ended_ in Engine.gs), and deleting is always done by hand.
function closings_(ss) {
  const s = sites_(ss), now = new Date(), today = ymd_(now), long = d => Utilities.formatDate(d, TZ, 'MMMM d, yyyy');
  const add = (r, line) => { const c = s.getRange(r, col_('Emails sent')); c.setValue(c.getValue() + '\n' + line); SpreadsheetApp.flush(); };
  const orders = { url: ss.getUrl() + '#gid=' + s.getSheetId(), text: 'Open the Sites tab', main: true };
  for (let r = 2; r <= s.getLastRow(); r++) {
    const v = row_(s, r), log = String(v['Emails sent'] || ''), tag = ' (' + v['Order number'] + ')';
    if (!v['Link name'] || !log || MailApp.getRemainingDailyQuota() < MAIL_KEPT) continue; // orders from before the emails are left alone
    if (v['Paid in full'] !== true) { // never paid: a closed preview can be reopened for 6 months, then their details should go
      const over = v['Preview closes'] instanceof Date && new Date(v['Preview closes']);
      if (over) over.setMonth(over.getMonth() + 6);
      if (over && ymd_(over) < today && !/^Asked to delete/m.test(log)) {
        post_(STUDIO, 'Please delete an old preview: ' + v['Couple'] + tag, ['This preview closed 6 months ago and was never paid, and our privacy notice says we delete it now. Nothing is deleted by itself.', deleteWords_(), orders]);
        add(r, 'Asked to delete ' + today);
      }
      continue;
    }
    const end = ends_(v);
    if (!end) continue;
    const day = told_(v);
    if (!day) {
      if (ymd_(new Date(now.getTime() + NOTICE_DAYS * 864e5)) < ymd_(end)) continue;
      const last = new Date(Math.max(end.getTime(), day_(NOTICE_DAYS).getTime())), mark = ' (online until ' + ymd_(last) + ')'; // always two weeks' notice
      let how = 'Closing notice sent ' + today;
      if (mailable_(v['Their Gmail'])) { const m = closingWords_(v, long(last)); post_(String(v['Their Gmail']).trim(), m.subject, m.lines); }
      else how = 'Closing notice not emailed, no address ' + today;
      add(r, how + mark);
      post_(STUDIO, 'A page’s time is almost up: ' + v['Couple'] + tag, [v['Couple'] + '’s page is online until ' + long(last) + '. ' + (/not emailed/.test(how) ? 'There’s no email address in “Their Gmail”, so please tell them yourself.' : 'We just emailed them.'),
        'To close it after that day, tick “OK to close”. It’s only hidden, and unticking brings it back. If you don’t tick it, it stays online.', 'To give them longer, type a later date in “Keep online until”.', orders]);
    } else if (day < today && v['OK to close'] !== true && log.indexOf('Asked to close') === -1) {
      post_(STUDIO, 'Ready to close: ' + v['Couple'] + tag, [v['Couple'] + '’s time online is over. The page is still open, because “OK to close” isn’t ticked.', 'Tick it to hide the page, or type a later date in “Keep online until”.', orders]);
      add(r, 'Asked to close ' + today);
    } else if (ended_(v) && ymd_(new Date(now.getTime() - 30 * 864e5)) > day && !/^Asked to delete/m.test(log)) {
      post_(STUDIO, 'Please delete an old order’s files: ' + v['Couple'] + tag, ['This page closed more than 30 days ago, and our privacy notice says the guest list, replies and photos are deleted within 90 days of closing. Nothing is deleted by itself.', deleteWords_(), orders]);
      add(r, 'Asked to delete ' + today);
    }
  }
}
function deleteWords_() { return 'Ask Claude to delete this order’s photos and guest list Sheet, or do it yourself: the Sheet is linked in the Sites tab, and the photos are in Cloudflare’s R2 storage under the order’s link name. Keep the payment record.'; }
function closingWords_(v, last) {
  return { subject: 'Your page is online until ' + last + ': ' + v['Couple'] + ' (' + v['Order number'] + ')', lines: [hello_(v),
    'Salamat for celebrating with us! The time online in your package is almost up, so your ' + (only_(v) ? '' : 'invitation and ') + 'private page close' + (only_(v) ? 's' : '') + ' after ' + last + '.',
    'Before then, please save anything you’d like to keep, such as your guest list, your videos and your guests’ photos:',
    v['Couple page'] && { url: v['Couple page'], text: 'Open your private page', main: true }, (!only_(v) || extras_(v).indexOf('seat') !== -1) && { url: listLink_(v), text: 'Open your guest list' },
    'After it closes, we delete your guest list, replies and photos within 90 days.', 'Did your event move, or do you need more time? Reply to this email before then.', 'The Guestlist Co.'].filter(Boolean) };
}

// what stops an email from being right, in words for you
function missing_(stage, v) {
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(v['Their Gmail'])) return 'type the client’s email address in "Their Gmail"';
  if (MailApp.getRemainingDailyQuota() < 2) return 'today’s email limit is used up. Edit any cell in this row tomorrow to send it';
  if (stage !== 'live' && !(Number(v['Total']) > 0)) return 'fill in "Total"';
  if (stage === 'order') return '';
  const c = config_(v['Link name']);
  return c.status === 'incomplete' ? 'the invitation can’t open yet. Fill in: ' + c.missing.map(k => ({ design: 'Design', couple: 'Couple', date: 'Event date' }[k])).join(', ') : '';
}

// ---------- the words ----------
function upfront_of_(v) { return Number(v['Upfront extras']) || 0; }                          // the custom theme and rush order
function left_(v) { return Math.max(0, (Number(v['Total']) || 0) - upfront_of_(v)); }       // the one payment after the preview
function peso_(n) { return '₱' + String(n).replace(/\B(?=(\d{3})+$)/g, ','); }

// whether the one extension can still give more time
function more_(v) { return v['Give 3 more days'] !== true && v['Preview closes'] instanceof Date && v['Preview closes'] < limit_(v); }

// Each line is text, { url, text } (main: true for the big button), { pay: [[label, value]] } with the amount first,
// or { rows: [[label, value]], title }. { pay } has qr: true and page, the address to pay from. With no QR in Settings it has ask instead: what to do.
function words_(stage, v, pay) {
  const who = String(v['Couple']).replace(/\s+/g, ' '), no = String(v['Order number'] || ''), tag = no && ' (' + no + ')', first = String(v['Client']).split(' · ')[0].trim().split(/\s+/)[0];
  const hi = first ? 'Hi ' + first + ',' : 'Hi,', bye = 'The Guestlist Co.';
  const via = pay.qr ? ' by QR from your bank app, GCash or Maya' : '', to = [['Pay to', 'The Guestlist Co.']].concat(no ? [['Order number', no]] : []);
  const page = pay.qr && payLink_(v), after = page ? 'Then tap “I’ve paid” below the QR to send your screenshot or reference number.' : 'Then reply to this email with a screenshot of your payment.';
  const send = (label, n) => pay.qr ? { pay: [[label, peso_(n)]].concat(to), qr: true, page: page } : { pay: [[label, peso_(n)]].concat(to), ask: 'Please reply to this email, and we’ll send you the payment details.' };
  const total = Number(v['Total']), day = v['Event date'], first_ = upfront_of_(v), left = left_(v);
  const date = d => d instanceof Date ? Utilities.formatDate(d, TZ, 'MMMM d, yyyy') : '';
  const rows = (title, list) => ({ title: title, rows: list.filter(x => x[1]) });
  const list = String(v['Still to make']).split('\n'), todo = s => list.some(x => x.indexOf(s) === 0);
  const extras = list.filter(x => /^(Custom theme|Rush order)/.test(x)).map(x => x[0] === 'R' ? 'rush order' : 'custom theme').join(' and ') || 'extras';
  const proof = !page && { url: 'mailto:' + STUDIO + '?subject=' + encodeURIComponent('Payment for ' + who + tag), text: 'Send payment screenshot' }; // the page has its own "I've paid"
  const rest = String(v['Includes'] || '').replace(/Simple invitation,?\s*/i, '');   // what's on the private page besides Starter's invitation
  const themed = todo('Custom theme'); // nothing to pick then: we make the design
  const only = only_(v), pick = only && todo('Ask which package'); // add-ons with no invitation (Engine.gs)
  const asks = [
    pick && 'The QR invite opens your invitation, and a custom theme or rush order changes one, so these need a package. Please reply with the one you’d like: Starter, Classic or Premium.',
    todo('Choose a design') && !v['Design'] && !themed && 'We need your design. Please reply with the name shown under the demo you like at theguestlistcoph.com.',
    todo('Ask for the meal choices') && !v['Meal choices'] && 'We also need your menu. Please reply with the meal choices for your guests, like Beef, Chicken, Vegetarian.',
    todo('Ask for a trivia question') && !v['Trivia question'] && 'We also need your trivia question. Please reply with the question, the right answer and two wrong ones.'];
  // what they can send later; the invitation says "to follow" until then
  const wait = [!v['Place'] ? 'venue' : todo('Ask for the second venue') && !v['Reception'] && 'second venue', !(v['RSVP deadline'] instanceof Date) && 'RSVP deadline'].filter(Boolean);
  const follow = !only && wait.length > 0 && 'There’s no rush on your ' + wait.join(' and ') + '. ' + (v['Place'] && v['RSVP deadline'] instanceof Date ? '' : 'Your invitation says “to follow” for now. ') +
    'Reply to this email when you have ' + (wait.length > 1 ? 'them' : 'it') + '. We’ll add ' + (wait.length > 1 ? 'them' : 'it') + ' for free, and it won’t use up a round of changes.';
  // the parts of the total, so it adds up: the package, what's paid upfront, and the other add-ons
  const pack = Number((/₱([\d,]+)/.exec(v['Package']) || ['', '0'])[1].replace(/,/g, '')), adds = total - pack - first_;
  const cost = [['Package', v['Package']], [extras.charAt(0).toUpperCase() + extras.slice(1), first_ ? peso_(first_) : ''], ['Add-ons', pack && adds > 0 ? peso_(adds) : '']];
  const summary = [['Order number', no], ['For', who], ['Event date', date(day)]].concat(cost, [['Includes', v['Includes']], ['Design', v['Design'] || (themed ? 'Custom theme' : '')], ['Total', peso_(total)]]);
  if (stage === 'order') {
    return { subject: 'We got your order: ' + who + tag, lines: [hi,
      'Salamat for your order! We have your details for ' + who + '. Your total is ' + peso_(total) + '.'].concat(first_ ? [
      'We start on your ' + extras + ' once that part is paid. Please send this' + via + ':', send('To pay now', first_),
      after + ' We’ll check it and email you, so there’s nothing else to do.', proof && Object.assign({ main: true }, proof)] : [
      'Your preview is free. We’ll email it as soon as we have everything we need, and you pay only when you’re happy with it.'], asks, follow, first_ ? [
      left > 0 && 'You pay the other ' + peso_(left) + ' only after you’ve seen your preview and you’re happy with it.',
      'The payment for your ' + extras + ' is non-refundable once we start. Please read our terms before you pay:',
      { url: TERMS, text: 'Payment and refund terms' }] : [],
      rows('Your order', summary.concat(first_ ? [['To pay now', peso_(first_)], ['After your preview', left > 0 ? peso_(left) : '']] : [])), bye).filter(Boolean) };
  }
  if (stage === 'preview' && only) {
    const has = extras_(v), uses = [has.indexOf('photos') !== -1 && 'the photo wall and its QR code cards', has.indexOf('gifts') !== -1 && 'your gift registry', has.indexOf('seat') !== -1 && 'your seat finder and its QR code cards', has.some(k => /^(save|thanks|ninong)$/.test(k)) && 'your video'].filter(Boolean);
    return { subject: 'Your preview is ready: ' + who + tag, lines: [hi, (first_ ? 'We got your payment for the ' + extras + ', salamat! ' : 'Salamat for your order! ') + 'Your private page is ready to try. It’s free to see, and you pay only when you’re happy with it.',
      { url: v['Couple page'], text: 'Open your private page', main: true },
      uses.length > 0 && 'There you’ll find ' + (uses.length > 1 ? uses.slice(0, -1).join(', ') + ' and ' + uses[uses.length - 1] : uses[0]) + '. Please don’t share this link, because anyone who has it can change your page.',
      has.indexOf('seat') !== -1 && 'For the seat finder, add your guests and their tables here. Please keep this link private too:', has.indexOf('seat') !== -1 && { url: listLink_(v), text: 'Open your guest list' },
      'Want something changed? Reply with all your changes in one message. Your order includes 1 round of changes.',
      left > 0 && 'When you love it, please send one payment' + via + '. ' + after + ' Once we’ve checked it, everything goes live and we’ll email you.',
      left > 0 && send(first_ ? 'Left to pay' : 'Total to pay', left), left > 0 && proof,
      'Until then, your page and downloads are marked as a preview.' + (v['Preview closes'] instanceof Date ? ' The preview stays open until ' + date(v['Preview closes']) + '.' + (more_(v) ? ' If you need more time, reply before then and we’ll add ' + PREVIEW_DAYS + ' more days, once.' : '') : ''),
      left > 0 && 'Please read our terms before you pay:', left > 0 && { url: TERMS, text: 'Payment and refund terms' },
      rows('Your order', summary.concat(first_ ? [['Already paid', peso_(first_)], ['Left to pay', peso_(left)]] : [])), bye].filter(Boolean) };
  }
  if (stage === 'preview') {
    return { subject: 'Your preview is ready: ' + who + tag, lines: [hi, first_ ? 'We got your payment for the ' + extras + ', salamat! Here’s your invitation to look through:' : 'Salamat for your order! Here’s your invitation to look through. It’s free to see, and you pay only when you’re happy with it.',
      { url: v['Site link'], text: 'Open your preview', main: true }].concat(asks, follow, [
      'Add your guests one by one, or paste a list you already have. Please keep this link private too:',
      { url: listLink_(v), text: 'Open your guest list' },
      v['Couple page'] && (/Full invitation/i.test(v['Includes']) ? 'Now make it yours. Fill in your message, program, special people, story and photos on your private page' : /Simple invitation/i.test(v['Includes']) ? 'Now make it yours. Choose your wording, and add what to wear and your photo on your private page' : 'Add your photo on your private page') + (rest ? ', where you’ll also find the rest of your order' : '') + '. One clear, tall photo works best, with faces near the middle. Please don’t share this link, because anyone who has it can change your page:',
      v['Couple page'] && { url: v['Couple page'], text: /invitation/i.test(v['Includes']) ? 'Fill in your invitation' : 'Add your photo' },
      !v['Couple page'] && 'If you’d like a photo on your invitation, reply to this email with it.',
      'Want something changed? Reply with all your changes in one message. Your order includes ' + (rounds_(v) === 1 ? '1 round' : rounds_(v) + ' rounds') + ' of changes.',
      left > 0 && 'When you love it, please send one payment' + via + '. ' + after + ' Once we’ve checked it, your invitation goes live and we’ll email you the link to share.',
      left > 0 && send(first_ ? 'Left to pay' : 'Total to pay', left), left > 0 && proof,
      'Until then, your invitation is marked as a preview and guests’ replies aren’t saved.' + (v['Preview closes'] instanceof Date ? ' The preview stays open until ' + date(v['Preview closes']) + '.' + (more_(v) ? ' If you need more time, reply before then and we’ll add ' + PREVIEW_DAYS + ' more days, once.' : '') + ' A preview can stay open for up to ' + MAX_DAYS + ' days in all.' : ''),
      left > 0 && 'Please read our terms before you pay:', left > 0 && { url: TERMS, text: 'Payment and refund terms' },
      rows('Your order', summary.concat(first_ ? [['Already paid', peso_(first_)], ['Left to pay', peso_(left)]] : [])), bye]).filter(Boolean) };
  }
  if (stage === 'reminder') {
    const last = v['Preview closes'], on = d => Utilities.formatDate(d, TZ, 'yyyy-MM-dd') === Utilities.formatDate(last, TZ, 'yyyy-MM-dd');
    const when = on(new Date()) ? 'today, ' : on(new Date(Date.now() + 864e5)) ? 'tomorrow, ' : '';
    return { subject: 'Your preview closes soon: ' + who + tag, lines: [hi,
      'Your ' + (only ? '' : 'invitation ') + 'preview is open until ' + when + date(last) + '. Have you had a chance to look?',
      { url: v[only ? 'Couple page' : 'Site link'], text: 'Open your preview', main: true },
      'If you love it, please send one payment' + via + '. ' + after + (only ? ' Once we’ve checked it, everything goes live and we’ll email you.' : ' Once we’ve checked it, your invitation goes live and we’ll email you the link to share.'),
      send(first_ ? 'Left to pay' : 'Total to pay', left), proof,
      more_(v) ? 'Need more time? Reply to this email and we’ll add up to ' + PREVIEW_DAYS + ' more days, once.' : 'Want something changed? Please reply before it closes.',
      'After it closes, you can still open it again by paying in full.',
      page ? 'Already paid? Salamat! Please tap “I’ve paid” so we can match it to your order.' : 'Already paid? Salamat! We’ll check it and email you when ' + (only ? 'everything' : 'your invitation') + ' is live.',
      'Please read our terms before you pay:', { url: TERMS, text: 'Payment and refund terms' }, bye].filter(Boolean) };
  }
  if (only) return { subject: 'Your order is live: ' + who + tag, plain: true, lines: [hi, 'Your payment is complete, and everything you ordered is live and ready to use. It’s all on your private page:',
    { url: v['Couple page'], text: 'Open your private page', main: true }, 'Please keep that link to yourself. Anything your guests need has its own link or QR code there.',
    ends_(v) && 'Your page stays online until ' + date(ends_(v)) + '. We’ll email you two weeks before it closes.', 'If anything looks wrong, reply to this email and we’ll fix it.',
    total > 0 && rows('Your payments', [['Order number', no]].concat(cost, [['Paid in full', peso_(total)]])), bye].filter(Boolean) };
  return { subject: 'Your invitation is live: ' + who + tag, lines: [hi, 'Your payment is complete and your invitation is live. This is the link to share with your guests:',
    { url: v['Site link'], text: v['Site link'] },
    { url: v['Site link'], text: 'Open your invitation', main: true },
    'One link works for everyone, so you can paste it in your group chats. Guests type their name to find their invitation. See who’s coming on your guest list, as replies come in:',
    { url: listLink_(v), text: 'Open your guest list' },
    v['Couple page'] && (rest ? 'Your cards, videos and everything else in your order are on your private page:' : 'You can still change your invitation and photo on your private page:'),
    v['Couple page'] && { url: v['Couple page'], text: 'Open your private page' },
    follow, ends_(v) && 'Your page stays online until ' + date(ends_(v)) + '. We’ll email you two weeks before it closes.', 'If anything looks wrong, reply to this email and we’ll fix it.',
    total > 0 && rows('Your payments', [['Order number', no]].concat(cost,[['Paid in full', peso_(total)]])), bye].filter(Boolean) };
}

// the custom theme or rush order is paid, and the preview is still being made
function thanks_(v, amount) {
  const first = String(v['Client']).split(' · ')[0].trim().split(/\s+/)[0], no = String(v['Order number']);
  post_(v['Their Gmail'], 'We got your payment: ' + v['Couple'] + ' (' + no + ')', [first ? 'Hi ' + first + ',' : 'Hi,', 'Salamat! We got your payment of ' + peso_(amount) + ' for order ' + no + '.',
    'We’re working on your order now, and we’ll email your preview when it’s ready. There’s nothing else to do for now.', 'The Guestlist Co.']);
}

// ---------- the private link, again ----------
const KEEP_PRIVATE = 'Please keep the link to your private page to yourself, because anyone who has it can change your page.';
const address_ = s => { const [a, b] = String(s || '').trim().toLowerCase().split('@'); return b === 'gmail.com' ? a.replace(/\./g, '') + '@' + b : a + '@' + b; }; // Gmail ignores dots
const hello_ = v => { const first = String(v['Client']).split(' · ')[0].trim().split(/\s+/)[0]; return first ? 'Hi ' + first + ',' : 'Hi,'; };
const mailable_ = s => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(String(s || '').trim());

// "Find my page" on the website. The answer and the time it takes are the same whether or not we know the address, so nobody
// can use it to learn who our clients are. The link only ever goes to the address in the Sheet.
const FIND_WAIT = 6000, FIND_TIMES = 3, FIND_HOURS = 6, FIND_ALL = 30, MAIL_KEPT = 30; // for one address; for everyone in an hour; emails kept for orders each day
function find_(d) {
  const began = Date.now();
  try { sendLinks_(String(d.email || '').slice(0, 120)); } catch (err) { console.error(err.message); }
  Utilities.sleep(Math.max(0, FIND_WAIT - (Date.now() - began)));
  return { ok: true };
}
function sendLinks_(email) {
  if (!mailable_(email)) return;
  const s = orders_().getSheetByName('Sites');
  if (!s || s.getLastRow() < 2) return;
  const all = s.getRange(2, 1, s.getLastRow() - 1, Math.min(COL.length, s.getMaxColumns())).getValues().map(x => { const v = {}; COL.forEach((c, i) => { v[c] = x[i] === undefined ? '' : x[i]; }); return v; });
  const mine = all.filter(v => v['Couple page'] && mailable_(v['Their Gmail']) && address_(v['Their Gmail']) === address_(email)).reverse().slice(0, 5); // newest first
  if (!mine.length || !mayFind_(address_(email))) return;
  const m = foundWords_(mine);
  post_(String(mine[0]['Their Gmail']).trim(), m.subject, m.lines);
}
function mayFind_(who) {
  if (MailApp.getRemainingDailyQuota() < MAIL_KEPT) return false;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(4000)) return false;
  try {
    const seen = CacheService.getScriptCache(), one = 'find:' + print_(who).slice(0, 32), hour = 'find:' + Math.floor(Date.now() / 36e5);
    const n = Number(seen.get(one)) || 0, m = Number(seen.get(hour)) || 0;
    if (n >= FIND_TIMES || m >= FIND_ALL) return false;
    seen.put(one, String(n + 1), FIND_HOURS * 3600);
    seen.put(hour, String(m + 1), 3600);
    return true;
  } finally { lock.releaseLock(); }
}
function foundWords_(mine) {
  const many = mine.length > 1, lines = [hello_(mine[0]), many ? 'You asked for the links to your private pages. Here they are:' : 'You asked for the link to your private page. Here it is:'];
  mine.forEach(v => {
    const no = v['Order number'] ? ' (' + v['Order number'] + ')' : '', open = v['Preview open'] === true || v['Paid in full'] === true;
    if (many) lines.push(v['Couple'] + no);
    lines.push({ url: v['Couple page'], text: 'Open your private page', main: true });
    if (!open) lines.push('This page opens when your preview is ready. We’ll email you then.');
    else if (closed_(v)) lines.push('This preview has closed. Reply to this email and we’ll help you open it again.');
    if (v['Paid in full'] === true && !only_(v)) lines.push('To invite your guests, send them this link instead:', { url: v['Site link'], text: v['Site link'] });
  });
  return { subject: many ? 'Your private page links' : 'Your private page link: ' + mine[0]['Couple'] + (mine[0]['Order number'] ? ' (' + mine[0]['Order number'] + ')' : ''), lines: lines.concat(KEEP_PRIVATE,
    'If you didn’t ask for this, you can ignore it. Nothing on your page has changed.', 'The Guestlist Co.') };
}

// You ticked "New private link" (Engine.gs)
function mailNewLink_(ss, v) {
  if (!emailsOn_(ss)) return; // "Couple page" and "Message to send" have the new link for you to copy
  let why = mailable_(v['Their Gmail']) ? '' : 'there’s no email address in "Their Gmail"';
  if (!why) try { const m = newLinkWords_(v); post_(String(v['Their Gmail']).trim(), m.subject, m.lines); } catch (err) { why = err.message; }
  if (why) tell_('Send this client their new link: ' + v['Couple'], v, 'The private link was replaced, but the email to the client didn’t go out (' + why + '). Copy the new link from "Couple page" and send it to them', ss);
}
function newLinkWords_(v) {
  return { subject: 'Your new private page link: ' + v['Couple'] + (v['Order number'] ? ' (' + v['Order number'] + ')' : ''), lines: [hello_(v),
    'We made a new link to your private page. The old one no longer works, so please use this from now on:', { url: v['Couple page'], text: 'Open your private page', main: true }, KEEP_PRIVATE,
    'Everything you added is still there, and nothing changes for your guests. ' + (only_(v) ? 'Your' : 'Your invitation link and') + ' printed QR codes still work.',
    v['Paid in full'] === true && !only_(v) && 'This is the link for your guests:', v['Paid in full'] === true && !only_(v) && { url: v['Site link'], text: v['Site link'] }, 'The Guestlist Co.'].filter(Boolean) };
}

// ---------- sending ----------
function html_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// Mail apps ignore stylesheets and web fonts, so the layout is tables with inline styles, and the headline is part of the picture.
const LOOK = {
  order: { step: 1, back: '#B4532A', ink: '#FFFFFF', alt: 'Salamat for your order!', peek: 'Your total and what happens next.' },
  preview: { step: 2, back: '#B9C7A6', ink: '#1E1A16', alt: 'Your preview is ready', peek: 'Have a good look first. Pay only when you love it.' },
  reminder: { step: 2, back: '#EBC4B4', ink: '#1E1A16', alt: 'Your preview closes soon', peek: 'Have another look before it closes.' },
  live: { step: 3, back: '#F5D77E', ink: '#1E1A16', alt: 'Your invitation is live', peek: 'Here’s the link to share with your guests.' }
};
const STEPS = ['Order', 'Preview', 'Live'];

// stage picks the banner; without one it's a plain note, for your own alerts
function post_(to, subject, lines, stage, pay, files) {
  const plain = lines.map(x => x.url ? (x.text === x.url ? x.url : x.text + ': ' + x.url.replace(/^mailto:([^?]+).*$/, '$1'))
    : x.pay || x.rows ? (x.title ? x.title + '\n' : '') + (x.pay || x.rows).map(p => p[0] + ': ' + p[1]).join('\n') + (x.page ? '\nOpen the payment QR: ' + x.page + '\nAfter you pay, tap “I’ve paid”: ' + x.page + '#paid' : '') + (x.ask ? '\n' + x.ask : '') : x).join('\n\n');
  const mail = { to: to, subject: subject.replace(/\s+/g, ' ').slice(0, 200), body: plain, name: 'The Guestlist Co.', replyTo: STUDIO, htmlBody: page_html_(lines, LOOK[stage]) };
  // the QR travels inside the email, so it shows even where pictures from the web are blocked
  if (lines.some(x => x.qr)) mail.inlineImages = { payqr: Utilities.newBlob(Utilities.base64Decode(pay.qr.split(',')[1]), 'image/png', 'Guestlist-payment-QR.png') };
  if (files) mail.attachments = files;
  MailApp.sendEmail(mail);
}

// Gmail's phone apps recolour emails in dark mode and ignore requests to stay light. They leave gradients and blending alone,
// so in Gmail only ("u + .body"), backgrounds are painted as one-colour gradients, and words are blended against what's
// behind them: dark on light and light on dark, whatever Gmail does to the colours. "Dark mode" in site-builder/README.md.
// Black words on white here, never the other way round: that made all the text look bold. Computers don't recolour emails, so they skip this.
const GMAIL = '@media (max-width:1024px){' + [['paper', '#F6F1E9'], ['card', '#FFFDF9'], ['white', '#FFFFFF'], ['brand', '#B4532A'], ['line', '#E6DCCD']]
  .map(c => 'u + .body .' + c[0] + '{background-image:linear-gradient(' + c[1] + ',' + c[1] + ')!important}').join('') +
  'u + .body .ink,u + .body .soft,u + .body .onb,u + .body .txt{display:block;background-color:#FFFFFF!important}' +
  'u + .body .ink,u + .body .soft{mix-blend-mode:exclusion}u + .body .soft{opacity:.75}u + .body .onb{mix-blend-mode:screen}' +
  'u + .body .txt,u + .body .txt a{color:#000000!important}u + .body .txt{mix-blend-mode:difference}}';
// how: "ink" for normal words, "soft" for quieter ones, "onb" for words on a brand-coloured button
function blend_(inner, how) { return '<span class="' + (how || 'ink') + '"><span class="txt">' + inner + '</span></span>'; }

function line_html_(x) {
  const table = 'width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"';
  if (x.url && x.main) return '<table ' + table + ' style="margin:4px 0 28px"><tr><td align="center" class="brand" bgcolor="#B4532A" style="border-radius:10px"><a href="' + html_(x.url) +
    '" style="display:block;padding:16px 20px;color:#FFFFFF;font-size:17px;font-weight:bold;text-decoration:none">' + blend_(html_(x.text), 'onb') + '</a></td></tr></table>';
  if (x.url && x.text === x.url) return '<table ' + table + ' style="margin:0 0 16px"><tr><td align="center" class="paper" bgcolor="#F6F1E9" style="border-radius:10px;padding:16px">' + blend_('<a href="' + html_(x.url) +
    '" style="color:#1E1A16;font-size:17px;font-weight:bold;word-break:break-word">' + html_(x.text) + '</a>') + '</td></tr></table>';
  if (x.url) return '<p style="margin:0 0 24px">' + blend_('<a href="' + html_(x.url) + '" style="color:#A3441D;font-weight:bold">' + html_(x.text) + '</a>') + '</p>';
  if (x.pay) return '<table ' + table + ' class="paper" bgcolor="#F6F1E9" style="margin:4px 0 20px;border-radius:14px"><tr><td style="padding:24px 24px 8px"><div style="font-size:15px;color:#6B6158">' + blend_(html_(x.pay[0][0]), 'soft') +
    '</div><div style="font-size:44px;line-height:1.15;font-weight:bold;color:#1E1A16">' + blend_(html_(x.pay[0][1])) + '</div></td></tr><tr><td style="padding:0 24px 16px">' + rows_html_(x.pay.slice(1)) + '</td></tr>' + (x.qr ? '<tr><td align="center" style="padding:4px 24px 24px"><img src="cid:payqr" width="220" height="220" alt="Payment QR. If you can’t see it, reply to this email." style="display:block;border:0;border-radius:10px;background:#FFFFFF">' +
    (x.page ? '<table ' + table + ' style="margin:18px 0 14px"><tr><td align="center" class="brand" bgcolor="#B4532A" style="border-radius:10px"><a href="' + html_(x.page) + '&amp;save=1" style="display:block;padding:14px 20px;color:#FFFFFF;font-size:16px;font-weight:bold;text-decoration:none">' + blend_('Save the QR', 'onb') + '</a></td></tr></table>' +
      '<table ' + table + ' style="margin:0 0 14px"><tr><td align="center" class="white" bgcolor="#FFFFFF" style="border-radius:10px;border:1.5px solid #B4532A"><a href="' + html_(x.page) + '#paid" style="display:block;padding:13px 20px;color:#A3441D;font-size:16px;font-weight:bold;text-decoration:none">' + blend_('I’ve paid') + '</a></td></tr></table>' : '<br>') +
    '<div style="font-size:14px;color:#6B6158;text-align:left">' + blend_('Paying on this phone? Save the QR, then open your bank app, GCash or Maya, choose to pay by QR and upload it. Type the exact amount. Your app may show an account holder’s name with some letters hidden, and that’s us. Your bank may charge a transfer fee.', 'soft') + '</div></td></tr>' : '') +
    (x.ask ? '<tr><td style="padding:0 24px 24px">' + blend_(html_(x.ask)) + '</td></tr>' : '') + '</table>';
  if (x.rows) return '<div style="margin:36px 0 4px;font-family:Georgia,serif;font-size:22px;color:#1E1A16">' + blend_(html_(x.title)) + '</div><div style="margin:0 0 28px">' + rows_html_(x.rows) + '</div>';
  return '<p style="margin:0 0 16px">' + blend_(html_(x)) + '</p>';
}

function rows_html_(rows) {
  return '<table width="100%" cellpadding="0" cellspacing="0" border="0">' + rows.map(p => '<tr><td valign="top" style="padding:10px 16px 10px 0;border-top:1px solid #E6DCCD;font-size:15px;color:#6B6158;white-space:nowrap">' + blend_(html_(p[0]), 'soft') +
    '</td><td valign="top" align="right" style="padding:10px 0;border-top:1px solid #E6DCCD;font-size:15px;font-weight:bold;color:#1E1A16;word-break:break-word">' + blend_(html_(p[1])) + '</td></tr>').join('') + '</table>';
}

function page_html_(lines, look) {
  const art = SITE_ROOT.replace(/w\/$/, '') + 'email/', home = 'https://theguestlistcoph.com', stage = look && Object.keys(LOOK).filter(k => LOOK[k] === look)[0];
  const row = (style, inner) => '<tr><td style="' + style + '">' + inner + '</td></tr>';
  const link = (url, text) => '<a href="' + url + '" style="color:#6B6158">' + text + '</a>';
  const steps = look && '<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>' + STEPS.map((name, i) => {
    const on = i < look.step;
    return '<td width="33%" valign="top" style="padding:0 ' + (i < 2 ? 6 : 0) + 'px 0 0"><div class="' + (on ? 'brand' : 'line') + '" style="height:5px;line-height:5px;font-size:0;border-radius:3px;background:' + (on ? '#B4532A' : '#E6DCCD') + '">&nbsp;</div>' +
      '<div style="padding-top:8px;font-size:13px;line-height:1.3;color:' + (on ? '#1E1A16' : '#6B6158') + (i === look.step - 1 ? ';font-weight:bold' : '') + '">' + blend_(name, on ? 'ink' : 'soft') + '</div></td>';
  }).join('') + '</tr></table>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">' +
    '<style>:root{color-scheme:light only;supported-color-schemes:light only}</style><style>' + GMAIL + '</style></head><body class="body" style="margin:0;padding:0;background:#F6F1E9">' +
    (look ? '<div style="display:none;max-height:0;overflow:hidden">' + look.peek + '</div>' : '') +
    '<table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" class="paper" bgcolor="#F6F1E9"><tr><td align="center" style="padding:20px 8px 32px">' +
    '<table width="600" cellpadding="0" cellspacing="0" border="0" role="presentation" class="card" bgcolor="#FFFDF9" style="width:100%;max-width:600px;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#1E1A16;text-align:left">' +
    '<tr><td class="card" bgcolor="#FFFDF9" style="padding:0;font-family:Georgia,serif;font-size:26px;line-height:1.8;text-align:center"><a href="' + home + '" style="color:#1E1A16;text-decoration:none"><img src="' + art + 'header.gif" width="600" alt="The Guestlist Co." style="display:block;width:100%;height:auto;border:0"></a></td></tr>' + // the logo under vines and lights; they twinkle for about 30 seconds
    (look ? row('background:' + look.back + ';color:' + look.ink + ';font-family:Georgia,serif;font-size:34px;line-height:1.2;text-align:center', '<img src="' + art + stage + '.jpg" width="600" alt="' + look.alt + '" style="display:block;width:100%;height:auto;border:0">') +
      row('padding:24px 28px 0', steps) : '') +
    row('padding:28px 28px 16px', lines.map(line_html_).join('')) +
    '</table><table width="600" cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:100%;max-width:600px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6B6158;text-align:center">' +
    row('padding:24px 20px 0', blend_(link(home, 'Website') + ' &nbsp; ' + link('https://www.facebook.com/theguestlistco.studio', 'Facebook') + ' &nbsp; ' + link('https://www.instagram.com/theguestlistco.studio/', 'Instagram') + ' &nbsp; ' + link(TERMS, 'Terms') + ' &nbsp; ' + link('https://theguestlistcoph.com/privacy/', 'Privacy') +
      (look ? '<br>You’re getting this because you sent us an order. Questions? Just reply to this email.' : ''), 'soft')) +
    '</table></td></tr></table></body></html>';
}

// a note to yourself; if it can't go out, the "Emails sent" column still has the reason
// what "Still to make" asks of you, leaving out the motif, which nearly every order has
function hand_(v) { return String(v['Still to make'] || '').split('\n').filter(x => x && !/^Check the motif/.test(x)); }
function tell_(subject, v, what, ss) {
  const hand = String(v['Still to make'] || '').split('\n').filter(Boolean);
  try {
    post_(STUDIO, subject + (v['Order number'] ? ' (' + v['Order number'] + ')' : ''), [v['Couple'] + ', ' + (v['Package'] || 'no package') + ', total ' + peso_(Number(v['Total']) || 0) + '. ' + v['Client'],
      what.charAt(0).toUpperCase() + what.slice(1) + (/[.!?]$/.test(what) ? '' : '.'), hand.length && 'Still to do by hand: ' + hand.join('; ') + '.', { url: ss.getUrl(), text: 'Open the Orders Sheet' }].filter(Boolean));
  } catch (err) { console.warn(err.message); }
}
