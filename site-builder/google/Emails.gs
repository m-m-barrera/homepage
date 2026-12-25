/**
 * Emails the client by itself. Sits beside Engine.gs in the "Guestlist order form" script.
 *
 * New order form answer   → "payment details" (total and GCash details)
 * "Down payment received" → "preview" (preview link, guest list, private page, what's left to pay)
 * "Balance paid"          → "live" (the link to share)
 *
 * It only sends while Settings says Automatic emails: On, and only for orders that came in while it was on.
 * Each email goes out once, even if you untick and tick again. If something is missing, "Emails sent" says
 * what, you get an email about it, and it tries again the next time you change that row.
 *
 * First time: run setUpEmails(), then sendSamples() to see all three in the business inbox.
 */
const STUDIO = 'theguestlistco.studio@gmail.com'; // replies and your own alerts go here
const SWITCH = 'Automatic emails';
const STAGES = { order: 'Payment details', preview: 'Preview', live: 'Live link' };

function setUpEmails() {
  const ss = orders_(), set = (sites_(ss), ss.getSheetByName('Settings'));
  const names = set.getRange(1, 1, Math.max(set.getLastRow(), 1), 1).getValues().map(r => String(r[0]));
  if (names.indexOf(SWITCH) !== -1) return;
  const r = Math.max(set.getLastRow(), 2) + 1;
  set.getRange(r, 1, 1, 2).setValues([[SWITCH, 'Off']]);
  set.getRange(r, 1).setFontWeight('bold');
  set.getRange(r, 2).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['On', 'Off'], true).setAllowInvalid(false).build());
}

// The three emails for a made-up order, sent only to the business inbox.
function sendSamples() {
  const pay = pay_(orders_());
  const v = { 'Couple': 'Miguel & Andrea', 'Client': 'Andrea Cruz · Andrea Cruz · 0917 000 0000', 'Total': 1299, 'Their Gmail': 'andrea.sample@gmail.com', 'Design': 'Rustic Garden', 'Event type': 'Wedding',
    'Site link': SITE_ROOT + 'sample', 'Guest list Sheet': 'https://docs.google.com/spreadsheets/', 'Couple page': SITE_ROOT + 'sample/couple', 'Still to make': '' };
  Object.keys(STAGES).forEach(k => { const m = words_(k, v, pay); post_(STUDIO, '[Sample] ' + m.subject, m.lines); });
}

// ---------- when to send ----------
function emailsOn_(ss) {
  const set = ss.getSheetByName('Settings');
  return !!set && set.getDataRange().getValues().some(r => r[0] === SWITCH && r[1] === 'On');
}
function pay_(ss) {
  const x = ss.getSheetByName('Settings').getRange('B1:B2').getDisplayValues();
  return { number: x[0][0].trim(), name: x[1][0].trim() };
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
    const stage = v['Balance paid'] === true ? 'live' : v['Down payment received'] === true ? 'preview' : 'order';
    const sent = log.split('\n').filter(x => x && !/^Waiting: /.test(x));
    // once a later email has gone out, unticking a box never sends an earlier one
    const order = Object.keys(STAGES), done = order.filter(k => sent.some(x => x.indexOf(STAGES[k] + ' sent') === 0));
    if (done.some(k => order.indexOf(k) >= order.indexOf(stage))) return;
    const pay = pay_(ss);
    let why = missing_(stage, v, pay);
    if (!why) {
      const m = words_(stage, v, pay);
      try {
        post_(v['Their Gmail'], m.subject, m.lines);
        sent.push(STAGES[stage] + ' sent ' + Utilities.formatDate(new Date(), TZ, 'MMM d, h:mm a'));
      } catch (err) { why = 'the email didn’t go out (' + err.message + ')'; }
    }
    if (why) sent.push('Waiting: ' + why);
    const now = sent.join('\n');
    cell.setValue(now);
    SpreadsheetApp.flush();
    if (stage === 'order' && !log) tell_('New order: ' + v['Couple'], v, why || 'Payment details were emailed. Watch GCash for ' + peso_(half_(v)) + ', then tick "Down payment received".', ss);
    else if (why && now !== log) tell_('Needs you: ' + v['Couple'], v, why, ss);
  } finally {
    lock.releaseLock();
  }
}

// what stops an email from being right, in words for you
function missing_(stage, v, pay) {
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(v['Their Gmail'])) return 'type the client’s email address in "Their Gmail"';
  if (MailApp.getRemainingDailyQuota() < 2) return 'today’s email limit is used up. Edit any cell in this row tomorrow to send it';
  if (stage !== 'live' && !(Number(v['Total']) > 0)) return 'fill in "Total"';
  if (stage !== 'live' && !(pay.number && pay.name)) return 'fill in the GCash number and name in the Settings tab';
  if (stage === 'order') return '';
  const c = config_(v['Link name']);
  return c.status === 'incomplete' ? 'the invitation can’t open yet. Fill in: ' + c.missing.map(k => ({ design: 'Design', couple: 'Couple', date: 'Event date', rsvpBy: 'RSVP deadline', place: 'Place' }[k])).join(', ') : '';
}

// ---------- the words ----------
function half_(v) { return Math.ceil(Number(v['Total']) / 2); } // the same rounding as "Message to send"
function peso_(n) { return '₱' + String(n).replace(/\B(?=(\d{3})+$)/g, ','); }

// Each line is text, { url, text }, or { pay: [[label, value]] }
function words_(stage, v, pay) {
  const who = String(v['Couple']).replace(/\s+/g, ' '), first = String(v['Client']).split(' · ')[0].trim().split(/\s+/)[0];
  const hi = first ? 'Hi ' + first + ',' : 'Hi,', bye = 'The Guestlist Co.';
  const gcash = (label, n) => ({ pay: [[label, peso_(n)], ['GCash number', pay.number], ['GCash name', pay.name]] });
  const gmail = /^[^\s@,]+@gmail\.com$/i.test(v['Their Gmail']);
  if (stage === 'order') {
    const list = String(v['Still to make']).split('\n'), todo = s => list.some(x => x.indexOf(s) === 0);
    const byHand = list.filter(x => /^(Custom theme|Own \.com|Rush order)/.test(x));
    return { subject: 'Payment details for ' + who, lines: [hi,
      'Salamat for your order! We have your details for ' + who + '. Your total is ' + peso_(Number(v['Total'])) + (byHand.some(x => /^Own/.test(x)) ? ', plus the cost of your .com domain' : '') + '.',
      'To book, please send the 50% down payment through GCash:', gcash('Down payment', half_(v)),
      'Then reply to this email with a screenshot of your payment. Once we’ve checked it, we’ll email your preview.',
      todo('Choose a design') && 'We also need your design. Please reply with the name shown under the demo you like at theguestlistcoph.com.',
      todo('Ask for the meal choices') && 'We also need your menu. Please reply with the meal choices for your guests, like Beef, Chicken, Vegetarian.',
      todo('Ask for a trivia question') && 'We also need your trivia question. Please reply with the question, the right answer and two wrong ones.',
      byHand.length && 'We’ll message you separately about: ' + byHand.map(x => ({ Own: 'your own .com', Rus: 'the rush order', Cus: 'your custom theme' }[x.slice(0, 3)])).join(', ') + '.',
      'The other 50% is due before your link goes to guests. The down payment is non-refundable once design work starts. Please read our terms before you pay:',
      { url: TERMS, text: 'Payment and refund terms' }, bye].filter(Boolean) };
  }
  if (stage === 'preview') {
    const left = Number(v['Total']) - half_(v);
    return { subject: 'Your preview is ready: ' + who, lines: [hi, 'We got your down payment, salamat! Here’s your invitation to look through:',
      { url: v['Site link'], text: 'Open your preview' },
      gmail ? 'Please add your guests to your guest list. Open it with this Gmail address:' : 'Your guest list is a Google Sheet, so it needs a Gmail address to open. Please reply with the Gmail address you’d like to use, and we’ll share it with you.',
      gmail && { url: v['Guest list Sheet'], text: 'Open your guest list' },
      v['Couple page'] && 'Your private page is where you add your photo and see the rest of your order. Please keep this link to yourselves:',
      v['Couple page'] && { url: v['Couple page'], text: 'Open your private page' },
      !v['Couple page'] && 'If you’d like a photo on your invitation, reply to this email with it.',
      'Want something changed? Reply with all your changes in one message.',
      left > 0 && 'When you’re happy with it, please send the remaining 50% through GCash and reply with a screenshot. Your link opens to guests after that.',
      left > 0 && gcash('Balance', left), bye].filter(Boolean) };
  }
  return { subject: 'Your invitation is live: ' + who, lines: [hi, 'Your payment is complete and your invitation is live. This is the link to share with your guests:',
    { url: v['Site link'], text: v['Site link'] },
    gmail ? 'Your guest list also has a personal link for each guest, so they don’t need to type their name. Replies show there as they come in:' : 'Replies are saved to your guest list. If you haven’t opened it yet, reply with the Gmail address you’d like to use.',
    gmail && { url: v['Guest list Sheet'], text: 'Open your guest list' },
    v['Couple page'] && 'Your cards, videos and everything else in your order are on your private page:',
    v['Couple page'] && { url: v['Couple page'], text: 'Open your private page' },
    'If anything looks wrong, reply to this email and we’ll fix it.', bye].filter(Boolean) };
}

// ---------- sending ----------
function html_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function post_(to, subject, lines) {
  const plain = lines.map(x => x.url ? (x.text === x.url ? x.url : x.text + ': ' + x.url) : x.pay ? x.pay.map(p => p[0] + ': ' + p[1]).join('\n') : x).join('\n\n');
  const body = lines.map(x => x.url ? '<p style="margin:0 0 20px"><a href="' + html_(x.url) + '" style="color:#7A4B2A;font-weight:bold;word-break:break-word">' + html_(x.text) + '</a></p>'
    : x.pay ? '<table cellpadding="0" cellspacing="0" style="margin:0 0 20px;background:#F5F0E8;border-radius:8px;padding:12px 16px">' + x.pay.map(p => '<tr><td style="padding:4px 20px 4px 0;color:#6B6259">' + html_(p[0]) + '</td><td style="padding:4px 0;font-weight:bold">' + html_(p[1]) + '</td></tr>').join('') + '</table>'
    : '<p style="margin:0 0 16px">' + html_(x) + '</p>').join('');
  MailApp.sendEmail({ to: to, subject: subject.replace(/\s+/g, ' ').slice(0, 200), body: plain, name: 'The Guestlist Co.', replyTo: STUDIO,
    htmlBody: '<div style="max-width:560px;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#2B2622">' + body + '</div>' });
}

// a note to yourself; if it can't go out, the "Emails sent" column still has the reason
function tell_(subject, v, what, ss) {
  const hand = String(v['Still to make'] || '').split('\n').filter(Boolean);
  try {
    post_(STUDIO, subject, [v['Couple'] + ', ' + (v['Package'] || 'no package') + ', total ' + peso_(Number(v['Total']) || 0) + '. ' + v['Client'],
      what.charAt(0).toUpperCase() + what.slice(1) + (/[.!?]$/.test(what) ? '' : '.'), hand.length && 'Still to do by hand: ' + hand.join('; ') + '.', { url: ss.getUrl(), text: 'Open the Orders Sheet' }].filter(Boolean));
  } catch (err) { console.warn(err.message); }
}
