// Turns an RSVP style (styles/*.mjs) into the page's RSVP part: name → coming or not → message → done.
// Words in {{double}} braces are filled here. Words in {single} braces are filled in the browser by form.js:
// {first} {who} {n} {name} and {n|seat|seats}, which picks the first word when there's only one.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const SAY = {
  en: {
    label: 'Your name', hold: 'Your name as on the invitation', go: 'Continue', q: 'Can you make it, {first}?', yes: 'Yes, I’ll be there', no: 'Sorry, I can’t', count: 'How many are coming?', next: 'Continue',
    msg: 'A message for {{them}}', msgHold: 'Write a message…', song: '{{music}}', send: 'Send my RSVP', yesDone: 'See you there, {first}!', noDone: 'Thank you, {first}. We’ll miss you!',
    seats: 'We’ve saved {seats|1 seat|{seats} seats} for {party}.', meal: 'Main course', guest: 'Guest {i}', mobile: 'Mobile number for updates (optional)', email: 'Email (optional)',
    by: 'Please reply by {{deadline}}.', hello: 'Hi, {first}!', back: 'Back', change: 'Change my answer', cal: 'Add to calendar', apple: 'Add to Apple Calendar', google: 'Add to Google Calendar', gifts: 'See the gift registry', invite: 'Back to the invitation',
    noName: 'Please type your name.', notFound: 'We can’t find that name yet. Try it exactly as it’s written on your invitation.', many: 'A few guests share that name. Please type your full name.', offline: 'The connection dropped. Please try again.',
    pick: 'Please choose one.', pickMeal: 'Please choose a main course for every guest.', badMobile: 'That number looks incomplete. Try 09XX XXX XXXX, or start with + and your country code.', badEmail: 'Please check that email.', failed: 'That didn’t go through. Please try again in a moment.',
    replied: 'You already replied: {was}. You can change it here.', wasYes: 'coming, party of {n}', wasNo: 'not able to come', wait: 'One moment…', step: 'Step {i} of 4', going: 'Coming', notGoing: 'Not coming'
  },
  fil: {
    label: 'Pangalan', hold: 'Pangalan sa imbitasyon', go: 'Susunod', q: 'Makakadalo ka ba, {first}?', yes: 'Oo, dadalo ako', no: 'Hindi makakadalo', count: 'Ilan kayong dadalo?', next: 'Susunod',
    msg: 'Mensahe {{sa}}', msgHold: 'Mag-iwan ng mensahe…', song: 'Anong tugtog ang gusto mong marinig?', send: 'Ipadala', yesDone: 'Kita-kits, {first}!', noDone: 'Salamat pa rin, {first}!',
    seats: 'May {seats} nakalaang upuan para sa inyo.', meal: 'Ulam', guest: 'Bisita {i}', mobile: 'Mobile number para sa updates (optional)', email: 'Email (optional)',
    by: 'Mangyaring sumagot bago o sa {{deadlineFil}}.', hello: 'Mabuhay, {first}!', back: 'Bumalik', change: 'Baguhin ang sagot', cal: 'Idagdag sa kalendaryo', apple: 'Idagdag sa Apple Calendar', google: 'Idagdag sa Google Calendar', gifts: 'Tingnan ang gift registry', invite: 'Bumalik sa imbitasyon',
    noName: 'Pakilagay ang inyong pangalan.', notFound: 'Hindi pa namin makita ang pangalang iyan. Pakilagay ito nang eksakto tulad ng nasa imbitasyon.', many: 'May ilang bisitang ganyan ang pangalan. Pakilagay ang buong pangalan.', offline: 'Naputol ang koneksiyon. Pakisubukan muli.',
    pick: 'Pumili muna ng isa.', pickMeal: 'Pumili ng ulam para sa bawat bisita.', badMobile: 'Kulang yata ang numero. Subukan ang 09XX XXX XXXX, o magsimula sa + at country code.', badEmail: 'Pakitingnan ang email.', failed: 'Hindi naipadala. Pakisubukan muli maya-maya.',
    replied: 'Nakasagot ka na: {was}. Puwede mo itong baguhin dito.', wasYes: 'dadalo, {n} kayo', wasNo: 'hindi makakadalo', wait: 'Sandali lang…', step: 'Hakbang {i} ng 4', going: 'Makakadalo', notGoing: 'Hindi makakadalo'
  }
};
// used only by the page itself, so form.js needs them
const FOR_JS = ['hello', 'noName', 'notFound', 'many', 'offline', 'pick', 'pickMeal', 'badMobile', 'badEmail', 'failed', 'replied', 'wasYes', 'wasNo', 'wait', 'guest', 'step', 'going', 'notGoing', 'go', 'send', 'cal', 'google'];

export function form({ style: S, fill, c, scene }) {
  const say = { ...SAY[S.lang || 'en'], ...S.words };
  const t = k => fill(say[k]);                                    // ready for HTML
  const put = (tag, k, cls = '') => say[k] ? `<${tag}${cls ? ` class="${cls}"` : ''} data-t="${t(k)}"></${tag}>` : '';   // filled again in the browser
  const L = S.look, vars = Object.entries(L).map(([k, v]) => `--f-${k}:${v}`).join(';');
  const btn = (k, id, cls = 'fb') => `<button type="button" class="${cls}" id="${id}">${t(k)}</button>`;
  const steps = S.steps ? `<div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="stepno" id="stepNo"></p>` : '';
  const line = `<p class="when">${fill('{{date}} · {{place}}')}</p>`;
  const trivia = c.trivia ? `<div id="trivia"><p class="eyebrow">${t('trivia') || 'One question first'}</p><h2>${esc(c.trivia.q)}</h2><div class="picks">${c.trivia.options.map(o => `<button type="button" class="opt" aria-pressed="false">${esc(o)}</button>`).join('')}</div><p class="verdict" role="status"></p></div>` : '';
  const pad = x => `<div class="pad">${x}</div>`;
  const songs = c.songs.length ? `<div data-show="yes"><p class="lab">${t('song')}</p><div class="picks row" id="songs">${c.songs.map(s => `<button type="button" class="opt" aria-pressed="false">${esc(s)}</button>`).join('')}</div></div>` : '';

  const html = `<div class="app form${S.steps ? ' steps' : ''}" id="app" style="${esc(vars)}"${scene ? ' hidden' : ''} lang="${S.lang || 'en'}">
<div class="demo" id="demoBar" hidden></div>
${S.back || ''}${c.music && S.card ? '<div class="room"></div>\n' : ''}<div class="frame">${fill(S.top || '')}${steps}
<section class="st" data-step="0">${fill(S.hero || '')}${pad(`<form id="find" novalidate><p class="hey" id="hey" hidden></p><div id="who"><label class="lab" for="name">${t('label')}</label><input id="name" class="fi" type="text" autocomplete="name" maxlength="80" placeholder="${t('hold')}"></div><p class="err" id="e0" role="alert"></p><button type="submit" class="fb" id="goFind">${t('go')}</button></form><p class="hint">${t('by')}</p>${scene ? `<button type="button" class="fl" id="back">${t('invite')}</button>` : ''}`)}</section>
<section class="st" data-step="1" hidden>${fill(S.ask || '')}${pad(`${trivia}${put('h2', 'q')}${fill(S.item || '')}<p class="note" id="note"></p>${S.each
    ? '<div class="each" id="each"></div>'
    : `<div class="yn${S.wide ? ' wide' : ''}" id="yn"><button type="button" class="opt" data-v="yes" aria-pressed="false">${t('yes')}</button><button type="button" class="opt" data-v="no" aria-pressed="false">${t('no')}</button></div><div id="party" hidden><p class="lab mid">${t('count')}</p>${S.stepper ? '<div class="counter"><button type="button" class="opt" id="less" aria-label="One less">−</button><output id="num">1</output><button type="button" class="opt" id="more" aria-label="One more">+</button></div>' : '<div class="nums" id="nums"></div>'}</div>`}<div id="meals" hidden></div>${fill(S.after || '')}<p class="err" id="e1" role="alert"></p>${btn('next', 'toNote')}${btn('back', 'back1', 'fl')}`)}</section>
<section class="st" data-step="2" hidden>${pad(`${put('h2', 'msg')}<textarea id="message" class="fi" rows="4" maxlength="500" aria-label="${t('msgHold')}" placeholder="${t('msgHold')}"></textarea>${songs}<div data-show="yes" class="reach">${c.askMobile ? `<label class="lab" for="mobile">${t('mobile')}</label><input id="mobile" class="fi" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="09XX XXX XXXX">` : ''}${c.askEmail ? `<label class="lab" for="email">${t('email')}</label><input id="email" class="fi" type="email" autocomplete="email" maxlength="120" placeholder="name@email.com">` : ''}</div><p class="err" id="e2" role="alert"></p>${btn('send', 'send')}${btn('back', 'back2', 'fl')}`)}</section>
<section class="st done" data-step="3" hidden>${fill(S.done || '')}${pad(`<div data-show="yes">${put('h2', 'yesDone')}${line}${c.details.length ? `<div class="facts">${c.details.map(d => `<p>${esc(d)}</p>`).join('')}</div>` : ''}<a class="fb" id="calApple" hidden>${t('apple')}</a><a class="fb" id="calGoogle" target="_blank" rel="noopener">${t('cal')}</a>${c.giftsUrl ? `<a class="fl" href="${esc(c.giftsUrl)}">${t('gifts')}</a>` : ''}</div><div data-show="no">${put('h2', 'noDone')}</div>${btn('change', 'change', 'fl')}`)}</section>
</div>
</div>`;
  const js = Object.fromEntries(FOR_JS.map(k => [k, plain(t(k))]));
  return { html, css: S.css || '', seats: plain(t('seats')), meal: plain(t('meal')), say: { ...js, right: 'Correct! You know them well.', wrong: 'Close! The answer is: {answer}.' } };
}
// t() escapes for HTML; the browser puts these in as text, so undo it
const plain = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
