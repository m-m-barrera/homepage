// Rustic Garden. Words in {{double braces}} are filled in from the couple's details.
import invite from '../worlds/rustic.mjs';

export default {
  id: 'rustic',
  name: 'Rustic Garden',
  motif: ['#5E6B4E', '#A5673F'],  // the two colours that change to match a couple's motif
  keep: ['#FFD98A', '#FFC75A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #2C3027; color: #3B3A2E; font-family: 'Cormorant Garamond', serif; transition: background 1.2s ease .4s`,
  css: `.open{background:#F3EEE4!important}.bulb{fill:#57594B;transition:fill .3s ease,filter .3s ease}.open .bulb{fill:#FFD98A;filter:drop-shadow(0 0 8px #FFC75A);transition-delay:var(--i);animation:tw 2.6s ease-in-out infinite;animation-delay:calc(var(--i) + 1.4s)}@keyframes tw{50%{opacity:.45}}@keyframes sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}.vine{transform-origin:50% 0;animation:sway 5s ease-in-out infinite}.hint{transition:opacity .4s}.open .hint{opacity:0}`,
  scene: `
<svg aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: auto" viewBox="0 0 390 80"><path d="M0 8 Q 195 100 390 8" stroke="#8A7A62" stroke-width="1.5" fill="none"/><circle class="bulb" style="--i: 0.00s" cx="22" cy="20" r="7"/><circle class="bulb" style="--i: 0.12s" cx="70" cy="40" r="7"/><circle class="bulb" style="--i: 0.24s" cx="120" cy="52" r="7"/><circle class="bulb" style="--i: 0.36s" cx="170" cy="58" r="7"/><circle class="bulb" style="--i: 0.48s" cx="220" cy="58" r="7"/><circle class="bulb" style="--i: 0.60s" cx="270" cy="52" r="7"/><circle class="bulb" style="--i: 0.72s" cx="320" cy="40" r="7"/><circle class="bulb" style="--i: 0.84s" cx="368" cy="20" r="7"/></svg>
<svg class="vine" aria-hidden="true" style="position: absolute; left: 4px; top: 30px" width="50" height="150" viewBox="0 0 50 150"><path d="M25 0 V150" stroke="#7C8C6E" stroke-width="1.5"/><g fill="#8A9A7B"><ellipse cx="15" cy="30" rx="10" ry="5" transform="rotate(-30 15 30)"/><ellipse cx="35" cy="58" rx="10" ry="5" transform="rotate(30 35 58)"/><ellipse cx="15" cy="86" rx="10" ry="5" transform="rotate(-30 15 86)"/><ellipse cx="35" cy="114" rx="10" ry="5" transform="rotate(30 35 114)"/></g></svg>
<svg class="vine" aria-hidden="true" style="position: absolute; right: 4px; top: 30px; animation-delay: -2.4s" width="50" height="120" viewBox="0 0 50 120"><path d="M25 0 V120" stroke="#7C8C6E" stroke-width="1.5"/><g fill="#8A9A7B"><ellipse cx="35" cy="28" rx="10" ry="5" transform="rotate(30 35 28)"/><ellipse cx="15" cy="56" rx="10" ry="5" transform="rotate(-30 15 56)"/><ellipse cx="35" cy="84" rx="10" ry="5" transform="rotate(30 35 84)"/></g></svg>
<p class="hint" style="position: absolute; left: 0; right: 0; top: 360px; margin: 0; text-align: center; font-size: 30px; font-style: italic; color: #E9DFC9">Something is glowing<br>in the garden…</p>
<div style="position: absolute; left: 0; right: 0; top: 100px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
<div class="rv" style="--d: 1.3s; padding: 8px; background: #FBF8F1; border-radius: 120px 120px 10px 10px; box-shadow: 0 10px 24px rgba(59,58,46,.18)"><div data-photo style="width: 220px; height: 290px; border-radius: 112px 112px 4px 4px; background: #D8D2BF; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #6B6656">{{photo}}</div></div>
<p class="rv" style="--d: 1.6s; margin: 8px 0 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #A5673F">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.8s; margin: 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 46px; line-height: 1.05">{{names}}</h1>
<p class="rv" style="--d: 2s; margin: 0; font-size: 24px; font-style: italic">{{date}} · {{place}}</p>
<p class="rv" style="--d: 2.1s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #6B6656">Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Turn on the lights', style: `padding: 15px 28px; border: 1.5px solid #E9DFC9; border-radius: 999px; background: transparent; color: #F3EEE4; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #5E6B4E; color: #FBF8F1; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #5E6B4E; border-radius: 999px; background: transparent; color: #5E6B4E` },
  // the full invitation: boughs over the card, and the garden lights again for the program
  invite,
  // colours and type for the chat
  chat: {
    bg: '#F3EEE4',
    head: '#FBF8F1',
    them: '#FBF8F1',
    ink: '#3B3A2E',
    me: '#56634A',
    meInk: '#FBF8F1',
    accent: '#56634A',
    line: '#D8D2BF',
    mute: '#6B6656',
    mono: '#8F5631',
    body: "'DM Sans', sans-serif",
    display: "'Pinyon Script', cursive",
    radius: '999px'
  },
  chatCss: ``
};
