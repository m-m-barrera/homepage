// Opening Night. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'theatre',
  name: 'Opening Night',
  motif: ['#8E1B22', '#C9A04E'],  // the two colours that change to match a couple's motif
  keep: ['#FFD98A'],
  fonts: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #1A0E0E; color: #F3E3C3; font-family: 'DM Sans', sans-serif`,
  css: `.b{fill:#FFD98A;animation:bl 1.5s steps(2) infinite;animation-delay:var(--t)}@keyframes bl{50%{opacity:.35}}.cl{transition:transform 1.4s cubic-bezier(.6,0,.3,1) .2s}.open .cl{transform:translateX(-102%)}.open .cr{transform:translateX(102%)}.beam{opacity:0;transition:opacity 1s ease 1s}.open .beam{opacity:1}`,
  scene: `
<svg aria-hidden="true" style="position: absolute; left: 0; top: 18px" width="100%" height="20" viewBox="0 0 390 20"><circle class="b" style="--t: 0.0s" cx="12.0" cy="10" r="5"/><circle class="b" style="--t: 0.1s" cx="36.6" cy="10" r="5"/><circle class="b" style="--t: 0.2s" cx="61.2" cy="10" r="5"/><circle class="b" style="--t: 0.3s" cx="85.8" cy="10" r="5"/><circle class="b" style="--t: 0.4s" cx="110.4" cy="10" r="5"/><circle class="b" style="--t: 0.5s" cx="135.0" cy="10" r="5"/><circle class="b" style="--t: 0.6s" cx="159.60000000000002" cy="10" r="5"/><circle class="b" style="--t: 0.7s" cx="184.20000000000002" cy="10" r="5"/><circle class="b" style="--t: 0.8s" cx="208.8" cy="10" r="5"/><circle class="b" style="--t: 0.9s" cx="233.4" cy="10" r="5"/><circle class="b" style="--t: 1.0s" cx="258.0" cy="10" r="5"/><circle class="b" style="--t: 1.1s" cx="282.6" cy="10" r="5"/><circle class="b" style="--t: 1.2s" cx="307.20000000000005" cy="10" r="5"/><circle class="b" style="--t: 1.3s" cx="331.8" cy="10" r="5"/><circle class="b" style="--t: 1.4s" cx="356.40000000000003" cy="10" r="5"/></svg>
<div style="position: absolute; left: 14px; right: 14px; top: 46px; height: 560px; overflow: hidden; border: 3px solid #C9A04E; border-radius: 160px 160px 0 0; background: #2B1414">
<div class="beam" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 30%, rgba(255,230,170,.35) 0%, transparent 60%)"></div>
<div style="position: absolute; left: 0; right: 0; top: 60px; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center">
<div data-photo style="width: 190px; height: 240px; border-radius: 95px; border: 3px solid #C9A04E; background: #4A2626; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #D8BFA0">{{photo}}</div>
<p style="margin: 8px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .24em; color: #C9A04E">OPENING NIGHT · {{INVITED}}</p>
<h1 data-fit style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 46px; line-height: 1">{{names}}</h1>
<p style="margin: 0; font-family: 'DM Serif Display', serif; font-style: italic; font-size: 22px">{{date}} · {{place}}</p>
<p style="margin: 0; font-size: 13px; color: #D8BFA0">Save your seat. Kindly reply by {{deadline}}.</p>
</div>
<div class="cl" aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 51%; background: repeating-linear-gradient(90deg, #8E1B22 0 14px, #6E1218 14px 28px); box-shadow: inset -10px 0 20px rgba(0,0,0,.4)"></div>
<div class="cl cr" aria-hidden="true" style="position: absolute; right: 0; top: 0; bottom: 0; width: 51%; background: repeating-linear-gradient(90deg, #6E1218 0 14px, #8E1B22 14px 28px); box-shadow: inset 10px 0 20px rgba(0,0,0,.4)"></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 40px; background: repeating-linear-gradient(90deg, #A3262E 0 30px, #7E1A20 30px 60px); border-bottom: 3px solid #C9A04E"></div>
</div>
`,
  open: { label: 'Raise the curtain', style: `padding: 15px 30px; border: 2px solid #C9A04E; border-radius: 4px; background: #1A0E0E; color: #F3E3C3; font-family: 'DM Serif Display', serif; font-size: 20px` },
  rsvp: { style: `border-radius: 4px; background: #C9A04E; color: #1A0E0E; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 2px solid #C9A04E; border-radius: 4px; background: transparent; color: #C9A04E` },
  invite: worlds['theatre'],
  // colours and type for the chat
  chat: {
    bg: '#1A0E0E',
    head: '#241313',
    them: '#3A1C1C',
    ink: '#F3E3C3',
    me: '#C9A04E',
    meInk: '#1A0E0E',
    accent: '#DDB866',
    line: '#5A2E2E',
    mute: '#D0B797',
    mono: '#D9B25F',
    body: "'DM Sans', sans-serif",
    display: "'DM Serif Display', serif",
    radius: '4px'
  },
  chatCss: `header{border-top:12px solid;border-image:repeating-linear-gradient(90deg,#8E1B22 0 14px,#6E1218 14px 28px) 12}`
};
