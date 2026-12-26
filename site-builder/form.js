// The RSVP as a card, ticket, menu… form.mjs makes the page; this moves through its four steps. core.js comes before this in the same function.
  const S = { guest: null, attending: null, count: 1, meals: [], song: '' };
  const each = (sel, f) => app.querySelectorAll(sel).forEach(f);
  let was = document.body.style.background;
  function opened() { document.body.style.background = C.page; document.documentElement.style.background = C.page; }
  function closed() { document.body.style.background = was; document.documentElement.style.background = ''; }
  const say = C.say;

  // {first} {n} {n|seat|seats}
  function put(text, more) {
    const g = S.guest || { name: '', party: '', seats: 1 };
    const v = Object.assign({ first: firstName(g.name), who: g.name, name: g.name, NAME: g.name.toUpperCase(), FIRST: firstName(g.name).toUpperCase(), n: S.count, seats: g.seats, party: party(g), meals: countMeals(S.meals) }, more);
    return text.replace(/\{(\w+)\|([^|{}]*(?:\{\w+\})?[^|{}]*)\|([^|{}]*(?:\{\w+\})?[^|{}]*)\}/g, (_, k, one, many) => Number(v[k]) === 1 ? one : many).replace(/\{(\w+)\}/g, (all, k) => k in v ? v[k] : all).replace(/Kita-kits/g, 'Kita\u2060-\u2060kits');   // keeps it on one line
  }
  function party(g) {
    return g.party && g.party !== g.name && g.party !== 'you' ? (/\bfamily$/i.test(g.party) && !/^(the|our|your)\b/i.test(g.party) ? 'the ' + g.party : g.party) : g.seats > 1 ? 'your group' : 'you';
  }

  function show(i) {
    each('.st', el => { el.hidden = el.dataset.step !== String(i); });
    app.dataset.at = i;
    each('[data-t]', el => { el.textContent = put(el.dataset.t); });
    each('[data-show]', el => { el.hidden = el.dataset.show !== (S.attending ? 'yes' : 'no'); });
    each('.dots i', (el, k) => { el.className = k <= i ? 'on' : ''; });
    if ($('stepNo')) $('stepNo').textContent = put(say.step, { i: i + 1 });
    each('.err', el => { el.textContent = ''; });
    if (i === 3) copies();
    scrollTo(0, 0);
  }
  // one wristband, receipt line… per guest or per meal
  function copies() {
    each('.copy', el => el.remove());
    each('template[data-each]', tpl => {
      const list = tpl.dataset.each === 'meal' ? [...new Set(S.meals)].map(m => ({ meal: m.toUpperCase(), k: S.meals.filter(x => x === m).length })) : Array.from({ length: S.count }, (_, i) => ({ i: i + 1, seat: i ? 'PLUS ONE #' + i : S.guest.name.toUpperCase() }));
      if (!S.attending) return;
      list.forEach((v, i) => {
        const el = tpl.content.firstElementChild.cloneNode(true);
        el.classList.add('copy'); el.style.setProperty('--i', i);
        el.querySelectorAll('[data-t]').forEach(x => { x.textContent = put(x.dataset.t, v); });
        tpl.parentNode.insertBefore(el, tpl);
      });
    });
  }
  const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

  // ---------- 1: who are you ----------
  let looking = null;   // a personal link's guest is still being found
  $('find').onsubmit = async e => {
    e.preventDefault();
    const err = $('e0'), b = $('goFind');
    if (looking && !$('name').value.trim()) { b.disabled = true; b.textContent = say.wait; await looking; b.disabled = false; b.textContent = say.go; }
    if (S.guest && $('who').hidden) return ask();
    const name = $('name').value.trim();
    err.textContent = '';
    if (!name) { err.textContent = say.noName; $('name').focus(); return; }
    b.disabled = true; b.textContent = say.wait;
    try {
      const r = await searchGuest(name);
      if (r.ambiguous) err.textContent = say.many;
      else if (!r.found) err.textContent = say.notFound;
      else { found(r); ask(); }
    } catch (x) { err.textContent = say.offline; }
    b.disabled = false; b.textContent = say.go;
  };
  function found(r) {
    S.guest = r.guest;
    S.existing = r.existing || null;
    S.meals = [];
    S.attending = r.existing ? r.existing.attending === 'Yes' : null;
    S.count = r.existing && S.attending ? Math.min(Number(r.existing.count) || 1, S.guest.seats) : S.guest.seats;
    draw();
  }
  async function run() {
    show(0);
    const to = (query.get('to') || '').trim().slice(0, 80);   // personal link: no need to type a name
    if (!to) return;
    looking = greet(to); await looking; looking = null;
  }
  async function greet(to) {
    try {
      const r = await searchGuest(to);
      if (!r.found || S.guest) return;   // or they typed a name first
      found(r); $('e0').textContent = '';
      $('who').hidden = true; $('hey').hidden = false; $('hey').textContent = put(say.hello);
    } catch (e) { /* they can still type it */ }
  }

  // ---------- 2: coming or not ----------
  function ask() { show(1); note(); }
  function note() {
    const e = S.existing, at = e && e.attending === 'Yes';
    $('note').textContent = e ? put(say.replied, { was: put(at ? say.wasYes : say.wasNo, { n: e.count }) }) : put(C.seats);
  }
  function button(text, on, click, cls) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls || 'opt'; b.textContent = text; b.setAttribute('aria-pressed', on); b.onclick = click;
    return b;
  }
  function draw() {
    const g = S.guest;
    if ($('each')) {   // tap each seat on or off
      if (S.attending === null) S.attending = true;
      if (!S.on) S.on = [];
      if (S.on.length !== g.seats) S.on = Array.from({ length: g.seats }, (_, i) => S.attending && i < S.count);
      $('each').replaceChildren(...S.on.map((on, i) => {
        const b = button('', on, () => { S.on[i] = !S.on[i]; S.count = S.on.filter(Boolean).length; S.attending = S.count > 0; draw(); $('each').children[i].focus(); }, 'seat');
        const t = document.createElement('span'), n = document.createElement('b'), s = document.createElement('small'), k = document.createElement('i');
        n.textContent = i ? put(say.guest, { i: i + 1 }) : g.name; s.textContent = on ? say.going : say.notGoing; k.textContent = on ? '✓' : ''; k.setAttribute('aria-hidden', 'true');
        t.append(n, s); b.append(t, k);
        return b;
      }));
    } else {
      press([...$('yn').children], S.attending === null ? null : $('yn').children[S.attending ? 0 : 1]);
      $('party').hidden = !(S.attending && g.seats > 1);
      if ($('nums')) $('nums').replaceChildren(...Array.from({ length: g.seats }, (_, i) => button(i + 1, S.count === i + 1, () => { S.count = i + 1; draw(); $('nums').children[i].focus(); })));
      if ($('num')) { $('num').textContent = S.count; $('less').disabled = S.count <= 1; $('more').disabled = S.count >= g.seats; }
    }
    const m = $('meals');
    m.hidden = !(S.attending && C.meals.length);
    S.meals.length = S.attending && C.meals.length ? S.count : 0;
    m.replaceChildren(...(m.hidden ? [] : Array.from({ length: S.count }, (_, i) => {
      const box = document.createElement('div'), p = document.createElement('p'), row = document.createElement('div');
      p.className = 'lab'; p.textContent = S.count > 1 ? C.mealWord + ' · ' + put(say.guest, { i: i + 1 }) : C.mealWord; row.className = 'picks';
      C.meals.forEach((x, k) => row.appendChild(button(x, S.meals[i] === x, () => { S.meals[i] = x; draw(); $('meals').children[i].lastChild.children[k].focus(); })));
      box.append(p, row); return box;
    })));
  }
  if ($('yn')) [...$('yn').children].forEach(b => { b.onclick = () => { S.attending = b.dataset.v === 'yes'; $('e1').textContent = ''; draw(); }; });
  if ($('less')) { $('less').onclick = () => { S.count--; draw(); }; $('more').onclick = () => { S.count++; draw(); }; }
  if ($('trivia')) {
    const opts = [...$('trivia').querySelectorAll('.opt')], verdict = $('trivia').querySelector('.verdict');
    opts.forEach((b, i) => { b.onclick = () => { const ok = i === C.trivia.right; press(opts, b); verdict.className = 'verdict ' + (ok ? 'ok' : 'no'); verdict.textContent = ok ? say.right : put(say.wrong, { answer: C.trivia.options[C.trivia.right] }); }; });
  }
  $('toNote').onclick = () => {
    if (S.attending === null) { $('e1').textContent = say.pick; return; }
    if (S.attending && C.meals.length && S.meals.filter(Boolean).length < S.count) { $('e1').textContent = say.pickMeal; return; }
    show(2);
  };
  $('back1').onclick = () => show(0);
  $('back2').onclick = ask;
  app.addEventListener('input', e => { const x = e.target.closest('.st').querySelector('.err'); if (x) x.textContent = ''; });

  // ---------- 3: message, song, number ----------
  if ($('songs')) [...$('songs').children].forEach(b => { b.onclick = () => { S.song = S.song === b.textContent ? '' : b.textContent; press([...$('songs').children], S.song ? b : null); }; });
  $('send').onclick = async () => {
    const err = $('e2'), b = $('send'), val = id => $(id) ? $(id).value.trim() : '';
    let mobile = val('mobile'); const email = val('email');
    err.textContent = '';
    if (S.attending && mobile && !(mobile = cleanMobile(mobile))) { err.textContent = say.badMobile; $('mobile').focus(); return; }
    if (S.attending && email && !okEmail(email)) { err.textContent = say.badEmail; $('email').focus(); return; }
    b.disabled = true; b.textContent = say.wait;
    const yes = S.attending, reply = { id: S.guest.id, name: S.guest.name, attending: yes ? 'Yes' : 'No', count: yes ? S.count : 0, song: yes ? S.song : '', meals: yes ? countMeals(S.meals) : '', mobile: yes ? mobile : '', email: yes ? email : '', message: val('message') };
    try {
      const r = await saveRsvp(reply);
      if (!r.ok) throw new Error(r.error || 'save');
      S.existing = reply;
      show(3);
    } catch (e) { err.textContent = say.failed; }
    b.disabled = false; b.textContent = say.send;
  };

  // ---------- 4: done ----------
  $('calGoogle').href = calendarLink();
  if (APPLE) { $('calApple').hidden = false; $('calApple').href = appleCalendarLink(); $('calGoogle').textContent = say.google; }
  $('change').onclick = ask;
  each('[data-days]', el => { el.textContent = Math.max(0, Math.ceil((new Date(C.calendar.start.replace(/(....)(..)(..)/, '$1-$2-$3') + 'T00:00:00+08:00') - Date.now()) / 864e5)); });
