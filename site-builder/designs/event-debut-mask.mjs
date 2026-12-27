// Masquerade. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/debuts.mjs';

export default {
  id: 'event-debut-mask',
  name: 'Masquerade',
  motif: ['#6B2FA0', '#E0B65A'],  // the two colours that change to match a client's motif
  keep: [],
  fonts: 'https://fonts.googleapis.com/css2?family=Yeseva+One&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: radial-gradient(circle at 50% 34%,#3A1B5A,#1B0F2B 66%); color: #F7ECFA; font-family: 'DM Sans', sans-serif`,
  css: `.mk{transform:translateY(110px);transform-origin:195px 200px;transition:transform 1.3s cubic-bezier(.5,0,.2,1)}.open .mk{transform:translateY(-72px) scale(.62) rotate(-7deg)}.sp{opacity:0;transform:scale(0);transform-box:fill-box;transform-origin:50% 50%;transition:all .6s cubic-bezier(.3,1.6,.5,1)}.open .sp{opacity:1;transform:none;transition-delay:var(--i)}`,
  scene: `
<div style="position: absolute; left: 20px; right: 20px; top: 204px; text-align: center">
<div class="rv" data-photo style="--d: 0.9s; margin: 0 auto; display: flex; align-items: center; justify-content: center; width: 200px; height: 200px; border-radius: 50%; background: #472268; box-shadow: 0 0 0 4px #1B0F2B, 0 0 0 6px #E0B65A">{{photo}}</div>
<div style="height: 26px"></div>
<p class="rv" style="--d: 1.4s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #E9C878">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.6s; margin: 8px 0 0; font-family: 'Yeseva One', serif; font-weight: 400; font-size: 44px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.8s; margin: 4px 0 0; font-family: 'Yeseva One', serif; font-size: 22px; line-height: 1.2; color: #E9C878">{{turns}}</p>
<p class="rv" style="--d: 2s; margin: 12px 0 0; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p>
<p class="rv" style="--d: 2.1s; margin: 4px 0 0; font-size: 14px; color: #D0B9DE">Kindly reply by {{deadline}}</p></div>
<svg aria-hidden="true" viewBox="0 0 390 780" width="390" height="780" style="position: absolute; left: 50%; top: 0; margin-left: -195px; overflow: visible; pointer-events: none"><path class="sp" style="--i: 1s" d="M40 69L43 77L51 80L43 83L40 91L37 83L29 80L37 77Z" fill="#E0B65A"/><path class="sp" style="--i: 1.1s" d="M352 203L355 211L363 214L355 217L352 225L349 217L341 214L349 211Z" fill="#E0B65A"/><path class="sp" style="--i: 1.2s" d="M30 289L33 297L41 300L33 303L30 311L27 303L19 300L27 297Z" fill="#E0B65A"/><path class="sp" style="--i: 1.3s" d="M66 381L69 389L77 392L69 395L66 403L63 395L55 392L63 389Z" fill="#E0B65A"/><path class="sp" style="--i: 1.4s" d="M336 373L339 381L347 384L339 387L336 395L333 387L325 384L333 381Z" fill="#E0B65A"/><path class="sp" style="--i: 1.5s" d="M362 79L365 87L373 90L365 93L362 101L359 93L351 90L359 87Z" fill="#E0B65A"/><path class="sp" style="--i: 1.6s" d="M24 179L27 187L35 190L27 193L24 201L21 193L13 190L21 187Z" fill="#E0B65A"/><path class="sp" style="--i: 1.7s" d="M316 289L319 297L327 300L319 303L316 311L313 303L305 300L313 297Z" fill="#E0B65A"/><g class="mk"><g fill="#6B2FA0"><path d="M320 150Q352 60 322 -14Q372 50 346 160ZM330 154Q392 90 392 10Q414 90 356 168Z"/><path d="M308 146Q318 70 276 14Q336 60 332 152Z" fill="#8E4FC4"/></g><path d="M195 176C160 128 84 118 34 140C30 210 62 262 122 262C160 262 180 236 195 220C210 236 230 262 268 262C328 262 360 210 356 140C306 118 230 128 195 176Z" fill="#E0B65A"/><path d="M195 190C164 146 92 134 46 152C44 206 74 250 122 250C158 250 178 224 195 204C212 224 232 250 268 250C316 250 346 206 344 152C298 134 226 146 195 190Z" fill="none" stroke="#8A651F" stroke-width="2.500"/><path d="M76 192Q110 160 156 196Q118 226 76 192ZM314 192Q280 160 234 196Q272 226 314 192Z" fill="#1B0F2B"/><g fill="none" stroke="#8A651F" stroke-width="3" stroke-linecap="round"><path d="M70 170Q56 160 60 176Q66 190 74 180M320 170Q334 160 330 176Q324 190 316 180M96 232Q116 244 132 232M294 232Q274 244 258 232"/></g><path d="M195 134L208 156L195 180L182 156Z" fill="#8E4FC4" stroke="#F6E2AE" stroke-width="3"/><circle cx="108" cy="154" r="4" fill="#FFF3CF"/><circle cx="136" cy="160" r="4" fill="#FFF3CF"/><circle cx="254" cy="160" r="4" fill="#FFF3CF"/><circle cx="282" cy="154" r="4" fill="#FFF3CF"/></g></svg>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 460px; margin: 0; text-align: center; font-family: 'Yeseva One', serif; font-size: 30px; line-height: 1.25">Who’s behind<br>the mask?</p>
`,
  open: { label: 'Lift the mask', style: `padding: 15px 30px; border: none; font-size: 16px; box-shadow: 0 6px 16px rgba(0,0,0,.18); border-radius: 999px; background: #E0B65A; color: #1B0F2B; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  rsvp: { style: `border: none; font-size: 15px; border-radius: 999px; background: #E0B65A; color: #1B0F2B; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  again: { style: `border: 1.5px solid #E0B65A; border-radius: 999px; background: #1B0F2B; color: #E9C878; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  invite: worlds['event-debut-mask'],
  // colours and type for the chat
  chat: {
    bg: '#1B0F2B',
    head: '#281740',
    them: '#3A2358',
    ink: '#F7ECFA',
    me: '#E0B65A',
    meInk: '#1B0F2B',
    accent: '#E9C878',
    line: '#55377A',
    mute: '#D0B9DE',
    mono: '#E9C878',
    body: "'DM Sans', sans-serif",
    display: "'Yeseva One', serif",
    radius: '14px'
  },
  chatCss: ``
};
