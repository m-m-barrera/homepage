import { ENGINE } from '../../../site-builder/couple.js';
import { page } from '../../../site-builder/extras.mjs';
import { notice } from '../../../site-builder/render.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// /w/sample/pay shows the page with a picture that can't be scanned
const SAMPLE = { status: 'due', couple: 'Miguel & Andrea', label: 'Total to pay', amount: '₱1,299',
  qr: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="#fff" d="M0 0h100v100H0z"/><path fill="none" stroke="#1E1A16" stroke-width="4" d="M12 12h20v20H12zM68 12h20v20H68zM12 68h20v20H12z"/><text x="50" y="54" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12">SAMPLE</text></svg>') };

// Where a client pays: the amount and the payment QR. The QR stays in the Orders Sheet's Settings tab, never in this repo,
// and Google gives it only for the right key while something is due.
export async function onRequestGet({ params, request }) {
  const slug = String(params.slug).toLowerCase(), k = new URL(request.url).searchParams.get('k') || '';
  let d;
  if (slug === 'sample') d = SAMPLE;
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

const html = d => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pay for ${esc(d.couple)} · The Guestlist Co.</title>
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#F6F1E9">
<style>
*{box-sizing:border-box}
body{margin:0;background:#F6F1E9;color:#1E1A16;font:16px/1.5 -apple-system,system-ui,"Segoe UI",Roboto,Arial,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:420px;margin:0 auto;padding:20px 16px calc(32px + env(safe-area-inset-bottom))}
.card{background:#FFFDF9;border-radius:18px;padding:20px;text-align:center}
.who,.label,.to{margin:0;color:#6B6158;font-size:15px}
.who{margin-bottom:12px;font-family:Georgia,serif;font-size:18px;color:#1E1A16}
h1{margin:0;font-size:40px;line-height:1.15}
.to b{color:#1E1A16}
.qr{display:block;width:min(100%,250px);aspect-ratio:1;margin:12px auto;background:#fff;border-radius:10px}
button{display:block;width:100%;min-height:50px;border:0;border-radius:12px;background:#B4532A;color:#fff;font-family:inherit;font-size:17px;font-weight:bold;cursor:pointer}
button+button{margin-top:10px;background:none;border:1.5px solid #B4532A;color:#A3441D}
button:focus-visible{outline:3px solid #1E1A16;outline-offset:2px}
.said{min-height:24px;margin:8px 0 0;font-size:15px}
h2{margin:28px 0 8px;font:22px/1.3 Georgia,serif}
ol{margin:0;padding-left:22px}
li{margin-bottom:8px}
.note{color:#6B6158;font-size:15px}
</style>
</head>
<body>
<main>
<div class="card">
<p class="who">${esc(d.couple)}</p>
<p class="label">${esc(d.label)}</p>
<h1>${esc(d.amount)}</h1>
<p class="to">to <b>The Guestlist Co.</b></p>
<img class="qr" id="qr" src="${esc(d.qr)}" alt="Payment QR for The Guestlist Co.">
<button id="save">Save the QR</button>
<button id="copy">Copy the amount</button>
<p class="said" id="said" role="status"></p>
</div>
<h2>How to pay</h2>
<ol>
<li>Save the QR, or take a screenshot of this page.</li>
<li>Open your bank app, GCash or Maya and choose to pay by QR. Upload the saved picture, or scan it from another screen.</li>
<li>Type the exact amount, ${esc(d.amount)}. Your app may show an account holder’s name with some letters hidden, and that’s us.</li>
<li>Reply to our email with a screenshot of your payment.</li>
</ol>
<p class="note">Your bank or e-wallet may charge its own transfer fee.</p>
</main>
<script>
const $ = id => document.getElementById(id), say = t => { $('said').textContent = t; };
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(${JSON.stringify(d.amount.replace(/[^\d.]/g, ''))}); say('Amount copied.'); }
  catch (e) { say('Couldn’t copy. The amount is ${esc(d.amount)}.'); }
};
// phones: the share sheet has "Save Image", which puts it in Photos, where payment apps look. Elsewhere: a download.
$('save').onclick = async () => {
  const [head, text] = $('qr').src.split(',');
  if (!head.includes('base64')) return say('This is only a sample.');
  const file = new File([Uint8Array.from(atob(text), c => c.charCodeAt(0))], 'Guestlist-payment-QR.png', { type: 'image/png' });
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return say('Choose “Save Image” to keep it in Photos.'); } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'), url = URL.createObjectURL(file);
  a.href = url; a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  say('Not in your photos? Take a screenshot of this page instead.');
};
</script>
</body>
</html>
`;
