// Small helpers shared by the pages.
export const K = window.KIT;
export const $ = (s, el = document) => el.querySelector(s);
export function make(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (k in el && k !== 'list') el[k] = v; else el.setAttribute(k, v);
  el.append(...kids.filter(k => k != null && k !== false)); return el;
}
// Some designs are a whole collection: every service has its own idea, in kit/set-<name>.js. The list is COLLECTIONS in site-builder/extras.mjs.
// Without one, or if it doesn't load, a page uses the shared look.
let loading;
export const collection = () => loading ||= K.set ? import(`./set-${K.set}.js`).catch(e => { console.error(e); return null; }) : Promise.resolve(null);
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const key = new URLSearchParams(location.search).get('k') || '';

export async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const r = await fetch(K.base + '/api/' + path, { method, body, headers: { 'X-Key': key, ...headers } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || 'busy'), { code: d.error || 'busy' });
  return d;
}

const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
// the photo wall's key is made from the couple's first key, so their page can print it. After a new private link, K.wall
// holds it, hidden with the new key (sealed_ in Engine.gs), so QR codes that are already printed still work
export async function guestKey() {
  if (K.sample) return 'sample';
  if (!K.wall) return (await hex('guest:' + key)).slice(0, 20);
  const pad = await hex('wall:' + key);
  return [...K.wall].map((c, i) => (parseInt(c, 16) ^ parseInt(pad[i], 16)).toString(16)).join('');
}

// makes a photo smaller on the phone; this also removes its location and camera details
export async function shrink(file, most, quality) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) {
    const url = URL.createObjectURL(file);
    try { img = new Image(); img.src = url; await img.decode(); } catch (e2) { throw Object.assign(new Error('photo'), { code: 'photo' }); } finally { setTimeout(() => URL.revokeObjectURL(url), 5000); }
  }
  const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height, k = Math.min(1, most / Math.max(w0, h0));
  const c = make('canvas', { width: Math.max(1, Math.round(w0 * k)), height: Math.max(1, Math.round(h0 * k)) }), x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', quality));
  if (!blob) throw Object.assign(new Error('photo'), { code: 'photo' });
  return { blob, w: c.width, h: c.height, canvas: c };
}

export function save(blob, name) {
  const a = make('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export const fileName = what => (K.couple + ' ' + what).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

export async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const t = make('textarea', { value: text }); document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok;
  }
}

// ---------- zip, without squeezing (photos are already small) ----------
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function zip(files) {
  const parts = [], index = []; let at = 0;
  for (const { name, bytes } of files) {
    const n = new TextEncoder().encode(name), c = crc(bytes);
    const head = (size, sig) => { const v = new DataView(new ArrayBuffer(size)); v.setUint32(0, sig, true); return v; };
    const common = (v, o) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 8, 0x5821, true); v.setUint32(o + 10, c, true); v.setUint32(o + 14, bytes.length, true); v.setUint32(o + 18, bytes.length, true); v.setUint16(o + 22, n.length, true); };
    const l = head(30, 0x04034b50); common(l, 4);
    const d = head(46, 0x02014b50); d.setUint16(4, 20, true); common(d, 6); d.setUint32(42, at, true);
    parts.push(l, n, bytes); index.push(d, n); at += 30 + n.length + bytes.length;
  }
  const size = index.reduce((t, b) => t + b.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, at, true);
  return new Blob([...parts, ...index, e], { type: 'application/zip' });
}
