// The save-the-date and thank-you videos. They're drawn and saved on this device, so wedding photos are never uploaded.
import { Muxer, ArrayBufferTarget } from './vendor/mp4-muxer.mjs';
import { K, make } from './lib.js';
import { corner, ground, drift, words, lines, fontsReady, dark, ease, clamp } from './art.js';
import { stamp } from './print.js';

export const W = 1080, H = 1920, FPS = 30;
const P = K.colours, accent = dark(P.bg) ? P.mono : P.accent;
const C = W / 2;

// 0 → 1 → 0 across a scene, so words fade in and out
const show = (t, from, to, d = .6) => Math.min(ease((t - from) / d), 1 - clamp((t - to + d) / d));
function line(x, text, t, from, to, o) {
  const a = show(t, from, to); if (a <= 0) return;
  words(x, text, { cx: C, max: W * .82, family: P.body, colour: P.ink, ...o, y: o.y + (1 - ease((t - from) / .9)) * 40, alpha: a });
}
function names(x, t, from, to, y, size, colour = accent) {
  const o = { size, family: P.display, colour };
  if (!K.second) return line(x, K.first, t, from, to, { ...o, y: y + size });
  line(x, K.first, t, from, to, { ...o, y }); line(x, '&', t, from + .25, to, { ...o, y: y + size * .66, size: size * .44, colour: colour === accent ? P.mono : colour }); line(x, K.second, t, from + .45, to, { ...o, y: y + size * 1.55 });
}
function frame(x, t, grow = 1) {
  ground(x, P, W, H); drift(x, K.design, P, W, H, t, grow);
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b], i) => corner(x, K.design, P, clamp((t - i * .12) / 1.8), a * W, b * H, 480, a, b, Math.sin(t * .9 + i) * .012));
}
function cover(x, img, zoom, alpha, box = [0, 0, W, H]) {
  const [bx, by, bw, bh] = box, w = img.width, h = img.height, k = Math.max(bw / w, bh / h) * zoom;
  x.save(); x.globalAlpha = alpha; x.beginPath(); x.rect(bx, by, bw, bh); x.clip();
  x.drawImage(img, bx + (bw - w * k) / 2, by + (bh - h * k) * .42, w * k, h * k); x.restore();
}

export function saveTheDate(photo) {
  return {
    seconds: 15, music: 15, draw(x, t) {
      frame(x, t);
      line(x, 'Please', t, .5, 3.4, { y: 800, size: 60, colour: P.mute });
      line(x, 'Save the Date', t, .8, 3.4, { y: 980, size: 170, family: P.display, colour: accent });
      if (photo) {
        const a = show(t, 3.3, 7.8, .8);
        if (a > 0) {
          cover(x, photo, 1.04 + (t - 3.3) * .018, a);
          const g = x.createLinearGradient(0, H * .5, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.72)');
          x.globalAlpha = a; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
          names(x, t, 3.8, 7.8, 1430, 150, '#FFFFFF');
        }
      } else names(x, t, 3.6, 7.8, 830, 190);
      line(x, 'are getting married on', t, 8, 11.8, { y: 780, size: 54, colour: P.mute });
      line(x, K.day, t, 8.2, 11.8, { y: 900, size: 70 });
      line(x, K.dateLong, t, 8.4, 11.8, { y: 1030, size: 120, family: P.display, colour: accent });
      line(x, K.place, t, 8.8, 11.8, { y: 1140, size: 58 });
      names(x, t, 12, 16, 760, 130);
      line(x, K.dateLong, t, 12.4, 16, { y: 1080, size: 60 });
      line(x, 'Formal invitation to follow', t, 12.7, 16, { y: 1180, size: 50, colour: P.mute });
      if (t > 14.5) { x.globalAlpha = clamp((t - 14.5) / .5) * .9; x.fillStyle = P.bg; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    }
  };
}

export const LEAST = 6, MOST = 20;
export function thankYou(photos, message) {
  const seconds = photos.length < 10 ? 30 : photos.length < 15 ? 45 : 60, start = 4.4, end = 6.4, each = (seconds - start - end) / photos.length;
  return {
    seconds, music: seconds, draw(x, t) {
      const last = seconds - end;
      if (t < start + 1 || t > last - .8) frame(x, t < start + 1 ? t : t - last + 2); else ground(x, P, W, H);
      line(x, 'Maraming salamat', t, .5, start, { y: 800, size: 140, family: P.display, colour: accent });
      line(x, 'for celebrating with us', t, .9, start, { y: 910, size: 58, colour: P.mute });
      photos.forEach((img, i) => {
        const from = start + i * each, to = from + each, a = Math.min(ease((t - from + .35) / .7), 1 - clamp((t - to - (i < photos.length - 1 ? .35 : 0)) / .5));
        if (a <= 0 || t < from - .35) return;
        const z = 1.03 + (t - from) * .015;
        if (img.height >= img.width * 1.15) return cover(x, img, z, a);
        // wide photos sit in a frame, so nobody is cut off
        const w = 960, h = Math.min(1300, w * img.height / img.width), y = (H - h) / 2;
        x.globalAlpha = a; ground(x, P, W, H); x.globalAlpha = a;
        corner(x, K.design, P, 1, 0, 0, 420, 0, 0); x.globalAlpha = a; corner(x, K.design, P, 1, W, H, 420, 1, 1);
        x.globalAlpha = a; x.fillStyle = '#FFFFFF'; x.fillRect(C - w / 2 - 20, y - 20, w + 40, h + 40); x.globalAlpha = 1;
        cover(x, img, z, a, [C - w / 2, y, w, h]);
      });
      const size = 62, text = lines(x, message, size, P.body, W * .74);
      const top = 960 - (text.length * size * 1.4 + 300) / 2;
      text.forEach((l, i) => line(x, l, t, last + .5 + i * .15, seconds + 1, { y: top + size + i * size * 1.4, size }));
      line(x, K.couple, t, last + 1.2, seconds + 1, { y: top + text.length * size * 1.4 + 190, size: 130, family: P.display, colour: accent });
      line(x, K.dateLong, t, last + 1.5, seconds + 1, { y: top + text.length * size * 1.4 + 280, size: 48, colour: P.mute });
      if (t > seconds - .6) { x.globalAlpha = clamp((t - seconds + .6) / .6) * .9; x.fillStyle = P.bg; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    }
  };
}

// plays the video on the page, with its music
export function player(canvas, button) {
  let film, sound, on = false, started = 0;
  const x = canvas.getContext('2d'); canvas.width = W / 2; canvas.height = H / 2;
  const paint = t => { x.setTransform(.5, 0, 0, .5, 0, 0); film.draw(x, t); stamp(x, W, H); };
  const stop = () => { on = false; sound?.pause(); button.textContent = 'Play'; };
  const step = () => { if (!on) return; const t = (performance.now() - started) / 1000; if (t >= film.seconds) { stop(); return paint(poster()); } paint(t); requestAnimationFrame(step); };
  const poster = () => film.seconds === 15 ? 6 : 2.6;
  button.onclick = () => { if (on) return stop(); if (!film) return; on = true; started = performance.now(); button.textContent = 'Stop'; sound = new Audio(`/kit/music-${film.music}.aac`); sound.play().catch(() => {}); step(); };
  return { async set(f) { stop(); film = f; await fontsReady(P); paint(poster()); }, stop };
}

async function codec() {
  if (!('VideoEncoder' in window)) return null;
  for (const c of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.42001f']) {
    const cfg = { codec: c, width: W, height: H, bitrate: 8e6, framerate: FPS };
    try { if ((await VideoEncoder.isConfigSupported(cfg)).supported) return cfg; } catch (e) { /* try the next one */ }
  }
  return null;
}
export const canSave = async () => !!await codec();

export async function mp4(film, progress) {
  const cfg = await codec(); if (!cfg) throw Object.assign(new Error('codec'), { code: 'codec' });
  await fontsReady(P);
  const target = new ArrayBufferTarget();
  const mux = new Muxer({ target, video: { codec: 'avc', width: W, height: H, frameRate: FPS }, audio: { codec: 'aac', sampleRate: 44100, numberOfChannels: 2 }, fastStart: 'in-memory' });
  let bad; const enc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => { bad = e; } });
  enc.configure(cfg);
  const c = make('canvas', { width: W, height: H }), x = c.getContext('2d', { alpha: false }), total = film.seconds * FPS;
  for (let i = 0; i < total; i++) {
    if (bad) throw bad;
    x.setTransform(1, 0, 0, 1, 0, 0); film.draw(x, i / FPS); stamp(x, W, H);
    const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    enc.encode(f, { keyFrame: i % 60 === 0 }); f.close();
    if (i % 5 === 0 || enc.encodeQueueSize > 6) { progress?.(i / total); do await new Promise(r => setTimeout(r)); while (enc.encodeQueueSize > 6 && !bad); }
  }
  await enc.flush(); enc.close(); if (bad) throw bad;
  // the music is already in the right format, so its frames go straight in
  const r = await fetch(`/kit/music-${film.music}.aac`); if (!r.ok) throw new Error('music');
  const b = new Uint8Array(await r.arrayBuffer()), long = 1024 / 44100 * 1e6;
  for (let i = 0, n = 0; i + 7 < b.length; n++) {
    const size = (b[i + 3] & 3) << 11 | b[i + 4] << 3 | b[i + 5] >> 5, head = b[i + 1] & 1 ? 7 : 9;
    if (size < head || (n + 1) * long > film.seconds * 1e6) break;
    mux.addAudioChunkRaw(b.slice(i + head, i + size), 'key', Math.round(n * long), Math.round(long), n ? undefined : { decoderConfig: { codec: 'mp4a.40.2', sampleRate: 44100, numberOfChannels: 2, description: new Uint8Array([0x12, 0x10]) } });
    i += size;
  }
  mux.finalize(); progress?.(1);
  return new Blob([target.buffer], { type: 'video/mp4' });
}
