/**
 * "Guestlist > Payment QR" in the Orders Sheet: pick the QR picture, check the name it reads, Save.
 *
 * This is its own small script inside the Orders Sheet (Extensions > Apps Script), apart from the order engine, so only people
 * who can edit the Sheet can use it, and asking for its permission never stops an order. It writes one cell: "Payment QR" in Settings.
 * The picture is checked and shrunk in the browser. It's refused unless it's a QR Ph code that still reads the same afterwards.
 *
 * @OnlyCurrentDoc
 */
const ROW = 'Payment QR';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Guestlist').addItem('Payment QR', 'paymentQr').addToUi();
}

function paymentQr() {
  const at = find_(), now = at.row ? at.sheet.getRange(at.row, 2).getDisplayValue() : '';
  const data = { now: good_(now) ? now : '', name: at.name };
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(PAGE.replace('"DATA"', () => JSON.stringify(data).replace(/</g, '\\u003c'))).setWidth(420).setHeight(560), 'Payment QR');
}

function find_() {
  const sheet = SpreadsheetApp.getActive().getSheetByName('Settings'), rows = sheet.getDataRange().getDisplayValues();
  const named = rows.filter(r => r[0] === 'GCash name')[0];
  return { sheet: sheet, row: rows.map(r => r[0]).indexOf(ROW) + 1, name: named ? named[1] : '' };
}
function good_(s) { return s.length < 50000 && /^data:image\/png;base64,iVBOR[\w+\/=]+$/.test(s); }

// called by the window's buttons; a blank removes the QR, and clients get the GCash number again
function saveQr(picture) {
  picture = String(picture || '');
  if (picture && !good_(picture)) throw new Error('That picture can’t be used.');
  const at = find_(), r = at.row || at.sheet.getLastRow() + 1;
  at.sheet.getRange(r, 1).setValue(ROW).setFontWeight('bold');
  at.sheet.getRange(r, 2).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP).setNumberFormat('@').setValue(picture);
  at.sheet.setRowHeight(r, 21);
  SpreadsheetApp.flush();
  // tells you every time, so a change you didn't make can't go unnoticed
  MailApp.sendEmail('theguestlistco.studio@gmail.com', picture ? 'Your payment QR was changed' : 'Your payment QR was removed',
    (picture ? 'A new payment QR was saved in your Orders Sheet. Clients now see it when they pay.' : 'The payment QR was removed from your Orders Sheet. Clients now get your GCash number.') +
    '\n\nIf this was you, there’s nothing to do. If it wasn’t, open Guestlist > Payment QR and check it right away, then change the password of your business Gmail.\n\n' + SpreadsheetApp.getActive().getUrl());
  return at.sheet.getRange(r, 2).getDisplayValue() === picture;
}

const PAGE = String.raw`<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;padding:4px;font:15px/1.45 Arial,sans-serif;color:#1E1A16}
p{margin:0 0 12px}
button,.pick{display:block;width:100%;padding:13px;border-radius:10px;border:1.5px solid #B4532A;background:#fff;color:#A3441D;font:bold 15px Arial,sans-serif;text-align:center;cursor:pointer;margin-top:10px}
.main{background:#B4532A;color:#fff}
button:disabled{opacity:.5;cursor:default}
.pick:focus-within,button:focus-visible{outline:3px solid #1E1A16;outline-offset:2px}
input{position:absolute;opacity:0;width:1px;height:1px}
img{display:block;width:230px;height:230px;margin:0 auto 10px;border:1px solid #E6DCCD;border-radius:10px}
.read{text-align:center}.read b{font-size:18px}
#say{min-height:22px;margin:12px 0 0}.bad{color:#A3261B}.ok{color:#2F6B3A;font-weight:bold}
</style></head><body>
<p id="top"></p>
<img id="pic" alt="Payment QR" hidden>
<p class="read" id="read" hidden></p>
<button class="main" id="save" hidden>Save this QR</button>
<label class="pick" id="pick"><span id="picktext">Choose your QR picture</span><input type="file" id="file" accept="image/*"></label>
<button id="remove" hidden>Remove the QR</button>
<p id="say" role="status"></p>
<script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js" integrity="sha384-b5Ya4Bq3qCyz39m2ISh+4DxjAIljdeFwK/BsXLuj9gugaNwAcj/ia15fxNZL9Nlx" crossorigin="anonymous"></script>
<script>
const D = "DATA", $ = id => document.getElementById(id);
const say = (t, c) => { $('say').textContent = t; $('say').className = c || ''; };
let ready = '';

// "0002" + 2 characters, "0102"...: the parts of a payment QR
function parts(s) { const o = {}; let i = 0; while (i < s.length) { const n = +s.slice(i + 2, i + 4); if (!(n >= 0) || i + 4 + n > s.length) return null; o[s.slice(i, i + 2)] = s.slice(i + 4, i + 4 + n); i += 4 + n; } return o; }
function sum(s) { let c = 0xffff; for (const b of new TextEncoder().encode(s)) { c ^= b << 8; for (let k = 0; k < 8; k++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xffff; } return c.toString(16).toUpperCase().padStart(4, '0'); }
function payment(text) {
  const p = parts(text);
  if (!p || p['00'] !== '01' || p['58'] !== 'PH' || !(p['27'] || p['28']) || sum(text.slice(0, -4)) !== text.slice(-4).toUpperCase()) return null;
  const to = parts(p['27'] || p['28']) || {};
  return { name: p['59'] || '', bank: /^GXCH/.test(to['01'] || '') ? 'GCash' : /^PAPH/.test(to['01'] || '') ? 'Maya' : '', amount: p['54'], once: p['01'] === '12' };
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); return [c, x]; }
const read = (x, w, h) => jsQR(x.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });

// cuts the QR out of the screenshot with a white edge, without redrawing it, and makes the file small enough for the Sheet
function cut(img, at, k, text) {
  const l = at.location, q = [l.topLeftCorner, l.topRightCorner, l.bottomLeftCorner, l.bottomRightCorner];
  const xs = q.map(p => p.x / k), ys = q.map(p => p.y / k), left = Math.min(...xs), top = Math.min(...ys), w = Math.max(...xs) - left, h = Math.max(...ys) - top;
  if (Math.abs(q[0].y - q[1].y) / k > w * .02 || Math.abs(q[0].x - q[2].x) / k > w * .02 || Math.abs(w - h) > w * .04) return 'tilted';
  for (const size of [760, 640, 520, 420]) {
    const edge = Math.round(size * .07), pad = w * .004, [c, x] = canvas(size, size);
    x.imageSmoothingQuality = 'high';
    x.drawImage(img, left - pad, top - pad, w + 2 * pad, h + 2 * pad, edge, edge, size - 2 * edge, size - 2 * edge);
    const d = x.getImageData(0, 0, size, size), a = d.data;
    for (let i = 0; i < a.length; i += 4) { // flat colours: black, white and the logo's, so the file stays small
      const hi = Math.max(a[i], a[i + 1], a[i + 2]), lo = Math.min(a[i], a[i + 1], a[i + 2]);
      if (hi - lo < 40) a[i] = a[i + 1] = a[i + 2] = hi + lo > 255 ? 255 : 0;
      else for (let j = 0; j < 3; j++) a[i + j] = Math.round(a[i + j] / 85) * 85;
    }
    x.putImageData(d, 0, 0);
    const url = c.toDataURL('image/png'), again = read(x, size, size);
    const [, y] = canvas(220, 220); y.drawImage(c, 0, 0, 220, 220); // the size in the emails
    const small = read(y, 220, 220);
    if (url.length < 45000 && again && again.data === text && small && small.data === text) return { url };
  }
  return 'unclear';
}

async function use(file) {
  ready = ''; $('save').hidden = true; $('read').hidden = true; $('pic').hidden = true;
  if (!window.jsQR) return say('The QR reader didn’t load. Check your internet, then close this window and open it again.', 'bad');
  let img;
  try { img = await createImageBitmap(file); } catch (e) { return say('This file isn’t a picture I can open. Please choose a JPG or PNG.', 'bad'); }
  let at = null, k = 1;
  for (const most of [1600, 1000, 700]) {
    k = Math.min(1, most / Math.max(img.width, img.height));
    const w = Math.round(img.width * k), h = Math.round(img.height * k), [, x] = canvas(w, h);
    x.drawImage(img, 0, 0, w, h);
    at = read(x, w, h);
    if (at) break;
  }
  if (!at) return say('I can’t find a QR in this picture. Please use the one saved from your GCash or bank app.', 'bad');
  const p = payment(at.data);
  if (!p) return say('This QR isn’t for payments. Please use the one saved from your GCash or bank app.', 'bad');
  if (p.once || p.amount) return say('This QR is for one payment or a fixed amount. Please save one with no amount.', 'bad');
  const out = cut(img, at, k, at.data);
  if (out === 'tilted') return say('This looks like a photo of a QR. Please use the picture saved from the app itself.', 'bad');
  if (!out.url) return say('This picture isn’t clear enough. Please save the QR from the app again.', 'bad');
  ready = out.url;
  $('pic').src = ready; $('pic').hidden = false;
  $('read').textContent = 'This QR pays '; const b = document.createElement('b'); b.textContent = p.name || '(no name)'; $('read').append(b, p.bank ? ' on ' + p.bank : ''); $('read').hidden = false;
  $('save').hidden = false; $('pick').className = 'pick'; $('picktext').textContent = 'Choose another picture';
  say('Is this name yours? Then click Save.');
}
function send(value, done) {
  document.querySelectorAll('button').forEach(b => b.disabled = true); $('file').disabled = true; say('Saving…');
  const end = () => { document.querySelectorAll('button').forEach(b => b.disabled = false); $('file').disabled = false; };
  google.script.run.withSuccessHandler(ok => { end(); ok ? done() : say('It didn’t save. Please try again.', 'bad'); })
    .withFailureHandler(e => { end(); say('It didn’t save: ' + e.message, 'bad'); }).saveQr(value);
}
function show() {
  $('top').textContent = D.now ? 'Clients see this QR when they have something to pay, with the name ' + (D.name || 'in Settings') + '.' : 'Clients get your GCash number for now. Choose the QR picture saved from your GCash or bank app to use it instead.';
  $('pic').hidden = !D.now; if (D.now) $('pic').src = D.now;
  $('remove').hidden = !D.now; $('read').hidden = $('save').hidden = true;
  $('picktext').textContent = D.now ? 'Replace it with another picture' : 'Choose your QR picture';
  $('pick').className = D.now ? 'pick' : 'pick main';
}
$('file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) use(f).catch(() => say('Something went wrong with this picture. Please try another.', 'bad')); };
$('save').onclick = () => send(ready, () => { D.now = ready; show(); say('Saved. Clients now get this QR.', 'ok'); });
$('remove').onclick = () => { if ($('remove').dataset.sure) { $('remove').dataset.sure = ''; $('remove').textContent = 'Remove the QR'; send('', () => { D.now = ''; show(); say('Removed. Clients get your GCash number again.', 'ok'); }); } else { $('remove').dataset.sure = '1'; $('remove').textContent = 'Click again to remove it'; } };
show();
</script></body></html>`;
