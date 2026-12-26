// Turn the key. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-housewarming',
  name: 'Turn the key',
  motif: ['#B4532A', '#E9B949'],  // the two colours that change to match a client's motif
  keep: ['#3E4A66', '#2B3A55'],
  events: {
    KEYS: { other: 'We got the keys!', wedding: 'Someone’s waiting inside…', debut: 'Someone’s waiting inside…', birthday: 'Someone’s waiting inside…', binyag: 'Someone’s waiting inside…', anniversary: 'Someone’s waiting inside…', company: 'Our doors are opening…' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #2B3A55; color: #FFF6E8; font-family: 'DM Sans', sans-serif; transition: background 1.4s ease .6s`,
  css: `.open#r{background:#F6C28B!important;color:#2B2622!important}.door{transform-origin:left;transition:transform .9s ease .3s}.open .door{transform:perspective(500px) rotateY(-70deg)}.win{fill:#3E4A66;transition:fill .6s}.open .win{fill:#FFE08A;transition-delay:var(--i)}.key{transition:transform .4s ease,opacity .4s ease .5s}.open .key{transform:rotate(90deg);opacity:0}`,
  scene: `
<svg aria-hidden="true" style="position: absolute; left: 50%; top: 60px; margin-left: -150px" width="300" height="300" viewBox="0 0 300 300">
<path d="M30 130 L150 30 L270 130Z" fill="#B4532A"/><rect x="50" y="125" width="200" height="170" fill="#F3E6D3"/><rect class="win" style="--i: .6s" x="70" y="150" width="50" height="44" rx="4"/><rect class="win" style="--i: .8s" x="180" y="150" width="50" height="44" rx="4"/><rect x="230" y="50" width="20" height="50" fill="#8E3F20"/>
<rect x="125" y="205" width="50" height="90" fill="#FFE08A"/></svg>
<div class="door" style="position: absolute; left: 50%; margin-left: -25px; top: 265px; width: 50px; height: 90px; background: #5B3A29"><span style="position: absolute; right: 6px; top: 46px; width: 6px; height: 6px; border-radius: 50%; background: #E9B949"></span></div>
<svg class="key" aria-hidden="true" style="position: absolute; left: 50%; margin-left: -30px; top: 410px" width="60" height="30" viewBox="0 0 60 30"><circle cx="12" cy="15" r="10" fill="none" stroke="#E9B949" stroke-width="5"/><path d="M22 15 H56 M46 15 V24 M52 15 V22" stroke="#E9B949" stroke-width="5"/></svg>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 460px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-style: italic; font-size: 28px">{{KEYS}}</p>
<div style="position: absolute; left: 20px; right: 20px; top: 404px; text-align: center">
<p class="rv" style="--d: 1.20s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #7A3419">COME ON IN</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.50s; margin: 4px 0 0; font-family: 'Fraunces', serif; font-size: 24px; line-height: 1.2; font-style: italic">{{turns}}</p>
<p class="rv" style="--d: 1.65s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.80s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.95s; margin: 4px 0 0; font-size: 14px; color: #4F3F31">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Turn the key', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #E9B949; color: #2B2622; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #8E3F20; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #8E3F20; border-radius: 999px; background: transparent; color: #8E3F20` },
  invite: worlds['event-housewarming'],
  // colours and type for the chat
  chat: {
    bg: '#FBE3C6',
    head: '#FFF4E4',
    them: '#FFFAF2',
    ink: '#2B2622',
    me: '#8E3F20',
    meInk: '#FFFFFF',
    accent: '#8E3F20',
    line: '#EBC698',
    mute: '#66523F',
    mono: '#8E3F20',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
