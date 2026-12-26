// Dinner menu: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'menu',
  name: 'Dinner menu',
  pair: 'moody',
  card: true,
  wide: true,
  motif: ['#1F3B2D', '#F2D49B'],
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=DM+Sans:wght@400;500;700&family=Courier+Prime:wght@400;700&display=swap',
  look: {
    page: '#1F3B2D',
    bg: '#1F3B2D',
    ink: '#1E1E1E',
    soft: '#5E5A50',
    body: `'DM Sans', sans-serif`,
    head: `'Cormorant Garamond', serif`,
    headSize: '32px',
    line: '#A99E84',
    field: '#FFFFFF',
    btn: '#1F3B2D',
    btnInk: '#FBF7EE',
    on: '#1F3B2D',
    onInk: '#FBF7EE',
    off: '#FBF7EE',
    offInk: '#1F3B2D',
    err: '#A3372B',
    round: '6px'
  },
  css: `.form .frame{margin:22px 14px 36px;padding:26px 0 0;background:#FBF7EE;border-radius:4px;box-shadow:0 14px 30px rgba(0,0,0,.35)}.head{margin:0 24px;padding-bottom:16px;border-bottom:1px solid #1E1E1E;text-align:center}.form [data-step]>.pad:first-child{padding-top:20px!important}.form .fb{letter-spacing:.08em}
.form #meals .opt{min-height:48px;font:600 19px/1.2 'Cormorant Garamond',serif}.form #meals .opt[aria-pressed=true]{background:#1F3B2D}
.form[data-at="3"] .frame{margin:22px 24px 36px;padding:0;background:none;box-shadow:none}.form[data-at="3"] .head{display:none}.form .done{color:#FBF7EE}.form .done .fl,.form .done .when{color:#F2D49B}.form .done .fb{background:#F2D49B;color:#1F3B2D}.form .done .facts{border-color:#F2D49B}
.slot{height:22px;border-radius:8px 8px 4px 4px;background:#111111;box-shadow:inset 0 -6px 0 #2A2A2A}.roll{overflow:hidden;margin:0 10px}.paper{padding:18px 16px 14px;background:#FFFFFF;color:#1E1E1E;font:14px/1.5 'Courier Prime',monospace;animation:print 2.2s steps(22) both}@keyframes print{from{transform:translateY(-100%)}}.lr{display:flex;justify-content:space-between;gap:8px;text-align:left}.lr span:last-child{white-space:nowrap}.rule{border-top:2px dashed #1E1E1E;margin:10px 0}`,
  top: `<div class="head"><p style="font-size: 11px; font-weight: 700; letter-spacing: .35em">— MAISON —</p><h1 style="margin: 4px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 42px; line-height: 1">{{names}}</h1><p style="margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 19px; line-height: 1.3; font-style: italic">{{dinner}} · {{weekday}}, {{date}} · {{place}}</p></div>`,
  hero: '<p style="margin: 18px 24px 0; font-size: 12px; font-weight: 700; letter-spacing: .25em">RESERVATIONS</p>',
  done: '<div class="slot" aria-hidden="true"></div><div class="roll"><div class="paper"><p style="text-align: center; font-weight: 700; font-size: 16px">MAISON {{NAMES}}</p><p style="text-align: center">ORDER #{{code}} · {{dateShort}}</p><p style="text-align: center" data-t="RES: {NAME}"></p><div class="rule"></div><div data-show="yes"><template data-each="meal"><p class="lr"><span data-t="{k}x {meal}"></span><span>₱0.00</span></p></template><p class="lr"><span data-t="{n}x {n|SEAT|SEATS}"></span><span>SAVED</span></p><p class="lr"><span>1x DANCE FLOOR</span><span>OPEN</span></p><p class="lr"><span>1x LOVE</span><span>PRICELESS</span></p></div><div data-show="no"><p class="lr"><span>ORDER CANCELLED</span><span></span></p><p class="lr"><span>1x SLICE OF CAKE</span><span>SAVED</span></p></div><div class="rule"></div><p class="lr" style="font-weight: 700; font-size: 16px"><span>TOTAL</span><span>₱0.00</span></p><p class="lr"><span>PAID WITH</span><span data-show="yes">HUGS</span><span data-show="no">GOOD WISHES</span></p><svg width="200" height="40" viewBox="0 0 200 40" fill="#1E1E1E" aria-hidden="true" style="display: block; margin: 12px auto 6px"><path d="M0 0h3v40h-3zM6 0h1.5v40h-1.5zM11 0h4v40h-4zM18 0h2v40h-2zM24 0h1.5v40h-1.5zM29 0h5v40h-5zM38 0h2v40h-2zM44 0h3v40h-3zM51 0h1.5v40h-1.5zM56 0h4v40h-4zM64 0h2v40h-2zM70 0h5v40h-5zM79 0h1.5v40h-1.5zM84 0h3v40h-3zM91 0h2v40h-2zM97 0h4v40h-4zM105 0h1.5v40h-1.5zM110 0h3v40h-3zM117 0h5v40h-5zM126 0h2v40h-2zM132 0h4v40h-4zM140 0h1.5v40h-1.5zM145 0h3v40h-3zM152 0h2v40h-2zM158 0h5v40h-5zM167 0h1.5v40h-1.5zM172 0h4v40h-4zM180 0h2v40h-2zM186 0h3v40h-3zM193 0h1.5v40h-1.5zM197 0h3v40h-3z"/></svg><p style="text-align: center; font-size: 13px">THANK YOU! COME AGAIN</p></div><svg aria-hidden="true" style="display: block" width="100%" height="10" viewBox="0 0 320 10" preserveAspectRatio="none"><path d="M0 0H320L310 10L300 0L290 10L280 0L270 10L260 0L250 10L240 0L230 10L220 0L210 10L200 0L190 10L180 0L170 10L160 0L150 10L140 0L130 10L120 0L110 10L100 0L90 10L80 0L70 10L60 0L50 10L40 0L30 10L20 0L10 10L0 0Z" fill="#FFFFFF"/></svg></div>',
  events: {
    dinner: { wedding: 'Wedding dinner', other: 'You’re invited to dinner' }
  },
  words: {
    label: 'Name on the reservation',
    go: 'FIND MY TABLE',
    q: 'Good evening, {first}. A seat for you?',
    yes: 'Reserve a seat',
    no: 'Regretfully decline',
    count: 'Guests at your table',
    next: 'CONTINUE',
    msg: 'A note for the kitchen',
    msgHold: 'Allergies, or a message for {{them}}…',
    send: 'PLACE MY ORDER',
    yesDone: 'See you at the table, {first}!',
    change: 'Change my order'
  }
};
