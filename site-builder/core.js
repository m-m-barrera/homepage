// The part every RSVP shares: the opening scene, finding a guest, saving a reply and the calendar links.
// bundle.mjs puts it in front of chat.js or form.js, and wraps both in one function.
  const C = window.RSVP_CONFIG;
  const query = new URLSearchParams(location.search);
  // samples keep answers in the visitor's own browser; ?live sends them to the Sheet
  const DEMO = !C.apiUrl || (C.demo && !query.has('live'));
  const $ = id => document.getElementById(id);
  const stage = $('r'), scene = $('scene'), app = $('app'), invite = $('invite');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wide = window.matchMedia('(min-width: 740px)');   // the same width as in invite.css

  // ---------- opening scene ----------
  if (C.photoAt) document.documentElement.style.setProperty('--at', C.photoAt);   // where the client moved their photo
  document.querySelectorAll('[data-photo]').forEach(el => { if (C.photo) el.style.backgroundImage = 'url("' + C.photo + '")'; });
  // the scenes are drawn for a 390 x 780 phone; scale them to the screen
  function fitScene() {
    if (!stage) return;   // an RSVP style can open without a scene
    const full = document.documentElement.clientWidth, broad = wide.matches && document.body.classList.contains('broad');   // the opening fills a computer's screen
    const w = broad ? full : Math.min(full, 480), h = window.innerHeight, bar = broad ? 68 : 0;   // bar: the menu across the top
    const k = Math.max(.74, Math.min(w / (broad ? 1000 : 390), (h - bar) / 780));
    scene.style.setProperty('--k', k);
    [...scene.children].forEach(el => {   // cards and lines that go from side to side on a phone stay in the middle of a wide screen
      const side = parseFloat(el.style.left);
      if (el.style.position !== 'absolute' || !(side >= 4 && side <= 40) || el.style.left !== el.style.right) return;
      if (!('margin' in el.dataset)) el.dataset.margin = el.style.marginInline;
      el.style.maxWidth = broad ? '700px' : ''; el.style.marginInline = broad ? 'auto' : el.dataset.margin;
    });
    const tall = Math.max(780, h / k);
    scene.style.width = w / k + 'px';
    scene.style.height = tall + 'px';
    scene.style.transform = 'scale(' + k + ')';
    stage.style.height = tall * k + 'px';
    document.querySelectorAll('[data-fit]').forEach(el => {   // long names shrink to stay on one line
      el.style.fontSize = el.dataset.fit || (el.dataset.fit = el.style.fontSize);   // back to the size the design asks for
      const box = getComputedStyle(el.parentElement), range = document.createRange();
      range.selectNodeContents(el);
      const max = broad ? el.getBoundingClientRect().width / k : Math.min(el.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight), w / k - 32);
      const need = range.getBoundingClientRect().width / k;
      if (need > max) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * max / need) + 'px';
    });
  }
  fitScene();
  addEventListener('resize', fitScene);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitScene);

  let started = false, place = 0, popup = false, envelope = '';   // place: how far down the invitation they were
  // the page's own part (chat.js or form.js) has opened() and run()
  function openApp() {
    place = scrollY;
    popup = !!(invite && $('footer') && wide.matches);   // the chat opens over a wide invitation; anything else takes the page
    document.body.classList.toggle('popup', popup);
    if (popup) { stage.inert = invite.inert = true; app.setAttribute('role', 'dialog'); app.setAttribute('aria-modal', 'true'); app.setAttribute('aria-label', 'RSVP'); }
    else { if (stage) stage.style.display = 'none'; if (invite) invite.style.display = 'none'; }
    if (invite && $('footer')) {   // a cross when it's a window, the envelope when it's a page
      envelope = envelope || $('back').innerHTML;
      $('back').innerHTML = popup ? envelope.replace(/<path.*<\/path>/, '<path d="M6 6l12 12M18 6L6 18"/>') : envelope;
      $('back').setAttribute('aria-label', popup ? 'Close' : 'Back to the invitation');
    }
    app.hidden = false; if (!popup) scrollTo(0, 0); placeSound();
    opened();
    if (!started) { started = true; run(); }
  }
  if (stage) {
    $('go').onclick = () => { stage.className = 'open'; setTimeout(() => $(invite ? 'down' : 'rsvp').focus({ preventScroll: true }), reduce ? 0 : 2300); };
    $('again').onclick = () => { scrollTo(0, 0); stage.className = 'closed'; };
    $('rsvp').onclick = openApp;
    const close = () => {
      app.hidden = true; placeSound(); closed();
      document.body.classList.remove('popup');
      if (invite) stage.inert = invite.inert = false;
      if (popup) { $('rsvp').focus({ preventScroll: true }); return; }
      stage.style.display = ''; fitScene();
      if (invite) { invite.style.display = ''; scrollTo(0, place); }
    };
    $('back').onclick = close;
    addEventListener('keydown', e => { if (e.key === 'Escape' && popup && !app.hidden) close(); });
    if (C.peek) stage.className = 'open';   // beside the form there's no need to open it each time
  } else addEventListener('DOMContentLoaded', openApp);

  // the design's corner art: the same drawings as on the printed cards
  if (C.art && invite) import(C.art).then(({ corner }) => {
    const day = document.body.classList.contains('is-day'), one = day ? C.colours.meInk : null;
    const tint = one && !C.plainArt && { ...C.colours, bg: C.colours.me, head: C.colours.me, them: C.colours.me, me: one, mono: one, accent: one, ink: one, line: one };   // on a coloured band the art is in shades of the band
    const drawArt = () => document.querySelectorAll('canvas.art').forEach(el => {
      const size = Math.round(el.clientWidth * Math.min(2, devicePixelRatio || 1));
      if (!size || el.width === size) return;
      el.width = el.height = size;
      const band = el.closest('.program,.reply');
      corner(el.getContext('2d'), C.design, band && tint ? tint : C.colours, 1, el.classList.contains('flip') ? size : 0, 0, size, el.classList.contains('flip'), false);
    });
    drawArt();
    addEventListener('resize', drawArt);
    $('go').addEventListener('click', () => requestAnimationFrame(drawArt));   // nothing has a size until the invitation opens
  }).catch(() => {});

  // the full invitation: the bar changes once they scroll, and each step of the program lights up as it comes into view
  if (invite) {
    const menu = document.querySelectorAll('.menu button'), top = id => $(id).getBoundingClientRect().top;
    const go = id => id === 'r' ? scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) : $(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    const moved = () => {
      document.body.classList.toggle('scrolled', scrollY > 40);
      const seen = [...menu].filter(b => b.offsetWidth && (b.dataset.to === 'r' || (scrollY > 39 && top(b.dataset.to === 'details' ? 'card' : b.dataset.to) < innerHeight * .5)));
      const now = seen.length ? seen[seen.length - 1].dataset.to : 'r';
      menu.forEach(b => b.dataset.to === now ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    };
    addEventListener('scroll', moved, { passive: true });
    addEventListener('resize', moved);
    moved();
    menu.forEach(b => { b.onclick = () => go(b.dataset.to); });
    $('down').onclick = () => go('card');

    // the countdown, in Philippine time wherever the guest is
    const count = $('count'), { day, time } = count.dataset, start = Date.parse(day + 'T' + (time || '00:00') + ':00+08:00');
    const tick = () => {
      const left = start - Date.now(), today = new Date(Date.now() + 288e5).toISOString().slice(0, 10), m = Math.ceil(left / 6e4);
      count.hidden = today > day;
      const nums = time ? [[Math.floor(m / 1440), 'day'], [Math.floor(m / 60) % 24, 'hour'], [m % 60, 'minute']] : [[Math.ceil(left / 864e5), 'day']];
      count.querySelector('.nums').hidden = left <= 0;
      if (left > 0) count.querySelectorAll('.nums span').forEach((el, i) => {
        const was = el.children[0].textContent;
        if (el.matches('.lit') && was !== String(nums[i][0])) { el.classList.remove('lit'); void el.offsetWidth; el.classList.add('lit'); }   // it moves again
        el.children[0].textContent = nums[i][0]; el.children[1].textContent = nums[i][1] + (nums[i][0] === 1 ? '' : 's');
      });
      count.querySelector('.after-nums').textContent = left > 0 ? 'until we celebrate together' : 'Today is the day!';
    };
    tick();
    setInterval(tick, 5000);

    const lit = new IntersectionObserver(all => all.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit'); lit.unobserve(e.target); } }), { rootMargin: '0px 0px -28% 0px' });
    invite.querySelectorAll('.program li, .over, section, .card').forEach(el => { if (!el.closest('.trail ol, .show ol')) lit.observe(el); });

    // the other parts move too, one after the other as they're reached (worlds/moves.mjs has each design's own way); see --g and --x below
    const parts = new IntersectionObserver(all => { let k = 0; all.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--k', k++); e.target.classList.add('lit'); parts.unobserve(e.target); } }); }, { rootMargin: '0px 0px -16% 0px', threshold: .2 });
    const lists = reduce ? [] : [...invite.querySelectorAll('.pairs, .photos')];
    if (!reduce) { invite.classList.add('moving'); invite.querySelectorAll('.nums span, .swatches li, .pairs li, .numbered li, .roles > div, .wear dl > div, .bit, .photos figure').forEach(el => parts.observe(el)); }

    // The design's world moves with the guest's own scrolling, never by itself and never holding the page:
    // --s goes from 0 to 1 down the whole invitation, --p from 0 to 1 while a .scrub part crosses the screen, and a rider follows the program's path.
    const scrubs = [...invite.querySelectorAll('.scrub')], way = invite.querySelector('.way');
    let stops = [], length = 0, tall = 0, due = false;
    const path = way && way.querySelector('.drawn'), rider = way && way.querySelector('b');
    const reach = y => {   // how much of the path is above this height
      let a = 0, b = length;
      for (let i = 0; i < 14; i++) { const m = (a + b) / 2; path.getPointAtLength(m).y < y ? a = m : b = m; }
      return b;
    };
    const drawWay = () => {
      if (!way || !way.offsetHeight) return;
      const box = way.getBoundingClientRect(), bend = +way.dataset.bend;
      tall = box.height;
      const narrow = innerWidth < 740;
      stops = [...way.nextElementSibling.children].map(li => {
        const m = li.querySelector('.mark').getBoundingClientRect(), words = li.querySelector('p').getBoundingClientRect().bottom - li.querySelector('time').getBoundingClientRect().top;
        return { li, x: m.left + m.width / 2 - box.left, y: m.top + m.height / 2 - box.top, run: narrow ? Math.max(0, words / 2 - 14) : 0 };   // on a phone the path runs straight down beside a long entry
      });
      const all = [{ x: box.width / 2, y: 0, run: 0 }, ...stops, { x: box.width / 2, y: tall, run: 0 }];
      const d = all.map((p, i) => {
        if (!i) return `M${p.x} ${p.y}`;
        const q = all[i - 1], from = q.y + q.run, to = p.y - p.run, k = (to - from) * .62;
        return `L${q.x} ${from}` + (bend ? `C${q.x} ${from + k} ${p.x} ${to - k} ${p.x} ${to}` : `L${p.x} ${to}`) + `L${p.x} ${p.y}`;
      }).join('');
      way.firstElementChild.querySelectorAll('path').forEach(el => el.setAttribute('d', d));
      length = path.getTotalLength();
      path.style.strokeDasharray = length;
    };
    const scrub = () => {
      due = false;
      if (!invite.offsetHeight) return;
      const h = innerHeight, whole = invite.getBoundingClientRect();
      invite.style.setProperty('--s', reduce ? 0 : Math.min(1, Math.max(0, -whole.top / (whole.height - h))).toFixed(4));
      scrubs.forEach(el => { const b = el.getBoundingClientRect(); if (b.bottom > -h && b.top < 2 * h) el.style.setProperty('--p', reduce ? .5 : Math.min(1, Math.max(0, (h - b.top) / (h + b.height))).toFixed(4)); });
      lists.forEach(el => {
        const b = el.getBoundingClientRect();
        if (b.bottom < -h || b.top > 2 * h) return;
        el.style.setProperty('--g', Math.min(1, Math.max(0, (h * .78 - b.top) / b.height)).toFixed(3));
        if (el.matches('.photos')) el.style.setProperty('--x', ((el.scrollLeft + (h - b.top) * .5) / 34).toFixed(3));
      });
      tell(h);
      if (!length) return;
      const y = reduce ? tall : Math.min(tall, Math.max(0, h * .58 - way.getBoundingClientRect().top)), at = reach(y), p = path.getPointAtLength(at), q = path.getPointAtLength(Math.min(length, at + 6));
      path.style.strokeDashoffset = length - at;
      rider.style.transform = `translate(${p.x}px,${p.y}px)`;
      rider.style.setProperty('--turn', at < length - 6 ? Math.round(Math.atan2(q.y - p.y, q.x - p.x) * 57.3) - 90 + 'deg' : '0deg');
      way.classList.toggle('going', y > 0 && y < tall);
      stops.forEach(s => s.li.classList.toggle('lit', s.y <= y + 1));
    };
    // the other ways to tell the program (worlds/programs.mjs): which entry they've reached, for the layout to use as it likes
    const walk = invite.querySelector('.show .walk'), entries = walk ? [...walk.querySelectorAll('li')] : [], reel = walk && walk.querySelector('.turn') && walk.querySelector('ol');
    const stage = walk && walk.querySelector('.stage'), set = (k, v) => walk.style.setProperty(k, v);
    const minutes = entries.map(li => {   // "2:00 PM" to minutes, for the clock's hands
      const m = /(\d{1,2})(?:[:.](\d\d))?\s*(am|pm|nn|mn)?/i.exec(li.querySelector('time').textContent);
      return m ? (m[1] % 12 + (/pm|nn/i.test(m[3] || '') ? 12 : 0)) * 60 + +(m[2] || 0) : null;
    });
    minutes.forEach((m, i) => { const before = i ? minutes[i - 1] : 0; if (m === null) minutes[i] = before; else while (minutes[i] < before) minutes[i] += 720; });   // a night that goes past 12 keeps turning forwards
    entries.forEach((li, i) => { li.style.setProperty('--hr', minutes[i] / 2); li.style.setProperty('--mn', minutes[i] * 6); });
    let on = -2;
    const tell = h => {
      if (!walk) return;
      const box = walk.getBoundingClientRect(), n = entries.length, line = h * (walk.closest('.k-doors,.k-tiles,.k-leaves,.k-lids,.k-slats') ? .8 : .62);   // what's behind a door must open while it's still easy to read
      if (box.bottom < -h || box.top > 2 * h) return;
      let at;
      if (reel) { const o = reel.getBoundingClientRect(), c = o.left + o.width / 2, w = entries[0].offsetWidth; at = (c - entries[0].getBoundingClientRect().left) / w - .5; }
      else if (stage) at = n < 2 ? 0 : -box.top / Math.max(1, box.height - stage.offsetHeight) * (n - 1);
      else {
        const mid = entries.map(li => box.top + down(li) + li.offsetHeight / 2);
        let k = mid.findIndex(y => y > line); if (k < 0) k = n;
        at = !k ? Math.max(-1, (line - mid[0]) / (entries[0].offsetHeight || 1)) : k === n ? n - 1 : k - 1 + (line - mid[k - 1]) / Math.max(1, mid[k] - mid[k - 1]);
      }
      if (reduce) at = Math.round(at);
      const now = stage || reel ? Math.min(n - 1, Math.max(0, Math.round(at))) : Math.floor(at + .001), a = Math.min(n - 1, Math.max(0, at)), k = Math.floor(a), t = minutes[k] + ((minutes[k + 1] ?? minutes[k]) - minutes[k]) * (a - k);
      set('--at', a.toFixed(3)); set('--p', n > 1 ? (a / (n - 1)).toFixed(3) : +(at >= 0)); set('--y', Math.min(box.height, Math.max(0, line - box.top)).toFixed(0) + 'px');
      set('--hr', (t / 2).toFixed(1)); set('--mn', (t * 6).toFixed(1));
      const fresh = now !== on; on = now;
      entries.forEach((li, i) => { li.classList.toggle('now', i === now); li.classList.toggle('lit', reduce || !!reel || i <= now); });
      const li = entries[Math.max(0, now)], mark = li.querySelector('.mark');
      set('--rx', across(mark) + mark.offsetWidth / 2 + 'px'); set('--ry', down(walk.querySelector('.pool') ? li : mark) + (walk.querySelector('.pool') ? li : mark).offsetHeight / 2 + 'px');
      const prop = walk.querySelector('.prop'); if (fresh && prop) { prop.classList.remove('hop'); void prop.offsetWidth; prop.classList.add('hop'); }
      if (reel) [now <= 0, now >= n - 1].forEach((end, i) => { walk.querySelectorAll('.turn button')[i].disabled = end; });
    };
    const from = side => el => { let v = 0; for (; el && el !== walk; el = el.offsetParent) v += el[side]; return v; }, down = from('offsetTop'), across = from('offsetLeft');
    if (reel) {
      reel.addEventListener('scroll', () => soon(), { passive: true });
      walk.querySelectorAll('.turn button').forEach((b, i) => b.addEventListener('click', () => reel.scrollBy({ left: (i ? 1 : -1) * entries[0].offsetWidth, behavior: reduce ? 'auto' : 'smooth' })));
    }
    const soon = () => { if (!due) { due = true; requestAnimationFrame(scrub); } };
    const again = () => { drawWay(); soon(); };
    addEventListener('scroll', soon, { passive: true });
    lists.forEach(el => el.addEventListener('scroll', () => soon(), { passive: true }));
    addEventListener('resize', again);
    new ResizeObserver(again).observe(invite);   // fonts, photos and opened questions change its height
  }

  if (DEMO && C.demoGuests.length) {
    $('demoBar').hidden = false;
    $('demoBar').textContent = (C.preview ? 'Preview: replies aren’t saved yet. Try the name ' : 'Sample. Try the name ') + C.demoGuests.map(g => g.name).join(', ').replace(/, ([^,]*)$/, ' or $1') + '.';
  }

  // ---------- where the music button sits ----------
  // Always at the top right: on the invitation, in the chat's header, or on the card or ticket. It takes the colours of each.
  function placeSound() {
    if (!C.music) return;
    const box = $('sound').parentElement;
    if (app.hidden) document.body.append(box);
    else if ($('footer')) $('back').before(box);
    else { app.append(box); app.style.setProperty('--under', $('demoBar').offsetHeight + 'px'); }
  }
  addEventListener('resize', placeSound);

  // ---------- our own music ----------
  // Phones block sound until a tap, so it fades in at the guest's first one. Once they pause it, it stays paused.
  // Web Audio, because an iPhone in silent mode then stays silent, and the volume can be set.
  if (C.music) {
    const button = $('sound'), box = button.parentElement;
    let audio = null, gain, on = false;
    const music = async want => {
      on = want;
      button.setAttribute('aria-pressed', on);
      box.classList.toggle('playing', on);
      try {
        if (!audio) {
          if (!on) return;
          audio = new (window.AudioContext || window.webkitAudioContext)();
          gain = audio.createGain(); gain.gain.value = 0; gain.connect(audio.destination);
          const file = await (await fetch(C.music)).arrayBuffer();
          const sound = audio.createBufferSource();
          sound.buffer = await new Promise((ok, no) => audio.decodeAudioData(file, ok, no)?.catch(() => {}));
          sound.loop = true; sound.connect(gain); sound.start();
          gain.gain.setValueAtTime(0, audio.currentTime); gain.gain.linearRampToValueAtTime(.6, audio.currentTime + 2.5);
        }
        await (on ? audio.resume() : audio.suspend());
      } catch (e) { on = false; audio = null; button.setAttribute('aria-pressed', false); box.classList.remove('playing'); }
    };
    const first = e => { if (!e.target.closest('.sound')) music(true); };
    document.addEventListener('click', first, { once: true, capture: true });
    button.onclick = () => { document.removeEventListener('click', first, true); music(!on); };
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

  // What to call a guest: "Tita Lorna", not "Tita"; "Ma. Theresa", not "Ma."; "Mrs. De Guzman", not "Mrs. De".
  // Couples and groups keep their whole name: "Mr. & Mrs. Renato Cruz", "The Santos Family", "Bea and friends".
  const TITLE = /^(tita|tito|tiya|tiyo|tiyang|tiyong|aunt|auntie|aunty|uncle|ninong|ninang|lola|lolo|nanay|tatay|mommy|daddy|mama|papa|ate|kuya|manong|manang|mr|mrs|ms|miss|dr|dra|atty|engr|arch|ar|hon|prof|judge|mayor|gov|capt|col|gen|coach|pastor|fr|sr|rev|msgr|bishop|sir|madam|ma)\.?$/i;
  const JOINER = /^(de|del|dela|delos|delas|dos|la|las|los|san|santa|sta|sto|santo|von|van)\.?$/i;
  function firstName(name) {
    const all = name.trim().replace(/\s+/g, ' ');
    if (/ (&|and|at|y) |^(the|ang) | (family|pamilya|household|team|group|dept\.?|department|friends|barkada|clan|class|office)$/i.test(all)) return all;
    const [last, given] = all.split(/, */);
    const from = given && !TITLE.test(last.split(' ')[0]) && !/^(jr|sr|i+|iv|md|cpa|rn|esq)\.?$/i.test(given) ? given : last;   // "Reyes, Juan" is Juan
    const words = from.split(' ');
    let i = 0;
    while (i < words.length - 1 && TITLE.test(words[i])) i++;
    while (i < words.length - 1 && JOINER.test(words[i])) i++;
    return words.slice(0, i + 1).join(' ');
  }

  // Who the seats are for: "the Dela Cruz family", or "you" when the group is only the client's own label (Friends, Family, Groom's side)
  const party = g => /\S (family|household|pamilya)$/i.test(g.party || '') && !/^(the|our|your) family$|['’]s family$/i.test(g.party) ? (/^the /i.test(g.party) ? '' : 'the ') + g.party : 'you';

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
