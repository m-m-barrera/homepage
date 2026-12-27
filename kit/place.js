// "Move or zoom": the client drags their photo inside the same shape it has on their invitation.
// We keep { x, y, z }: x and y work like CSS background-position in percent, and z is the zoom. The zoom is cut into the saved
// picture (crop) and x and y travel with it, which looks the same in every shape: the invitation, the RSVP chat and the videos.
import { make, wait } from './lib.js';

export const MOST = 2.5;   // more than this looks blurry
const START = { x: 50, y: 22, z: 1 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function readAt(s) {
  const n = String(s || '').split(',').map(Number);
  return n.length === 3 && n.every(Number.isFinite) ? { x: n[0], y: n[1], z: n[2] } : null;
}

// the zoomed part of a canvas, in the photo's own shape
export function crop(c, at) {
  if (!at || at.z <= 1) return c;
  const w = Math.round(c.width / at.z), h = Math.round(c.height / at.z), out = make('canvas', { width: w, height: h });
  out.getContext('2d').drawImage(c, (c.width - w) * at.x / 100, (c.height - h) * at.y / 100, w, h, 0, 0, w, h);
  return out;
}

// The shape of the photo on this client's invitation, measured on the real page. If that fails, a tall one.
export async function frameOf(K, shown) {
  const tall = { w: 4, h: 5, r: '14px' };
  if (!shown) return tall;
  const q = new URLSearchParams(K.sample ? location.search : ''); if (K.sample) q.set('mine', '1');
  const f = make('iframe', { src: K.base + '?' + q, tabIndex: -1, ariaHidden: 'true', style: 'position:fixed;left:-2000px;top:0;width:390px;height:780px;border:0' });
  try {
    const loaded = new Promise(r => { f.onload = r; });
    document.body.append(f);
    await Promise.race([loaded, wait(8000)]);
    const el = [...f.contentDocument.querySelectorAll('[data-photo]')].find(e => e.offsetWidth > 40 && e.offsetHeight > 40);
    if (el) return { w: el.offsetWidth, h: el.offsetHeight, r: f.contentWindow.getComputedStyle(el).borderRadius, real: el.offsetWidth };
    return K.photoOn.chat && !K.photoOn.opening ? { w: 1, h: 1, r: '50%' } : tall;
  } catch (e) { return tall; } finally { f.remove(); }
}

// Opens the window. Gives the new { x, y, z }, null for where we'd put it, or undefined if they closed it.
export function place(photo, at, shape, chat) {
  const p = { ...(at || START) }, k = Math.min(280 / shape.w, 330 / shape.h, Math.max(1, 220 / shape.w)), W = Math.round(shape.w * k), H = Math.round(shape.h * k);
  // corners given in px grow with the frame
  const r = shape.real ? shape.r.replace(/([\d.]+)px/g, (_, n) => n * k + 'px') : shape.r;
  const frame = make('div', { className: 'frame', tabIndex: 0, role: 'group', ariaLabel: 'Your photo. Use the arrow keys to move it, and plus or minus to zoom.', style: `width:${W}px;height:${H}px;border-radius:${r}` });
  const round = chat && shape.r !== '50%' && make('div', { className: 'round' });
  const zoom = make('input', { type: 'range', id: 'zoom', min: 1, max: MOST, step: .01 }), hint = make('p', { className: 'note', role: 'status' });
  const scaled = (w, h) => { const s = Math.max(w / photo.width, h / photo.height) * p.z; return [photo.width * s, photo.height * s]; };
  const draw = () => {
    for (const [el, w, h] of [[frame, W, H], round && [round, 64, 64]].filter(Boolean)) el.style.backgroundSize = scaled(w, h).map(v => v + 'px').join(' '), el.style.backgroundPosition = `${p.x}% ${p.y}%`;
    zoom.value = p.z;
    const [w, h] = scaled(W, H), side = w - W > 3, up = h - H > 3;
    hint.textContent = side && up ? 'Drag to move it.' : side ? 'Drag it sideways. Zoom in to move it up or down too.' : up ? 'Drag it up or down. Zoom in to move it sideways too.' : 'Zoom in first, then drag to move it.';
  };
  // dx, dy in pixels of the frame
  const shift = (dx, dy) => { const [w, h] = scaled(W, H); if (w - W > 1) p.x = clamp(p.x - dx / (w - W) * 100, 0, 100); if (h - H > 1) p.y = clamp(p.y - dy / (h - H) * 100, 0, 100); };
  // zooms around the middle of the frame, so what they're looking at stays there
  const zoomTo = z => {
    const mid = () => { const [w, h] = scaled(W, H); return [((w - W) * p.x / 100 + W / 2) / w, ((h - H) * p.y / 100 + H / 2) / h]; }, [mx, my] = mid();
    p.z = clamp(z, 1, MOST);
    const [w, h] = scaled(W, H);
    if (w - W > 1) p.x = clamp((mx * w - W / 2) / (w - W) * 100, 0, 100);
    if (h - H > 1) p.y = clamp((my * h - H / 2) / (h - H) * 100, 0, 100);
  };
  const down = new Map(), gap = () => { const [a, b] = [...down.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  frame.onpointerdown = e => { e.preventDefault(); frame.focus({ preventScroll: true }); frame.setPointerCapture(e.pointerId); down.set(e.pointerId, { x: e.clientX, y: e.clientY }); };
  frame.onpointermove = e => {
    const was = down.get(e.pointerId); if (!was) return;
    const two = down.size === 2, before = two && gap();
    down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    shift((e.clientX - was.x) / down.size, (e.clientY - was.y) / down.size);   // with two fingers, each one moves it half
    if (two && before > 10) zoomTo(p.z * gap() / before);
    draw();
  };
  frame.onpointerup = frame.onpointercancel = e => down.delete(e.pointerId);
  frame.addEventListener('wheel', e => { e.preventDefault(); zoomTo(p.z * Math.exp(-e.deltaY / 500)); draw(); }, { passive: false });
  frame.onkeydown = e => {
    const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
    if (step) shift(...step); else if (e.key === '+' || e.key === '=') zoomTo(p.z + .1); else if (e.key === '-') zoomTo(p.z - .1); else return;
    e.preventDefault(); draw();
  };
  zoom.oninput = () => { zoomTo(+zoom.value); draw(); };
  return new Promise(done => {
    let out;
    const tap = (text, f, className = '') => make('button', { type: 'button', textContent: text, onclick: f, className });
    const d = make('dialog', { className: 'place', ariaLabel: 'Move or zoom your photo' }, make('h2', { textContent: 'Move or zoom' }), hint,
      make('div', { className: 'frames' }, frame, round && make('figure', {}, round, 'In the RSVP chat')),
      make('label', { htmlFor: 'zoom', textContent: 'Zoom' }), zoom,
      make('div', { className: 'row' }, tap('Save', () => { const x = Math.round(p.x), y = Math.round(p.y), z = Math.round(p.z * 100) / 100; out = x === START.x && y === START.y && z === 1 ? null : { x, y, z }; d.close(); }, 'main'), tap('Cancel', () => d.close()), tap('Start again', () => { Object.assign(p, START); draw(); }, 'quiet')));
    d.onclose = () => { d.remove(); URL.revokeObjectURL(url); done(out); };
    let url = '';
    photo.toBlob(b => { url = URL.createObjectURL(b); for (const el of [frame, round]) if (el) el.style.backgroundImage = `url("${url}")`; draw(); document.body.append(d); d.showModal(); }, 'image/jpeg', .9);
  });
}
