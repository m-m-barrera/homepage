import { ICONS } from '../../../site-builder/icons.mjs';
import { ENGINE } from '../../../site-builder/couple.js';
import { page } from '../../../site-builder/extras.mjs';
import { notice } from '../../../site-builder/render.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// /w/sample/pay shows the page with a picture that can't be scanned. With the key from the sample emails it has the real QR
const SAMPLE = { status: 'due', couple: 'Miguel & Andrea', order: 'GC-1001', label: 'Total to pay', amount: '₱999',
  qr: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="#fff" d="M0 0h100v100H0z"/><path fill="none" stroke="#1E1A16" stroke-width="4" d="M12 12h20v20H12zM68 12h20v20H68zM12 68h20v20H12z"/><text x="50" y="54" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12">SAMPLE</text></svg>') };

// Where a client pays: the amount and the payment QR. The QR stays in the Orders Sheet's Settings tab, never in this repo,
// and Google gives it only for the right key while something is due.
export async function onRequestGet({ params, request }) {
  const slug = String(params.slug).toLowerCase(), k = new URL(request.url).searchParams.get('k') || '';
  let d;
  if (slug === 'sample' && !k) d = SAMPLE;
  else if (!/^[a-z0-9-]{1,60}$/.test(slug) || !/^[0-9a-f]{20}$/.test(k)) d = { status: 'closed' };
  else try {
    const r = await fetch(`${ENGINE}?action=pay&site=${slug}&k=${k}`, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    d = JSON.parse(await r.text());
  } catch (e) { return page(notice('One moment', 'This page is taking a while to open. Please refresh it.'), 503); }
  if (d.status === 'paid') return page(notice('Already paid', 'Salamat! We have your payment, so there’s nothing left to send.'));
  if (d.status === 'nothing') return page(notice('Nothing to pay here', 'If you were about to pay, please reply to our email and we’ll help you.'));
  if (d.status === 'ask') return page(notice('Please message us to pay', 'Reply to our email or message us, and we’ll send you the payment details.'));
  if (d.status !== 'due' || (d !== SAMPLE && !/^data:image\/png;base64,[\w+/=]+$/.test(d.qr))) return page(notice('Please use the full link', 'Open the exact payment link we sent you, or reply to our email and we’ll help you.'), 404);
  return page(html(d));
}

// "I've paid": passes the screenshot or the reference number to the order engine, which emails it to us. Nothing is kept here.
const reply = (o, status) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
export async function onRequestPost({ params, request }) {
  const url = new URL(request.url), slug = String(params.slug).toLowerCase(), k = url.searchParams.get('k') || '';
  if (request.headers.get('Origin') !== url.origin) return reply({ error: 'origin' }, 403);
  if (!/^[a-z0-9-]{1,60}$/.test(slug) || !/^[0-9a-f]{20}$/.test(k)) return reply({ error: 'closed' }, 404);
  const text = Number(request.headers.get('Content-Length')) > 3e6 ? '' : await request.text();
  let o;
  try { if (text.length > 3e6) throw 0; o = JSON.parse(text); } catch (e) { return reply({ error: 'picture' }, 400); }
  const ref = String((o && o.ref) || '').slice(0, 60), picture = String((o && o.picture) || '');
  if (picture && !/^data:image\/jpeg;base64,\/9j\/[\w+/=]+$/.test(picture)) return reply({ error: 'picture' }, 400);
  if (!picture && ref.replace(/[^A-Za-z0-9]/g, '').length < 4) return reply({ error: 'empty' }, 400);
  try {
    const r = await fetch(ENGINE, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind: 'paid', site: slug, k, ref, picture }), redirect: 'follow', signal: AbortSignal.timeout(45000) });
    const a = JSON.parse(await r.text());
    return a.ok ? reply({ ok: true }, 200) : reply({ error: String(a.error || 'busy') }, 409);
  } catch (e) { return reply({ error: 'busy' }, 502); }
}

const html = d => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pay for ${esc(d.couple)} · The Guestlist Co.</title>
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#F6F1E9">
${ICONS}
<style>
*{box-sizing:border-box}
body{margin:0;background:#F6F1E9;color:#1E1A16;font:16px/1.5 -apple-system,system-ui,"Segoe UI",Roboto,Arial,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:420px;margin:0 auto;padding:20px 16px calc(32px + env(safe-area-inset-bottom))}
.card{background:#FFFDF9;border-radius:18px;padding:20px;text-align:center}
.who,.label,.to{margin:0;color:#6B6158;font-size:15px}
.who{margin-bottom:12px;font-family:Georgia,serif;font-size:18px;color:#1E1A16}
h1{margin:0;font-size:40px;line-height:1.15}
.to b{color:#1E1A16}
.any{margin:14px 0 0;font-weight:bold}
.qr{display:block;width:min(100%,250px);aspect-ratio:1;margin:12px auto;background:#fff;border-radius:10px}
button{display:block;width:100%;min-height:50px;border:0;border-radius:12px;background:#B4532A;color:#fff;font-family:inherit;font-size:17px;font-weight:bold;cursor:pointer}
button+button{margin-top:10px;background:none;border:1.5px solid #B4532A;color:#A3441D}
button:focus-visible{outline:3px solid #1E1A16;outline-offset:2px}
.said{min-height:24px;margin:8px 0 0;font-size:15px}
h2{margin:28px 0 8px;font:22px/1.3 Georgia,serif}
ol{margin:0;padding-left:22px}
li{margin-bottom:8px}
.note{color:#6B6158;font-size:15px}
.tip,.got{border-radius:12px;padding:12px 16px;margin:0 0 16px;font-size:15px}
.tip{background:#F5D77E}.got{background:#DDE6D0}
.paid{margin-top:28px;text-align:left}
.paid h2{margin:0 0 6px}.paid p{margin:0 0 14px;font-size:15px;color:#6B6158}
.pick{display:block;padding:14px;border:1.5px dashed #B4532A;border-radius:12px;text-align:center;color:#A3441D;font-weight:bold;cursor:pointer}
.pick:focus-within{outline:3px solid #1E1A16;outline-offset:2px}
.pick input{position:absolute;opacity:0;width:1px;height:1px}
.pick img{display:block;max-height:180px;max-width:100%;margin:0 auto 8px;border-radius:8px}
.ref{display:block;margin:16px 0;font-size:15px}
.ref input{display:block;width:100%;min-height:48px;margin-top:6px;padding:10px 12px;border:1px solid #8A7E72;border-radius:10px;background:#fff;color:#1E1A16;font-family:inherit;font-size:16px}
.paid button{margin:0}.paid button:disabled{opacity:.6}
[hidden]{display:none!important}
</style>
</head>
<body>
<main>
${d === SAMPLE ? '<p class="tip">This is a sample. Clients see the real payment QR here, and it saves by itself on Android and computers.</p>' : d.order === 'GC-SAMPLE' ? '<p class="tip">This is your own test page with your real QR. Please don’t share its link.</p>' : ''}
${d.sent ? `<p class="got"><b>We got your payment details</b> on ${esc(d.sent)}. We’re checking them and we’ll email you. You don’t need to pay again.</p>` : ''}
<div class="card">
<p class="who">${esc(d.couple)}</p>
<p class="label">${esc(d.label)}</p>
<h1>${esc(d.amount)}</h1>
<p class="to">to <b>The Guestlist Co.</b></p>
<p class="to">Order number <b>${esc(d.order)}</b></p>
<p class="any">Scan with GCash, Maya or any bank app</p>
<img class="qr" id="qr" src="${esc(d.qr)}" alt="Payment QR for The Guestlist Co.">
<button id="save">Save the QR</button>
<button id="copy">Copy the amount</button>
<p class="said" id="said" role="status"></p>
</div>
<h2>How to pay</h2>
<ol>
<li id="how">Save the QR. If it doesn’t save, take a screenshot of this page.</li>
<li>Open your bank app, GCash or Maya and choose to pay by QR. Upload the saved picture, or scan it from another screen.</li>
<li>Type the exact amount, ${esc(d.amount)}. Your app may show an account holder’s name with some letters hidden, and that’s us.</li>
<li>If your app has a space for a note, type <span style="white-space:nowrap">${esc(d.order)}</span>.</li>
<li>Tap “I’ve paid” below and send us your screenshot or reference number.</li>
</ol>
<p class="note">Your bank or e-wallet may charge its own transfer fee.</p>
<form class="card paid" id="paid">
<h2>I’ve paid</h2>
<p>Add your payment screenshot or type the reference number, so we know which payment is yours.</p>
<label class="pick"><img id="shot" alt="Your screenshot" hidden><span id="pickText">Choose your screenshot</span><input type="file" id="file" accept="image/*"></label>
<label class="ref">Reference number (if you have no screenshot)<input id="ref" maxlength="40" autocomplete="off" placeholder="On your receipt"></label>
<button id="send">Send</button>
<p class="said" id="told" role="status"></p>
<p class="note">Only we can see your screenshot, and we use it only to check your payment.</p>
</form>
<div class="card" id="done" tabindex="-1" hidden><h2>Got it, salamat!</h2><p>We’ll check your payment and email you when ${d.first ? 'it’s confirmed' : d.only ? 'everything is live' : 'your invitation is live'}. There’s nothing else to do, and you can close this page.</p><p class="note">Order number ${esc(d.order)}</p></div>
</main>
<script>
const $ = id => document.getElementById(id), say = t => { $('said').textContent = t; };
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(${JSON.stringify(d.amount.replace(/[^\d.]/g, ''))}); say('Amount copied.'); }
  catch (e) { say('Couldn’t copy. The amount is ${esc(d.amount)}.'); }
};
// iPhone and iPad: the share sheet has "Save Image", which puts it in Photos, where payment apps look, and it needs a tap.
// Everywhere else it's a download. Browsers inside Messenger and other apps can't save, so there it's press and hold.
const apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger/.test(navigator.userAgent);
const [head, text] = $('qr').src.split(','), real = head.includes('base64');
if (apple) { $('save').textContent = 'Save to Photos'; $('how').textContent = 'Tap “Save to Photos”, then “Save Image”. You can also press and hold the QR.'; }
if (inApp) { $('save').hidden = true; $('how').textContent = 'Press and hold the QR to save it, or take a screenshot of this page.'; }
async function save() {
  if (!real) return say('This is only a sample.');
  const file = new File([Uint8Array.from(atob(text), c => c.charCodeAt(0))], 'Guestlist-payment-QR.png', { type: 'image/png' });
  if (apple && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return say('Now open your bank app, GCash or Maya.'); } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'), url = URL.createObjectURL(file);
  a.href = url; a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  say('QR saved to your downloads. Can’t find it? Take a screenshot of this page.');
}
$('save').onclick = save;
const at = new URL(location.href);
if (at.searchParams.get('save')) { // from the email's "Save the QR": once, not again on a refresh
  at.searchParams.delete('save'); history.replaceState(null, '', at);
  if (real && !apple && !inApp) save();
  else if (apple && !inApp) say('Tap “Save to Photos”, then “Save Image”.');
}

// ---------- I've paid ----------
let picture = '';
const tell = t => { $('told').textContent = t; };
// smaller and always a JPG, so it sends fast on mobile data
async function shrink(file) {
  const url = URL.createObjectURL(file), img = new Image();
  try { img.src = url; await img.decode(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  for (const [most, q] of [[1800, .85], [1400, .75], [1000, .6]]) {
    const s = Math.min(1, most / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    const out = c.toDataURL('image/jpeg', q);
    if (out.length < 2e6) return out;
  }
  throw new Error('big');
}
$('file').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  tell(''); picture = ''; $('shot').hidden = true; $('pickText').textContent = 'Choose your screenshot';
  try { picture = await shrink(f); $('shot').src = picture; $('shot').hidden = false; $('pickText').textContent = 'Choose another'; }
  catch (x) { tell('We can’t open this picture. Please choose a JPG or PNG, or type the reference number.'); }
};
const WRONG = { empty: 'Please add your screenshot or type the reference number.', picture: 'We can’t open this picture. Please choose another, or type the reference number.',
  many: 'You’ve sent this a few times already, and we have it. We’ll email you soon.', paid: 'We already have your payment. Salamat!', closed: 'Please open the exact link we sent you.' };
$('paid').onsubmit = async e => {
  e.preventDefault();
  const ref = $('ref').value.trim();
  if (!picture && ref.replace(/[^A-Za-z0-9]/g, '').length < 4) return tell(WRONG.empty);
  $('send').disabled = true; $('send').textContent = 'Sending…'; tell('');
  let a = {};
  if (!real) a.ok = true; // the public sample sends nothing
  else try { a = await (await fetch(location.pathname + location.search, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref, picture }) })).json(); } catch (x) { /* told below */ }
  $('send').disabled = false; $('send').textContent = 'Send';
  if (!a.ok) return tell(WRONG[a.error] || 'It didn’t send. Please try again in a minute, or reply to our email with your screenshot.');
  $('paid').hidden = true; $('done').hidden = false; $('done').focus(); $('done').scrollIntoView({ block: 'center' });
};
</script>
</body>
</html>
`;
