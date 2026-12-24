// Love Fest ’27: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'fest',
  name: 'Love Fest ’27',
  pair: 'neon',
  stepper: true,
  motif: ['#2A1450', '#FF6B2C'],
  fonts: 'https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#2A1450',
    bg: '#2A1450',
    ink: '#FFFFFF',
    soft: '#CFC4F0',
    body: `'DM Sans', sans-serif`,
    head: `'Anton', sans-serif`,
    headWeight: 400,
    headSize: '42px',
    line: '#8468CC',
    field: '#3A1F6B',
    btn: '#FF6B2C',
    btnInk: '#2A1450',
    btnFont: `'Anton', sans-serif`,
    btnShadow: '0 6px 0 #B8431A',
    on: '#FFD23F',
    onInk: '#2A1450',
    off: '#3A1F6B',
    offInk: '#FFFFFF',
    err: '#FF8FC6',
    round: '14px'
  },
  css: `.rays{position:absolute;left:50%;top:-220px;margin-left:-300px;animation:rays 30s linear infinite}@keyframes rays{to{transform:rotate(360deg)}}.marquee{display:flex;width:max-content;font:400 18px/1.4 'Anton',sans-serif;letter-spacing:.08em;white-space:nowrap;animation:marquee 14s linear infinite}@keyframes marquee{to{transform:translateX(-50%)}}
.form .fb{min-height:60px;font-weight:400;font-size:21px;letter-spacing:.04em}.form .st h2{text-align:center;color:#FFD23F}.form .note{text-align:center}.gh{font-size:12px;font-weight:700;letter-spacing:.3em;color:#FF8FC6}
.band{display:flex;align-items:stretch;margin:0 20px 14px;border-radius:10px;overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.35);text-align:left;color:#2A1450;background:#FF6B2C;animation:snap .7s cubic-bezier(.3,.8,.3,1) calc(var(--i)*.25s) both}.band:nth-of-type(3n+2){background:#FFD23F}.band:nth-of-type(3n){background:#FF8FC6}.band>div{flex:1;min-width:0;padding:12px 16px}.band>span{width:70px;flex-shrink:0;background:#FFFFFF;display:flex;align-items:center;justify-content:center}@keyframes snap{0%{transform:translateX(-120%) rotate(-6deg)}75%{transform:translateX(4%) rotate(1deg)}}`,
  back: '<svg class="rays" aria-hidden="true" width="600" height="600" viewBox="0 0 600 600"><g fill="#3A1F6B"><path d="M300 300 L290 0 L310 0Z" transform="rotate(0 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(20 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(40 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(60 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(80 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(100 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(120 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(140 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(160 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(180 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(200 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(220 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(240 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(260 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(280 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(300 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(320 300 300)"/><path d="M300 300 L290 0 L310 0Z" transform="rotate(340 300 300)"/></g></svg>',
  hero: `<div style="padding: 34px 20px 0; text-align: center; overflow: hidden"><p style="font-size: 12px; font-weight: 700; letter-spacing: .2em; color: #FFD23F">ONE DAY ONLY · {{dateShort}} · {{PLACE}}</p>
<p style="margin: 12px 0 0; font-family: 'Anton', sans-serif; font-size: 88px; line-height: .98; color: #FF6B2C">{{fest}}<br>FEST<span style="color: #FFD23F"> ’{{yy}}</span></p><p class="gh" style="margin-top: 20px">{{lead}}</p><h1 style="margin: 4px 0 0; font-family: 'Anton', sans-serif; font-weight: 400; font-size: 42px; line-height: 1.08">{{NAMES}}</h1>
<p class="gh" style="margin-top: 18px">ALSO ON STAGE</p><p style="font-family: 'Anton', sans-serif; font-size: 22px; line-height: 1.35; color: #E6DEFF">{{acts}}</p>{{#time1}}<p style="margin: 8px 0 0; font-size: 14px; color: #CFC4F0">Gates open {{time1}}</p>{{/time1}}
<div aria-hidden="true" style="margin: 18px -20px 0; overflow: hidden; background: #FFD23F; color: #2A1450; padding: 8px 0"><div class="marquee"><span>ALL ACCESS ✦ GOOD FOOD ✦ NO SKIPPING THE SLOW SONGS ✦ ALL ACCESS ✦ GOOD FOOD ✦ NO SKIPPING THE SLOW SONGS ✦&nbsp;</span><span>ALL ACCESS ✦ GOOD FOOD ✦ NO SKIPPING THE SLOW SONGS ✦ ALL ACCESS ✦ GOOD FOOD ✦ NO SKIPPING THE SLOW SONGS ✦&nbsp;</span></div></div></div>`,
  done: `<h2 data-show="yes" style="margin: 0; padding: 44px 0 18px">SEE YOU<br>IN THE PIT</h2><div data-show="yes"><template data-each="seat"><div class="band"><div><p style="font-size: 11px; font-weight: 700; letter-spacing: .2em">ALL ACCESS · {{fest}} FEST ’{{yy}}</p><p style="font-family: 'Anton', sans-serif; font-size: 25px; line-height: 1.15" data-t="{seat}"></p></div><span><svg width="46" height="40" viewBox="0 0 46 40" fill="#2A1450" aria-hidden="true"><path d="M0 0h3v40H0zM6 0h1.5v40H6zM10 0h4v40h-4zM17 0h2v40h-2zM22 0h1.5v40H22zM26 0h5v40h-5zM34 0h2v40h-2zM39 0h3v40h-3zM44 0h2v40h-2z"/></svg></span></div></template></div><div data-show="no" style="height: 90px"></div>`,
  events: {
    fest: { wedding: 'LOVE', other: 'FUN' },
    lead: { wedding: 'HEADLINERS', company: 'HOSTED BY', other: 'HEADLINER' },
    acts: { wedding: 'THE VOWS · FIRST DANCE · CAKE CUTTING<br>THE BOUQUET TOSS · DJ TILL LATE', company: 'GOOD FOOD · GOOD MUSIC<br>GOOD COMPANY', other: 'THE CAKE · THE GAMES<br>GOOD FOOD · GOOD MUSIC' }
  },
  words: {
    label: 'YOUR NAME (AS ON THE INVITE)',
    go: 'GET MY WRISTBAND',
    q: 'CLAIM YOUR WRISTBANDS, {FIRST}',
    yes: 'I’m in',
    no: 'I can’t make it this time',
    count: 'WRISTBANDS',
    next: 'NEXT',
    msg: 'SHOUT IT OUT',
    msgHold: 'A message for {{them}}',
    send: 'PRINT MY BANDS',
    yesDone: '',
    noDone: 'WE’LL PLAY ONE FOR YOU, {FIRST}'
  }
};
