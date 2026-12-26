// The part every RSVP shares: the opening scene, finding a guest, saving a reply and the calendar links.
// bundle.mjs puts it in front of chat.js or form.js, and wraps both in one function.
  const C = window.RSVP_CONFIG;
  const query = new URLSearchParams(location.search);
  // samples keep answers in the visitor's own browser; ?live sends them to the Sheet
  const DEMO = !C.apiUrl || (C.demo && !query.has('live'));
  const $ = id => document.getElementById(id);
  const stage = $('r'), scene = $('scene'), app = $('app');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- opening scene ----------
  document.querySelectorAll('[data-photo]').forEach(el => { if (C.photo) el.style.backgroundImage = 'url("' + C.photo + '")'; });
  // the scenes are drawn for a 390 x 780 phone; scale them to the screen
  function fitScene() {
    if (!stage) return;   // an RSVP style can open without a scene
    const w = Math.min(document.documentElement.clientWidth, 480), h = window.innerHeight;
    const k = Math.max(.74, Math.min(w / 390, h / 780));
    const tall = Math.max(780, h / k);
    scene.style.width = w / k + 'px';
    scene.style.height = tall + 'px';
    scene.style.transform = 'scale(' + k + ')';
    stage.style.height = tall * k + 'px';
    document.querySelectorAll('[data-fit]').forEach(el => {   // long names shrink to stay on one line
      el.style.fontSize = el.dataset.fit || (el.dataset.fit = el.style.fontSize);   // back to the size the design asks for
      const box = getComputedStyle(el.parentElement), range = document.createRange();
      range.selectNodeContents(el);
      const max = Math.min(el.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight), w / k - 32);
      const need = range.getBoundingClientRect().width / k;
      if (need > max) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * max / need) + 'px';
    });
  }
  fitScene();
  addEventListener('resize', fitScene);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitScene);

  let started = false;
  // the page's own part (chat.js or form.js) has opened() and run()
  function openApp() {
    if (stage) stage.style.display = 'none';
    app.hidden = false; scrollTo(0, 0); placeDisc();
    opened();
    if (!started) { started = true; run(); }
  }
  if (stage) {
    $('go').onclick = () => { stage.className = 'open'; setTimeout(() => $('rsvp').focus({ preventScroll: true }), reduce ? 0 : 2300); };
    $('again').onclick = () => { stage.className = 'closed'; };
    $('rsvp').onclick = openApp;
    $('back').onclick = () => { app.hidden = true; placeDisc(); closed(); stage.style.display = ''; fitScene(); };
  } else addEventListener('DOMContentLoaded', openApp);

  if (DEMO && C.demoGuests.length) {
    $('demoBar').hidden = false;
    $('demoBar').textContent = (C.preview ? 'Preview: replies aren’t saved yet. Try the name ' : 'Sample. Try the name ') + C.demoGuests.map(g => g.name).join(', ').replace(/, ([^,]*)$/, ' or $1') + '.';
  }

  // ---------- the couple's song ----------
  // The record (a link to Spotify) stays at the lower right, above whatever is at the bottom of the screen.
  function placeDisc() {
    const foot = $('footer');
    document.body.classList.toggle('replying', !app.hidden);
    document.body.style.setProperty('--low', app.hidden ? '86px' : (foot ? foot.offsetHeight + 12 : 18) + 'px');
  }
  if (C.song) {
    placeDisc();
    if ($('footer')) new ResizeObserver(placeDisc).observe($('footer'));   // the chat's buttons can take one row or three
    // in a card or ticket, it steps aside while a guest types
    else for (const e of ['focusin', 'focusout']) app.addEventListener(e, x => document.body.classList.toggle('typingnow', e === 'focusin' && x.target.matches('input, textarea')));
  }

  // ---------- our own piano music ----------
  // Phones block sound until a tap, so it fades in at the guest's first one. Once they pause it, it stays paused.
  // Web Audio, because an iPhone in silent mode then stays silent, and the volume can be set.
  if (C.piano) {
    const disc = $('disc'), box = disc.parentElement;
    let audio = null, gain, on = false;
    const music = async want => {
      on = want;
      disc.setAttribute('aria-pressed', on);
      box.classList.toggle('playing', on);
      try {
        if (!audio) {
          if (!on) return;
          audio = new (window.AudioContext || window.webkitAudioContext)();
          gain = audio.createGain(); gain.gain.value = 0; gain.connect(audio.destination);
          const file = await (await fetch(C.piano)).arrayBuffer();
          const sound = audio.createBufferSource();
          sound.buffer = await new Promise((ok, no) => audio.decodeAudioData(file, ok, no));
          sound.loop = true; sound.connect(gain); sound.start();
          gain.gain.setValueAtTime(0, audio.currentTime); gain.gain.linearRampToValueAtTime(.6, audio.currentTime + 2.5);
        }
        await (on ? audio.resume() : audio.suspend());
      } catch (e) { on = false; audio = null; disc.setAttribute('aria-pressed', false); box.classList.remove('playing'); }
    };
    const first = e => { if (!e.target.closest('.disc, .ownsong')) music(true); };
    document.addEventListener('click', first, { once: true, capture: true });
    disc.onclick = () => { document.removeEventListener('click', first, true); music(!on); };
    document.querySelectorAll('.ownsong').forEach(a => a.addEventListener('click', () => { document.removeEventListener('click', first, true); if (on) music(false); }));
    document.addEventListener('visibilitychange', () => { if (audio && on) document.hidden ? audio.suspend() : audio.resume(); });
  }

  const DEMO_KEY = 'rsvp-demo-' + location.pathname + '-';

  const wait = (ms) => new Promise(r => setTimeout(r, reduce ? 0 : ms));

  // iPhone, iPad and Mac can add the date straight to Apple Calendar
  const APPLE = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  function appleCalendarLink() {
    const k = C.calendar;
    return '/calendar?' + new URLSearchParams({ title: k.title, start: k.start, end: k.end, location: k.location });
  }
  function calendarLink() {
    const k = C.calendar;
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(k.title)
      + '&dates=' + k.start + '/' + k.end
      + '&location=' + encodeURIComponent(k.location);
  }

  // ---------- backend (Google Apps Script) ----------
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

  // 09XX XXX XXXX, +63 9XX…, 639XX…, or any +country number for guests abroad
  function cleanMobile(v) {
    const d = v.replace(/[\s\-().]/g, '');
    if (/^09\d{9}$/.test(d)) return d;
    if (/^\+?639\d{9}$/.test(d)) return '0' + d.replace(/^\+?63/, '');
    if (/^\+\d{8,15}$/.test(d)) return d;
    return null;
  }
  const okEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  // "Tita Lorna", not "Tita"
  function firstName(name) {
    const words = name.split(' ');
    return words.slice(0, /^(tita|tito|ninong|ninang|lola|lolo|ate|kuya|mr|mrs|ms|dr|atty|engr|fr|sr)\.?$/i.test(words[0]) ? 2 : 1).join(' ');
  }

  // ["Beef", "Chicken", "Beef"] → "2 Beef, 1 Chicken"
  const countMeals = list => [...new Set(list)].map(m => list.filter(x => x === m).length + ' ' + m).join(', ');

  async function searchGuest(name) {
    if (DEMO) {
      const q = norm(name).split(' ');
      let hits = C.demoGuests.filter(g => q.every(w => norm(g.name).split(' ').includes(w)));
      const exact = hits.filter(g => norm(g.name) === q.join(' '));
      if (exact.length) hits = exact;
      if (hits.length > 1) return { ambiguous: true };
      if (!hits.length) return { found: false };
      const saved = JSON.parse(localStorage.getItem(DEMO_KEY + hits[0].id) || 'null');
      return { found: true, guest: hits[0], existing: saved };
    }
    const r = await fetch(C.apiUrl + '?action=search&site=' + encodeURIComponent(C.site || '') + '&name=' + encodeURIComponent(name));
    if (!r.ok) throw new Error('network');
    return r.json();
  }

  async function saveRsvp(payload) {
    if (DEMO) {
      await wait(600);
      localStorage.setItem(DEMO_KEY + payload.id, JSON.stringify(payload));
      return { ok: true };
    }
    // text/plain keeps this a "simple" request, which Apps Script accepts without CORS preflight
    const r = await fetch(C.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ site: C.site || '' }, payload)) });
    if (!r.ok) throw new Error('network');
    return r.json();
  }
