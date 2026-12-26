// Newspaper: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'newspaper',
  name: 'Newspaper',
  pair: 'minimalist',
  card: true,
  motif: ['#D9D4C7', '#FBF8F1'],
  fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,900;1,500&family=Libre+Baskerville&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#F2EEE6',
    bg: '#F2EEE6',
    ink: '#111111',
    soft: '#555555',
    body: `'DM Sans', sans-serif`,
    head: `'Playfair Display', serif`,
    headWeight: 900,
    headSize: '32px',
    line: '#111111',
    field: '#FFFFFF',
    btn: '#111111',
    btnInk: '#F2EEE6',
    on: '#111111',
    onInk: '#F2EEE6',
    off: '#FFFFFF',
    offInk: '#111111',
    err: '#B3261E',
    round: '0px'
  },
  hero: `<div style="margin: 30px 20px 0; padding: 14px 16px; background: #FBF8F1; border-top: 4px double #111111; border-bottom: 4px double #111111"><p style="text-align: center; font-family: 'Playfair Display', serif; font-weight: 900; font-size: 30px; line-height: 1.2">{{paper}}</p><p style="margin: 4px 0 10px; text-align: center; font-size: 11px; letter-spacing: .12em; border-bottom: 1px solid #111111; padding-bottom: 6px">VOL. 1 · {{PLACE}} · FREE</p><h1 style="font-family: 'Playfair Display', serif; font-weight: 900; font-size: 31px; line-height: 1.06">{{headline}}</h1><div style="display: flex; gap: 12px; margin-top: 12px"><div class="ph" data-photo style="background: #D9D4C7; height: 130px; width: 120px; flex-shrink: 0; filter: grayscale(1)">{{photo}}</div><p style="font-family: 'Libre Baskerville', serif; font-size: 12.5px; line-height: 1.55; text-wrap: wrap">{{story}} Guests are urged to reply by {{deadline}}.</p></div></div>`,
  done: `<p style="padding-top: 44px; font-family: 'Playfair Display', serif; font-weight: 900; font-size: 34px; line-height: 1.2">EXTRA! EXTRA!</p>`,
  events: {
    paper: { wedding: 'The Daily Kasal', other: 'The Daily Balita' },
    headline: { wedding: '{{NAMES}} TO WED', debut: '{{NAMES}} TURNS 18', company: '{{NAMES}} TO CELEBRATE', other: 'BIG DAY AHEAD FOR {{NAMES}}' },
    story: { wedding: 'Sources confirm the couple will marry on {{date}} in {{place}}.', other: 'Sources confirm the {{event}} is on {{date}}, {{place}}.' }
  },
  words: {
    label: 'Reader’s name',
    go: 'Read the full story',
    q: 'Breaking: Will {first} attend?',
    yes: 'Confirmed: I’ll be there',
    no: 'Unable to attend',
    count: 'Number in your party',
    msg: 'Letter to the editor',
    msgHold: 'Your message for {{them}}…',
    send: 'Send to press',
    yesDone: '{first} confirmed, party of {n}',
    noDone: '{first} sends regrets'
  }
};
