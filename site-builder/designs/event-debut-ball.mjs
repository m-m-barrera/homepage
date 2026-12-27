// Royal ball. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/debuts.mjs';

export default {
  id: 'event-debut-ball',
  name: 'Royal ball',
  motif: ['#1E2F63', '#D9B45B'],  // the two colours that change to match a client's motif
  keep: [],
  fonts: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: radial-gradient(circle at 50% 24%,#2C4284,#16234C 62%); color: #F6EFDF; font-family: 'DM Sans', sans-serif`,
  css: `.ch{transform:translateY(-172px);transition:transform 1.5s cubic-bezier(.3,1.25,.5,1)}.open .ch{transform:none}.gl{opacity:0;transition:opacity .4s ease}.open .gl{opacity:1;transition-delay:var(--i)}.open circle.gl{opacity:.28}.hall{opacity:.25;transition:opacity 1.6s ease 1.4s}.open .hall{opacity:.6}`,
  scene: `
<svg aria-hidden="true" viewBox="0 0 390 780" width="390" height="780" style="position: absolute; left: 50%; top: 0; margin-left: -195px; overflow: visible; pointer-events: none"><g class="hall" fill="none" stroke="#5C76BE" stroke-width="2"><path d="M14 436V210A50 50 0 0 1 114 210V436ZM276 436V210A50 50 0 0 1 376 210V436ZM64 160V436M326 160V436M14 286H114M276 286H376M14 362H114M276 362H376"/></g></svg>
<svg aria-hidden="true" viewBox="0 0 390 780" width="390" height="780" style="position: absolute; left: 50%; top: 0; margin-left: -195px; overflow: visible; pointer-events: none"><g class="ch"><path d="M195 -200V52" stroke="#D9B45B" stroke-width="4"/><path d="M195 -190V50" stroke="#8C6F2E" stroke-width="4" stroke-dasharray="3 9"/><path d="M183 52H207L212 74H178Z" fill="#D9B45B"/><g fill="none" stroke="#D9B45B" stroke-width="5" stroke-linecap="round"><path d="M195 74V150M195 146C150 176 84 164 76 118M195 146C240 176 306 164 314 118M195 136C172 154 136 146 132 106M195 136C218 154 254 146 258 106"/></g><g fill="none" stroke="#C9D6F2" stroke-width="1.500"><path d="M178 74Q120 128 76 122M212 74Q270 128 314 122M182 74Q150 112 132 110M208 74Q240 112 258 110M76 130Q135 214 195 176Q255 214 314 130"/></g><path d="M63 118H89L83 127H69Z" fill="#D9B45B"/><g transform="translate(76 118)"><path d="M-5 0H5V-24H-5Z" fill="#F6EFDF"/><circle class="gl" style="--i: 1.1s" cy="-34" r="24" fill="#FFD98A" opacity=".28"/><path class="gl" style="--i: 1.1s" d="M0 -46Q8 -34 4 -28Q0 -23 -4 -28Q-8 -34 0 -46Z" fill="#FFE9B0"/></g><path d="M119 106H145L139 115H125Z" fill="#D9B45B"/><g transform="translate(132 106)"><path d="M-5 0H5V-24H-5Z" fill="#F6EFDF"/><circle class="gl" style="--i: 1.2s" cy="-34" r="24" fill="#FFD98A" opacity=".28"/><path class="gl" style="--i: 1.2s" d="M0 -46Q8 -34 4 -28Q0 -23 -4 -28Q-8 -34 0 -46Z" fill="#FFE9B0"/></g><path d="M182 96H208L202 105H188Z" fill="#D9B45B"/><g transform="translate(195 96)"><path d="M-5 0H5V-24H-5Z" fill="#F6EFDF"/><circle class="gl" style="--i: 1.3s" cy="-34" r="24" fill="#FFD98A" opacity=".28"/><path class="gl" style="--i: 1.3s" d="M0 -46Q8 -34 4 -28Q0 -23 -4 -28Q-8 -34 0 -46Z" fill="#FFE9B0"/></g><path d="M245 106H271L265 115H251Z" fill="#D9B45B"/><g transform="translate(258 106)"><path d="M-5 0H5V-24H-5Z" fill="#F6EFDF"/><circle class="gl" style="--i: 1.5s" cy="-34" r="24" fill="#FFD98A" opacity=".28"/><path class="gl" style="--i: 1.5s" d="M0 -46Q8 -34 4 -28Q0 -23 -4 -28Q-8 -34 0 -46Z" fill="#FFE9B0"/></g><path d="M301 118H327L321 127H307Z" fill="#D9B45B"/><g transform="translate(314 118)"><path d="M-5 0H5V-24H-5Z" fill="#F6EFDF"/><circle class="gl" style="--i: 1.6s" cy="-34" r="24" fill="#FFD98A" opacity=".28"/><path class="gl" style="--i: 1.6s" d="M0 -46Q8 -34 4 -28Q0 -23 -4 -28Q-8 -34 0 -46Z" fill="#FFE9B0"/></g><circle cx="195" cy="150" r="13" fill="#D9B45B"/><path transform="translate(76 130) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(104 164) scale(0.9)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(132 118) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(140 184) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(168 184) scale(0.9)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(195 166) scale(1.5)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(222 184) scale(0.9)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(250 184) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(258 118) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(286 164) scale(0.9)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/><path transform="translate(314 130) scale(1)" d="M0 0L5 11L0 24L-5 11Z" fill="#DCE6FA"/></g></svg>
<div style="position: absolute; left: 20px; right: 20px; top: 222px; text-align: center">
<div class="rv" data-photo style="--d: 1.3s; margin: 0 auto; display: flex; align-items: center; justify-content: center; width: 150px; height: 190px; border-radius: 50%; background: #2A3E7C; box-shadow: 0 0 0 4px #16234C, 0 0 0 7px #D9B45B">{{photo}}</div>
<div style="height: 28px"></div>
<p class="rv" style="--d: 1.8s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #E6C878">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 2s; margin: 8px 0 0; font-family: 'Cinzel', serif; font-weight: 400; font-size: 38px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 2.2s; margin: 4px 0 0; font-family: 'Cinzel', serif; font-size: 19px; line-height: 1.2; color: #E6C878">{{turns}}</p>
<p class="rv" style="--d: 2.4s; margin: 12px 0 0; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p>
<p class="rv" style="--d: 2.5s; margin: 4px 0 0; font-size: 14px; color: #C3CCE6">Kindly reply by {{deadline}}</p></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 300px; margin: 0; text-align: center; font-family: 'Cinzel', serif; font-size: 28px; line-height: 1.25">The ballroom<br>is waiting…</p>
`,
  open: { label: 'Light the chandelier', style: `padding: 15px 30px; border: none; font-size: 16px; box-shadow: 0 6px 16px rgba(0,0,0,.18); border-radius: 999px; background: #D9B45B; color: #16234C; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  rsvp: { style: `border: none; font-size: 15px; border-radius: 999px; background: #D9B45B; color: #16234C; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  again: { style: `border: 1.5px solid #D9B45B; border-radius: 999px; background: #16234C; color: #E6C878; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  invite: worlds['event-debut-ball'],
  // colours and type for the chat
  chat: {
    bg: '#16234C',
    head: '#1D2C5C',
    them: '#2A3B73',
    ink: '#F6EFDF',
    me: '#D9B45B',
    meInk: '#16234C',
    accent: '#E6C878',
    line: '#40528F',
    mute: '#C3CCE6',
    mono: '#E6C878',
    body: "'DM Sans', sans-serif",
    display: "'Cinzel', serif",
    radius: '8px'
  },
  chatCss: ``
};
