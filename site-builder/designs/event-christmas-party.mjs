// Parol Night. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-christmas-party',
  name: 'Parol Night',
  motif: ['#E63946', '#FFD166'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #0F2A23; color: #FFF4E0; font-family: 'DM Sans', sans-serif`,
  css: `.parol{fill:#2B4A3F;transition:fill .6s ease .2s}.open .parol{fill:#E63946}.inner{fill:#1F3A31;transition:fill .6s ease .5s}.open .inner{fill:#FFD166}.lt{fill:#4A6358}.open .lt{animation:blink 1s steps(2) infinite;animation-delay:var(--i)}@keyframes blink{0%{fill:#FFF4B0}50%{fill:#7BDFF2}}.glow{opacity:0;transition:opacity 1s ease .6s}.open .glow{opacity:1}@keyframes swing{50%{transform:rotate(3deg)}}.sw{transform-origin:50% 0;animation:swing 3s ease-in-out infinite}`,
  scene: `
<div class="glow" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 28%, rgba(255,209,102,.35) 0%, transparent 55%)"></div>
<svg class="sw" aria-hidden="true" style="position: absolute; left: 50%; top: 0; margin-left: -100px" width="200" height="330" viewBox="0 0 200 330"><line x1="100" y1="0" x2="100" y2="40" stroke="#C9B48A" stroke-width="2"/><g transform="translate(0,40)"><polygon class="parol" points="100.0,10.0 122.3,69.3 185.6,72.2 136.1,111.7 152.9,172.8 100.0,138.0 47.1,172.8 63.9,111.7 14.4,72.2 77.7,69.3"/><circle class="inner" cx="100" cy="100" r="30"/><circle class="lt" style="--i: 0.00s" cx="100.0" cy="30.0" r="5"/><circle class="lt" style="--i: 0.12s" cx="135.0" cy="39.4" r="5"/><circle class="lt" style="--i: 0.24s" cx="160.6" cy="65.0" r="5"/><circle class="lt" style="--i: 0.36s" cx="170.0" cy="100.0" r="5"/><circle class="lt" style="--i: 0.48s" cx="160.6" cy="135.0" r="5"/><circle class="lt" style="--i: 0.60s" cx="135.0" cy="160.6" r="5"/><circle class="lt" style="--i: 0.72s" cx="100.0" cy="170.0" r="5"/><circle class="lt" style="--i: 0.84s" cx="65.0" cy="160.6" r="5"/><circle class="lt" style="--i: 0.96s" cx="39.4" cy="135.0" r="5"/><circle class="lt" style="--i: 1.08s" cx="30.0" cy="100.0" r="5"/><circle class="lt" style="--i: 1.20s" cx="39.4" cy="65.0" r="5"/><circle class="lt" style="--i: 1.32s" cx="65.0" cy="39.4" r="5"/><path d="M70 180 L60 280 M100 185 L100 290 M130 180 L140 280" stroke="#E63946" stroke-width="4"/></g></svg>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 390px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-style: italic; font-size: 28px">Someone, light the parol…</p>
<div style="position: absolute; left: 20px; right: 20px; top: 370px; text-align: center">
<p class="rv" style="--d: 1.10s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #FFD166">MALIGAYANG PASKO</p>
<h1 data-fit class="rv" style="--d: 1.25s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.40s; margin: 4px 0 0; font-family: 'Fraunces', serif; font-size: 24px; line-height: 1.2; font-style: italic">{{turns}}</p>
<p class="rv" style="--d: 1.55s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.85s; margin: 4px 0 0; font-size: 14px; color: #C9D8D0">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Light the parol', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #C92A38; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #FFD166; color: #0F2A23; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FFD166; border-radius: 999px; background: transparent; color: #FFD166` },
  invite: worlds['event-christmas-party'],
  // colours and type for the chat
  chat: {
    bg: '#0F2A23',
    head: '#15372E',
    them: '#1C453A',
    ink: '#FFF4E0',
    me: '#FFD166',
    meInk: '#0F2A23',
    accent: '#FFD166',
    line: '#2F6152',
    mute: '#C9D8D0',
    mono: '#FFD166',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
