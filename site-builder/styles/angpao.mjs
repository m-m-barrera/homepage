// Red envelope: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'angpao',
  name: 'Red envelope',
  pair: 'cathedral',
  motif: ['#C8102E', '#E8C36A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@700&family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: 'radial-gradient(circle at 50% 160px, #C8102E 0, #8E0B22 700px)',
    bg: '#8E0B22',
    ink: '#FFF4DC',
    soft: '#FFE3B3',
    body: `'DM Sans', sans-serif`,
    head: `'Cormorant Garamond', serif`,
    headWeight: 600,
    headSize: '32px',
    line: '#E8C36A',
    field: 'rgba(0,0,0,.18)',
    btn: '#E8C36A',
    btnInk: '#7A0C1E',
    on: '#B3122E',
    onInk: '#FFF4DC',
    off: '#FFFFFF',
    offInk: '#7A0C1E',
    err: '#FFD9D0',
    round: '10px',
    focus: '#FFFFFF'
  },
  css: `.lan{transform-origin:top center;animation:sway 3s ease-in-out infinite}@keyframes sway{50%{transform:rotate(3deg)}}
.form [data-step="1"]>.pad{margin:40px 20px 24px;padding:24px 20px 16px;border-radius:12px;background:#FFF4DC;color:#7A0C1E;text-align:center}.form [data-step="1"] .fl,.form [data-step="1"] .note{color:#7A0C1E}.form [data-step="1"] .err{color:#B3122E}.form [data-step="1"] .fb{background:#B3122E;color:#FFF4DC}.form [data-step="1"] .counter output{color:#7A0C1E}`,
  hero: `<div style="display: flex; justify-content: space-between; padding: 0 34px"><svg class="lan" style="animation-delay: 0s" width="50" height="90" viewBox="0 0 50 90" aria-hidden="true"><line x1="25" y1="0" x2="25" y2="18" stroke="#E8C36A" stroke-width="2"/><ellipse cx="25" cy="44" rx="22" ry="26" fill="#E8392E"/><rect x="15" y="16" width="20" height="6" fill="#E8C36A"/><rect x="15" y="66" width="20" height="6" fill="#E8C36A"/><line x1="25" y1="72" x2="25" y2="88" stroke="#E8C36A" stroke-width="2"/></svg><svg class="lan" style="animation-delay: -1.5s" width="50" height="90" viewBox="0 0 50 90" aria-hidden="true"><line x1="25" y1="0" x2="25" y2="18" stroke="#E8C36A" stroke-width="2"/><ellipse cx="25" cy="44" rx="22" ry="26" fill="#E8392E"/><rect x="15" y="16" width="20" height="6" fill="#E8C36A"/><rect x="15" y="66" width="20" height="6" fill="#E8C36A"/><line x1="25" y1="72" x2="25" y2="88" stroke="#E8C36A" stroke-width="2"/></svg></div>
<div style="width: 250px; margin: 0 auto; padding: 24px 12px 28px; border-radius: 12px; background: #B3122E; border: 2px solid #E8C36A; text-align: center; box-shadow: 0 14px 30px rgba(0,0,0,.3)"><div style="width: 120px; height: 120px; margin: 0 auto; border-radius: 50%; border: 2px solid #E8C36A; display: grid; place-items: center; font-family: 'Noto Serif SC', serif; font-size: 64px; line-height: 1; color: #E8C36A">{{seal}}</div>
<h1 style="margin: 14px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 28px; line-height: 1.1">{{names}}</h1><p style="margin: 6px 0 0; font-size: 12px; letter-spacing: .15em; color: #E8C36A">{{dateShort}} · {{PLACE}}</p></div>
<p style="margin: 22px 24px 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 21px; text-align: center">{{line}}</p>`,
  done: `<div style="width: 150px; height: 150px; margin: 60px auto 0; border-radius: 50%; border: 2px solid #E8C36A; display: grid; place-items: center; font-family: 'Noto Serif SC', serif; font-size: 80px; line-height: 1; color: #E8C36A">{{seal}}</div>`,
  events: {
    seal: { wedding: '囍', other: '福' },
    line: { wedding: 'A double happiness, and a seat saved for you', other: 'Good fortune, and a seat saved for you' },
    wish: { wedding: 'Wishes of long life and happiness…', other: 'Wishes of good fortune…' },
    feast: { wedding: 'Will you join our wedding banquet, {first}?', other: 'Will you join our banquet, {first}?' }
  },
  words: {
    go: 'Open the envelope',
    q: '{{feast}}',
    yes: 'With joy, I’ll be there',
    no: 'Sending blessings from afar',
    count: 'Seats at the banquet',
    msg: 'Blessings for {{them}}',
    msgHold: '{{wish}}',
    send: 'Send my reply',
    yesDone: 'See you at the banquet, {first}! {n|1 seat|{n} seats} reserved.',
    noDone: 'Thank you for your blessings, {first}.'
  }
};
