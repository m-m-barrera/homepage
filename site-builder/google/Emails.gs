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
  const v = { 'Couple': 'Miguel & Andrea', 'Client': 'Andrea Cruz · Andrea Cruz · 0917 000 0000', 'Package': 'Classic ₱1,299', 'Includes': 'QR invite, Save-the-date video', 'Event date': new Date(2027, 5, 12), 'Total': 1299, 'Their Gmail': 'andrea.sample@gmail.com', 'Design': 'Rustic Garden', 'Event type': 'Wedding',
    'Site link': SITE_ROOT + 'sample', 'Guest list Sheet': 'https://docs.google.com/spreadsheets/', 'Couple page': SITE_ROOT + 'sample/couple', 'Still to make': '' };
  Object.keys(STAGES).forEach(k => { const m = words_(k, v, pay); post_(STUDIO, '[Sample] ' + m.subject, m.lines, k); });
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
        post_(v['Their Gmail'], m.subject, m.lines, stage);
        sent.push(STAGES[stage] + ' sent ' + Utilities.formatDate(new Date(), TZ, 'MMM d, h:mm a'));
      } catch (err) { why = 'the email didn’t go out (' + err.message + ')'; }
    }
    if (why) sent.push('Waiting: ' + why);
    const now = sent.join('\n');
    cell.setValue(now);
    SpreadsheetApp.flush();
    if (stage === 'order' && (!log || log === QUEUED)) tell_('New order: ' + v['Couple'], v, why || 'Payment details were emailed. Watch GCash for ' + peso_(half_(v)) + ', then tick "Down payment received".', ss);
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

// Each line is text, { url, text } (main: true for the big button), { pay: [[label, value]] } with the amount first,
// or { rows: [[label, value]], title }
function words_(stage, v, pay) {
  const who = String(v['Couple']).replace(/\s+/g, ' '), first = String(v['Client']).split(' · ')[0].trim().split(/\s+/)[0];
  const hi = first ? 'Hi ' + first + ',' : 'Hi,', bye = 'The Guestlist Co.';
  const gcash = (label, n) => ({ pay: [[label, peso_(n)], ['GCash number', pay.number], ['GCash name', pay.name]] });
  const total = Number(v['Total']), day = v['Event date'];
  const rows = (title, list) => ({ title: title, rows: list.filter(x => x[1]) });
  const gmail = /^[^\s@,]+@gmail\.com$/i.test(v['Their Gmail']);
  if (stage === 'order') {
    const list = String(v['Still to make']).split('\n'), todo = s => list.some(x => x.indexOf(s) === 0);
    const byHand = list.filter(x => /^(Custom theme|Own \.com|Rush order)/.test(x));
    return { subject: 'Payment details for ' + who, lines: [hi,
      'Salamat for your order! We have your details for ' + who + '. Your total is ' + peso_(Number(v['Total'])) + (byHand.some(x => /^Own/.test(x)) ? ', plus the cost of your .com domain' : '') + '.',
      'To book, please send the 50% down payment through GCash:', gcash('Down payment', half_(v)),
      'Then reply to this email with a screenshot of your payment. Once we’ve checked it, we’ll email your preview.',
      { url: 'mailto:' + STUDIO + '?subject=' + encodeURIComponent('GCash payment for ' + who), text: 'Send payment screenshot', main: true },
      todo('Choose a design') && 'We also need your design. Please reply with the name shown under the demo you like at theguestlistcoph.com.',
      todo('Ask for the meal choices') && 'We also need your menu. Please reply with the meal choices for your guests, like Beef, Chicken, Vegetarian.',
      todo('Ask for a trivia question') && 'We also need your trivia question. Please reply with the question, the right answer and two wrong ones.',
      byHand.length && 'We’ll message you separately about: ' + byHand.map(x => ({ Own: 'your own .com', Rus: 'the rush order', Cus: 'your custom theme' }[x.slice(0, 3)])).join(', ') + '.',
      'The other 50% is due before your link goes to guests. The down payment is non-refundable once design work starts. Please read our terms before you pay:',
      { url: TERMS, text: 'Payment and refund terms' },
      rows('Your order', [['For', who], ['Event date', day instanceof Date ? Utilities.formatDate(day, TZ, 'MMMM d, yyyy') : ''], ['Package', v['Package']], ['Includes', v['Includes']], ['Design', v['Design']],
        ['Total', peso_(total)], ['Down payment', peso_(half_(v))], ['Balance due later', total > half_(v) ? peso_(total - half_(v)) : '']]), bye].filter(Boolean) };
  }
  if (stage === 'preview') {
    const left = total - half_(v);
    return { subject: 'Your preview is ready: ' + who, lines: [hi, 'We got your down payment, salamat! Here’s your invitation to look through:',
      { url: v['Site link'], text: 'Open your preview', main: true },
      gmail ? 'Please add your guests to your guest list. Open it with this Gmail address:' : 'Your guest list is a Google Sheet, so it needs a Gmail address to open. Please reply with the Gmail address you’d like to use, and we’ll share it with you.',
      gmail && { url: v['Guest list Sheet'], text: 'Open your guest list' },
      v['Couple page'] && 'Your private page is where you add your photo and see the rest of your order. Please keep this link to yourselves:',
      v['Couple page'] && { url: v['Couple page'], text: 'Open your private page' },
      !v['Couple page'] && 'If you’d like a photo on your invitation, reply to this email with it.',
      'Want something changed? Reply with all your changes in one message.',
      left > 0 && 'When you’re happy with it, please send the remaining 50% through GCash and reply with a screenshot. Your link opens to guests after that.',
      left > 0 && gcash('Balance', left),
      rows('Your payments', [['Total', peso_(total)], ['Down payment received', peso_(half_(v))], ['Balance', peso_(left)]]), bye].filter(Boolean) };
  }
  return { subject: 'Your invitation is live: ' + who, lines: [hi, 'Your payment is complete and your invitation is live. This is the link to share with your guests:',
    { url: v['Site link'], text: v['Site link'] },
    { url: v['Site link'], text: 'Open your invitation', main: true },
    gmail ? 'Your guest list also has a personal link for each guest, so they don’t need to type their name. Replies show there as they come in:' : 'Replies are saved to your guest list. If you haven’t opened it yet, reply with the Gmail address you’d like to use.',
    gmail && { url: v['Guest list Sheet'], text: 'Open your guest list' },
    v['Couple page'] && 'Your cards, videos and everything else in your order are on your private page:',
    v['Couple page'] && { url: v['Couple page'], text: 'Open your private page' },
    'If anything looks wrong, reply to this email and we’ll fix it.',
    total > 0 && rows('Your payments', [['Package', v['Package']], ['Paid in full', peso_(total)]]), bye].filter(Boolean) };
}

// ---------- sending ----------
function html_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// Mail apps ignore stylesheets and web fonts, so the layout is tables with inline styles, and the headline is part of the picture.
const LOOK = {
  order: { step: 1, back: '#B4532A', ink: '#FFFFFF', alt: 'Salamat for your order!', peek: 'Your total and how to pay through GCash.' },
  preview: { step: 2, back: '#B9C7A6', ink: '#1E1A16', alt: 'Your preview is ready', peek: 'Have a look, then send us your changes.' },
  live: { step: 3, back: '#F5D77E', ink: '#1E1A16', alt: 'Your invitation is live', peek: 'Here’s the link to share with your guests.' }
};
const STEPS = ['Order', 'Preview', 'Live'];

// stage picks the banner; without one it's a plain note, for your own alerts
function post_(to, subject, lines, stage) {
  const plain = lines.map(x => x.url ? (x.text === x.url ? x.url : x.text + ': ' + x.url.replace(/^mailto:([^?]+).*$/, '$1'))
    : x.pay || x.rows ? (x.title ? x.title + '\n' : '') + (x.pay || x.rows).map(p => p[0] + ': ' + p[1]).join('\n') : x).join('\n\n');
  MailApp.sendEmail({ to: to, subject: subject.replace(/\s+/g, ' ').slice(0, 200), body: plain, name: 'The Guestlist Co.', replyTo: STUDIO, htmlBody: page_html_(lines, LOOK[stage]) });
}

function line_html_(x) {
  const table = 'width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"';
  if (x.url && x.main) return '<table ' + table + ' style="margin:4px 0 28px"><tr><td align="center" bgcolor="#B4532A" style="border-radius:10px"><a href="' + html_(x.url) +
    '" style="display:block;padding:16px 20px;color:#FFFFFF;font-size:17px;font-weight:bold;text-decoration:none">' + html_(x.text) + '</a></td></tr></table>';
  if (x.url && x.text === x.url) return '<table ' + table + ' style="margin:0 0 16px"><tr><td align="center" bgcolor="#F6F1E9" style="border-radius:10px;padding:16px"><a href="' + html_(x.url) +
    '" style="color:#1E1A16;font-size:17px;font-weight:bold;word-break:break-word">' + html_(x.text) + '</a></td></tr></table>';
  if (x.url) return '<p style="margin:0 0 24px"><a href="' + html_(x.url) + '" style="color:#A3441D;font-weight:bold">' + html_(x.text) + '</a></p>';
  if (x.pay) return '<table ' + table + ' bgcolor="#F6F1E9" style="margin:4px 0 20px;border-radius:14px"><tr><td style="padding:24px 24px 8px"><div style="font-size:15px;color:#6B6158">' + html_(x.pay[0][0]) +
    '</div><div style="font-size:44px;line-height:1.15;font-weight:bold;color:#1E1A16">' + html_(x.pay[0][1]) + '</div></td></tr><tr><td style="padding:0 24px 16px">' + rows_html_(x.pay.slice(1)) + '</td></tr></table>';
  if (x.rows) return '<div style="margin:36px 0 4px;font-family:Georgia,serif;font-size:22px;color:#1E1A16">' + html_(x.title) + '</div><div style="margin:0 0 28px">' + rows_html_(x.rows) + '</div>';
  return '<p style="margin:0 0 16px">' + html_(x) + '</p>';
}

function rows_html_(rows) {
  return '<table width="100%" cellpadding="0" cellspacing="0" border="0">' + rows.map(p => '<tr><td valign="top" style="padding:10px 16px 10px 0;border-top:1px solid #E6DCCD;font-size:15px;color:#6B6158;white-space:nowrap">' + html_(p[0]) +
    '</td><td valign="top" align="right" style="padding:10px 0;border-top:1px solid #E6DCCD;font-size:15px;font-weight:bold;color:#1E1A16;word-break:break-word">' + html_(p[1]) + '</td></tr>').join('') + '</table>';
}

function page_html_(lines, look) {
  const art = SITE_ROOT.replace(/w\/$/, '') + 'email/', home = 'https://theguestlistcoph.com', stage = look && Object.keys(LOOK).filter(k => LOOK[k] === look)[0];
  const row = (style, inner) => '<tr><td style="' + style + '">' + inner + '</td></tr>';
  const link = (url, text) => '<a href="' + url + '" style="color:#6B6158">' + text + '</a>';
  const steps = look && '<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>' + STEPS.map((name, i) => {
    const on = i < look.step;
    return '<td width="33%" valign="top" style="padding:0 ' + (i < 2 ? 6 : 0) + 'px 0 0"><div style="height:5px;line-height:5px;font-size:0;border-radius:3px;background:' + (on ? '#B4532A' : '#E6DCCD') + '">&nbsp;</div>' +
      '<div style="padding-top:8px;font-size:13px;line-height:1.3;color:' + (on ? '#1E1A16' : '#6B6158') + (i === look.step - 1 ? ';font-weight:bold' : '') + '">' + name + '</div></td>';
  }).join('') + '</tr></table>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head><body style="margin:0;padding:0;background:#F6F1E9">' +
    (look ? '<div style="display:none;max-height:0;overflow:hidden">' + look.peek + '</div>' : '') +
    '<table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" bgcolor="#F6F1E9"><tr><td align="center" style="padding:20px 8px 32px">' +
    '<table width="600" cellpadding="0" cellspacing="0" border="0" role="presentation" bgcolor="#FFFDF9" style="width:100%;max-width:600px;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#1E1A16;text-align:left">' +
    row('padding:20px 28px', '<a href="' + home + '" style="font-family:Georgia,serif;font-size:24px;color:#1E1A16;text-decoration:none"><img src="' + art + 'logo.png" width="146" height="30" alt="The Guestlist Co." style="display:block;border:0"></a>') +
    (look ? row('background:' + look.back + ';color:' + look.ink + ';font-family:Georgia,serif;font-size:34px;line-height:1.2;text-align:center', '<img src="' + art + stage + '.jpg" width="600" alt="' + look.alt + '" style="display:block;width:100%;height:auto;border:0">') +
      row('padding:24px 28px 0', steps) : '') +
    row('padding:28px 28px 16px', lines.map(line_html_).join('')) +
    '</table><table width="600" cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:100%;max-width:600px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6B6158;text-align:center">' +
    row('padding:24px 20px 0', link(home, 'Website') + ' &nbsp; ' + link('https://www.facebook.com/theguestlistco.studio', 'Facebook') + ' &nbsp; ' + link('https://www.instagram.com/theguestlistco.studio/', 'Instagram') + ' &nbsp; ' + link(TERMS, 'Terms') +
      (look ? '<br>You’re getting this because you sent us an order. Questions? Just reply to this email.' : '')) +
    '</table></td></tr></table></body></html>';
}

// a note to yourself; if it can't go out, the "Emails sent" column still has the reason
function tell_(subject, v, what, ss) {
  const hand = String(v['Still to make'] || '').split('\n').filter(Boolean);
  try {
    post_(STUDIO, subject, [v['Couple'] + ', ' + (v['Package'] || 'no package') + ', total ' + peso_(Number(v['Total']) || 0) + '. ' + v['Client'],
      what.charAt(0).toUpperCase() + what.slice(1) + (/[.!?]$/.test(what) ? '' : '.'), hand.length && 'Still to do by hand: ' + hand.join('; ') + '.', { url: ss.getUrl(), text: 'Open the Orders Sheet' }].filter(Boolean));
  } catch (err) { console.warn(err.message); }
}
