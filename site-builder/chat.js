(function () {
  const C = window.RSVP_CONFIG;
  const query = new URLSearchParams(location.search);
  // samples keep answers in the visitor's own browser; ?live sends them to the Sheet
  const DEMO = !C.apiUrl || (C.demo && !query.has('live'));
  const $ = id => document.getElementById(id);
  const chat = $('chat'), footer = $('footer'), stage = $('r'), scene = $('scene'), app = $('app');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- opening scene ----------
  document.querySelectorAll('[data-photo]').forEach(el => { if (C.photo) el.style.backgroundImage = 'url("' + C.photo + '")'; });
  // the scenes are drawn for a 390 x 780 phone; scale them to the screen
  function fitScene() {
    const w = Math.min(document.documentElement.clientWidth, 480), h = window.innerHeight;
    const k = Math.max(.74, Math.min(w / 390, h / 780));
    const tall = Math.max(780, h / k);
    scene.style.width = w / k + 'px';
    scene.style.height = tall + 'px';
    scene.style.transform = 'scale(' + k + ')';
    stage.style.height = tall * k + 'px';
    document.querySelectorAll('[data-fit]').forEach(el => {   // long names shrink to stay on one line
      el.style.fontSize = '';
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
  function openChat() {
    stage.style.display = 'none'; app.hidden = false; scrollTo(0, 0);
    const b = $('coupleName');
    for (let s = 22; s > 14 && b.scrollWidth > b.clientWidth; s--) b.style.fontSize = s + 'px';
    if (!started) { started = true; run(); }
  }
  $('go').onclick = () => { stage.className = 'open'; setTimeout(() => $('rsvp').focus({ preventScroll: true }), reduce ? 0 : 2300); };
  $('again').onclick = () => { stage.className = 'closed'; };
  $('rsvp').onclick = openChat;
  $('back').onclick = () => { app.hidden = true; stage.style.display = ''; fitScene(); };

  // ---------- header ----------
  $('coupleName').textContent = C.couple;
  $('status').textContent = '● Online · getting married ' + C.shortDate;
  if (C.photo) $('avatar').style.backgroundImage = 'url("' + C.photo + '")';
  else $('avatar').textContent = C.monogram;
  if (DEMO && C.demoGuests.length) {
    $('demoBar').hidden = false;
    $('demoBar').textContent = (C.preview ? 'Preview: replies aren’t saved yet. Try the name ' : 'Sample. Try the name ') + C.demoGuests.map(g => g.name).join(', ').replace(/, ([^,]*)$/, ' or $1') + '.';
  }

  const DEMO_KEY = 'rsvp-demo-' + location.pathname + '-';

  // ---------- state ----------
  const S = { guest: null, attending: null, count: 0, song: '', mobile: '', email: '', message: '' };

  // ---------- chat helpers ----------
  const wait = (ms) => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const scroll = () => chat.scrollTo({ top: chat.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });

  function bubble(text, who) {
    const p = document.createElement('p');
    p.className = 'msg ' + who;
    p.textContent = text;            // textContent: guest input is never treated as HTML
    chat.appendChild(p); scroll();
  }
  async function say(text, ms) {
    const t = document.createElement('div');
    t.className = 'typing'; t.innerHTML = '<span></span><span></span><span></span>';
    t.setAttribute('aria-label', C.couple + ' is typing');
    chat.appendChild(t); scroll();
    await wait(ms || 700 + Math.min(text.length * 12, 900));
    t.remove(); bubble(text, 'them');
  }
  function me(text) { bubble(text, 'me'); }

  function chips(options) {
    return new Promise(resolve => {
      footer.innerHTML = '';
      const box = document.createElement('div'); box.className = 'chips';
      options.forEach(o => {
        const b = document.createElement('button');
        b.className = 'chip'; b.type = 'button'; b.textContent = o.label;
        b.onclick = () => { footer.innerHTML = ''; me(o.say || o.label); resolve(o.value); };
        box.appendChild(b);
      });
      footer.appendChild(box); scroll();   // the buttons take room, so keep the last message in view
    });
  }

  function ask(placeholder, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      footer.innerHTML = '';
      const f = document.createElement('form'); f.className = 'compose';
      const input = document.createElement(opts.long ? 'textarea' : 'input');
      if (opts.long) input.rows = 2; else input.type = opts.type || 'text';
      if (opts.inputmode) input.inputMode = opts.inputmode;
      input.placeholder = placeholder; input.maxLength = opts.max || 300;
      input.setAttribute('aria-label', placeholder);
      if (opts.autocomplete) input.autocomplete = opts.autocomplete;
      const send = document.createElement('button');
      send.className = 'send'; send.type = 'submit'; send.setAttribute('aria-label', 'Send');
      send.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
      f.appendChild(input); f.appendChild(send); footer.appendChild(f);
      if (opts.skip) {
        const s = document.createElement('p'); s.className = 'hint';
        const a = document.createElement('button'); a.type = 'button'; a.className = 'chip'; a.textContent = opts.skip;
        a.onclick = () => { footer.innerHTML = ''; me(opts.skip); resolve(''); };
        s.appendChild(a); footer.appendChild(s);
      }
      f.onsubmit = (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (!v) { input.focus(); return; }
        footer.innerHTML = ''; me(v); resolve(v);
      };
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    });
  }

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

  async function askMobile() {
    await say('What’s the best number to reach you on the day, in case plans change? We’ll only use it for wedding updates.');
    while (true) {
      const v = await ask('09XX XXX XXXX', { type: 'tel', inputmode: 'tel', autocomplete: 'tel', skip: 'Skip', max: 20 });
      if (!v) return '';
      const m = cleanMobile(v);
      if (m) return m;
      await say('Hmm, that number looks incomplete. Try 09XX XXX XXXX, or start with + and your country code if you’re abroad.');
    }
  }
  async function askEmail() {
    await say('And your email, for the full invitation and updates?');
    while (true) {
      const v = await ask('name@email.com', { type: 'email', inputmode: 'email', autocomplete: 'email', skip: 'Skip', max: 120 });
      if (!v) return '';
      if (okEmail(v)) return v;
      await say('That email doesn’t look quite right. Can you check it?');
    }
  }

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

  // ---------- the conversation ----------
  async function findMe() {
    // personal link: ?to=Tita%20Lorna skips the name question
    const to = (query.get('to') || '').trim().slice(0, 80);
    if (to) {
      try {
        const res = await searchGuest(to);
        if (res.found) { S.guest = res.guest; return res.existing || null; }
      } catch (e) { /* fall through and ask for the name */ }
    }
    await say('First, what’s your name as written on your invitation?', 600);
    while (true) {
      const name = await ask('Type your full name', { autocomplete: 'name', max: 80 });
      let res;
      try { res = await searchGuest(name); }
      catch (e) { await say('Hmm, my connection dropped. Can you send that again?'); continue; }
      if (res.ambiguous) { await say('A few guests share that name. Can you type your full name, first and last?'); continue; }
      if (!res.found) { await say('I can’t find that name on our list yet. Try it exactly as it’s written on your invitation.'); continue; }
      S.guest = res.guest;
      return res.existing || null;
    }
  }

  async function run() {
    await say('Hi! It’s ' + C.couple + ' here.', 500);
    await say('We’re getting married on ' + C.dateText + (C.atVenue ? ' at ' : ' in ') + C.place + ', and we’d love for you to be there. Please reply by ' + C.rsvpBy + '.');
    const existing = await findMe();
    const g = S.guest;
    const words = g.name.split(' ');
    const first = words.slice(0, /^(tita|tito|ninong|ninang|lola|lolo|ate|kuya|mr|mrs|ms|dr|atty|engr|fr|sr)\.?$/i.test(words[0]) ? 2 : 1).join(' '); // "Tita Lorna", not "Tita"
    const party = /\bfamily$/i.test(g.party) && !/^(the|our|your)\b/i.test(g.party) ? 'the ' + g.party : g.party;

    if (existing) {
      await say('Hi ' + first + '! You already replied: ' + (existing.attending === 'Yes'
        ? 'coming, party of ' + existing.count + '.' : 'not able to come.'));
      const upd = await chips([{ label: 'Update my answer', value: true }, { label: 'That’s still right', value: false }]);
      if (!upd) return finish(existing.attending === 'Yes');
    } else {
      await say('Hi ' + first + '! We’ve saved ' + g.seats + (g.seats === 1 ? ' seat' : ' seats') + ' for ' + party + '.');
    }

    return answer();
  }

  async function answer() {
    const g = S.guest;
    await say('Can you make it?');
    S.attending = await chips([
      { label: 'Wouldn’t miss it!', value: true },
      { label: 'Sadly, I can’t', value: false, say: 'Sadly, I can’t make it.' }
    ]);

    if (S.attending) {
      if (g.seats > 1) {
        await say('Yay! How many of you are coming?');
        const opts = [];
        for (let n = 1; n <= g.seats; n++) opts.push({ label: n === 1 ? 'Just me' : n + ' of us', value: n });
        S.count = await chips(opts);
      } else {
        S.count = 1;
        await say('Yay! We can’t wait to see you.');
      }
      await say('What music gets you on the dance floor?');
      S.song = await chips(C.songChoices.map(s => ({ label: s, value: s })));
      if (C.askMobile) S.mobile = await askMobile();
      if (C.askEmail) S.email = await askEmail();
      await say('Anything you’d like to tell us? A wish, a dietary need, anything.');
    } else {
      S.count = 0;
      await say('We’ll miss you! Want to leave us a message?');
    }
    S.message = await ask('Write a message…', { long: true, skip: 'Skip', max: 500 });

    return submit();
  }

  async function submit() {
    const g = S.guest;
    const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<span></span><span></span><span></span>';
    chat.appendChild(t); scroll();
    try {
      const res = await saveRsvp({ id: g.id, name: g.name, attending: S.attending ? 'Yes' : 'No', count: S.count, song: S.song, mobile: S.mobile, email: S.email, message: S.message });
      t.remove();
      if (!res.ok) throw new Error(res.error || 'save');
    } catch (e) {
      t.remove();
      await say('Oh no, that didn’t go through. Please try again in a moment.');
      const again = await chips([{ label: 'Try again', value: true }]);
      if (again) return submit();
    }
    finish(S.attending);
  }

  async function finish(attending) {
    if (attending) {
      await say('You’re all set! See you on ' + C.dateText + '!');
      if (C.details.length) await say(C.details.join('\n'));
      if (APPLE) {
        const i = document.createElement('a');
        i.className = 'msg them cal'; i.href = appleCalendarLink(); i.textContent = 'Add to Apple Calendar →';
        chat.appendChild(i);
      }
      const a = document.createElement('a');
      a.className = 'msg them cal'; a.href = calendarLink(); a.target = '_blank'; a.rel = 'noopener';
      a.textContent = APPLE ? 'Add to Google Calendar →' : 'Add it to your calendar →';
      chat.appendChild(a); scroll();
      if (C.giftsUrl) {
        const g = a.cloneNode(); g.href = C.giftsUrl; g.textContent = 'See our gift registry →';
        chat.appendChild(g); scroll();
      }
    } else {
      await say('Thank you for letting us know. You’ll be in our hearts on the day.');
    }
    const restart = await chips([{ label: 'Change my answer', value: true }]);
    if (restart) { S.song = S.mobile = S.email = S.message = ''; return answer(); }
  }

})();
