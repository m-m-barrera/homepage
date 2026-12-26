// Jeepney. Words in {{double braces}} are filled in from the couple's details.
import invite from '../worlds/jeepney.mjs';

export default {
  id: 'jeepney',
  name: 'Jeepney',
  motif: ['#D7263D', '#1B5FAA'],  // the two colours that change to match a couple's motif
  keep: ['#9CC46B'],  // the grass beside the road
  events: {
    sign: { wedding: 'KASAL', debut: 'DEBUT', birthday: 'BIRTHDAY', binyag: 'BINYAG', anniversary: 'ANIBERSARYO', other: 'TARA NA' },
    road: { wedding: 'PAPUNTANG FOREVER…', binyag: 'PAPUNTANG BINYAG…', anniversary: 'PAPUNTANG FOREVER…', company: 'BIYAHE NA TAYO…', other: 'PAPUNTANG PARTY…' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: linear-gradient(#FFD45C 0%, #FFB347 55%, #6B6F76 55%); color: #1E1A16; font-family: 'DM Sans', sans-serif`,
  css: `.sign{transform-style:preserve-3d;transition:transform .9s cubic-bezier(.3,1.4,.5,1) .5s}.open .sign{transform:rotateX(180deg)}.face{position:absolute;inset:0;backface-visibility:hidden;display:flex;align-items:center;justify-content:center;border-radius:6px}.back{transform:rotateX(180deg)}.lamp{fill:#7A7F86;transition:fill .3s}.open .lamp{fill:#FFF6C8;filter:drop-shadow(0 0 14px #FFE680)}.beam{opacity:0;transition:opacity .6s .3s}.open .beam{opacity:.5}@keyframes road{to{transform:translateY(80px)}}.road{animation:road .8s linear infinite}.closed .road{animation-play-state:paused}@keyframes idle{50%{transform:translateY(2px)}}.jeep{animation:idle .25s linear infinite}`,
  scene: `
<svg class="road" aria-hidden="true" style="position: absolute; left: 50%; top: 380px; margin-left: -6px" width="12" height="560" viewBox="0 0 12 560"><g fill="#F4F1E8"><rect y="0" width="12" height="40"/><rect y="80" width="12" height="40"/><rect y="160" width="12" height="40"/><rect y="240" width="12" height="40"/><rect y="320" width="12" height="40"/><rect y="400" width="12" height="40"/><rect y="480" width="12" height="40"/></g></svg>
<div class="jeep" style="position: absolute; left: 50%; margin-left: -175px; top: 120px; width: 350px; height: 300px">
<div style="position: absolute; left: 25px; right: 25px; top: 0; height: 56px; perspective: 600px"><div class="sign" style="position: relative; width: 100%; height: 100%">
<div class="face" data-fit style="background: #1E1A16; color: #F4C430; font-family: 'Anton', sans-serif; font-size: 26px; letter-spacing: .06em">{{sign}} · {{PLACE}}</div>
<div class="face back" data-fit style="background: #F4F1E8; color: #D7263D; font-family: 'Anton', sans-serif; font-size: 26px; letter-spacing: .04em">{{NAMES}}</div>
</div></div>
<svg aria-hidden="true" style="position: absolute; left: 0; top: 50px" width="350" height="250" viewBox="0 0 350 250"><path class="beam" d="M60 205 L-40 250 L120 250Z M290 205 L390 250 L230 250Z" fill="#FFF6C8"/><rect x="20" y="10" width="310" height="200" rx="18" fill="#C9CED6"/><rect x="40" y="24" width="128" height="86" rx="8" fill="#3B4F63"/><rect x="182" y="24" width="128" height="86" rx="8" fill="#3B4F63"/><rect x="120" y="122" width="110" height="40" rx="6" fill="#9AA1AA"/><rect x="128" y="128" width="6" height="28" fill="#6B7178"/><rect x="142" y="128" width="6" height="28" fill="#6B7178"/><rect x="156" y="128" width="6" height="28" fill="#6B7178"/><rect x="170" y="128" width="6" height="28" fill="#6B7178"/><rect x="184" y="128" width="6" height="28" fill="#6B7178"/><rect x="198" y="128" width="6" height="28" fill="#6B7178"/><rect x="212" y="128" width="6" height="28" fill="#6B7178"/><rect x="20" y="168" width="310" height="8" fill="#D7263D"/><rect x="20" y="178" width="310" height="6" fill="#F4C430"/><rect x="20" y="186" width="310" height="6" fill="#1B5FAA"/><circle class="lamp" cx="70" cy="142" r="22"/><circle class="lamp" cx="280" cy="142" r="22"/><rect x="10" y="200" width="330" height="22" rx="6" fill="#8C939B"/><rect x="40" y="222" width="40" height="22" rx="4" fill="#1E1A16"/><rect x="270" y="222" width="40" height="22" rx="4" fill="#1E1A16"/></svg>
</div>
<div style="position: absolute; left: 20px; right: 20px; top: 470px; padding: 20px; border-radius: 16px; background: #FFFFFF; text-align: center">
<p class="rv" style="--d: 1.2s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #D7263D">SAKAY NA! · {{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.4s; margin: 6px 0 0; font-family: 'Anton', sans-serif; font-weight: 400; font-size: 44px; line-height: 1.02">{{NAMES}}</h1>
<p class="rv" style="--d: 1.6s; margin: 8px 0 0; font-size: 15px; font-weight: 700">{{date}} · Route: {{place}}</p>
<p class="rv" style="--d: 1.7s; margin: 4px 0 0; font-size: 13px; color: #6B6158">Bayad po sa pagdalo. Kindly reply by {{deadline}}.</p>
</div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 500px; margin: 0; text-align: center; font-family: 'Anton', sans-serif; font-size: 30px; color: #1E1A16; letter-spacing: .03em">{{road}}</p>
`,
  open: { label: 'PARA PO!', style: `padding: 15px 30px; border: 3px solid #1E1A16; border-radius: 999px; background: #F4C430; color: #1E1A16; font-family: 'Anton', sans-serif; font-size: 20px; letter-spacing: .06em` },
  rsvp: { style: `border-radius: 999px; background: #D7263D; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: none; border-radius: 999px; background: #F4F1E8; color: #1E1A16` },
  invite,
  // colours and type for the chat
  chat: {
    bg: '#FFF1C9',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#1E1A16',
    me: '#C81F35',
    meInk: '#FFFFFF',
    accent: '#B81A2F',
    line: '#F0CF7A',
    mute: '#6B6158',
    mono: '#1B5FAA',
    body: "'DM Sans', sans-serif",
    display: "'Anton', sans-serif",
    radius: '999px'
  },
  chatCss: `header::after{content:'';display:block;height:12px;background:linear-gradient(#D7263D 0 4px,#F4C430 4px 8px,#1B5FAA 8px)}`
};
