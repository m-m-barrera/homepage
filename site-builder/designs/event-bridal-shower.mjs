// Tea party. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-bridal-shower',
  name: 'Tea party',
  motif: ['#D9A5B3', '#C98B5E'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=Pinyon+Script&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #F7EEF0; color: #5A3A45; font-family: 'DM Sans', sans-serif`,
  css: `.pot{transform-origin:150px 100px;transition:transform .7s ease}.open .pot{transform:translate(-80px,-14px) rotate(35deg)}.stream{transform:scaleY(0);transform-origin:top;transition:transform .5s ease .5s}.open .stream{transform:scaleY(1)}.fill{transform:scaleY(.1);transform-origin:bottom;transition:transform 1.2s ease .7s}.open .fill{transform:none}@keyframes steam{0%{opacity:0;transform:translateY(8px)}50%{opacity:.6}100%{opacity:0;transform:translateY(-30px)}}.st{opacity:0}.open .st{animation:steam 2.6s ease-in-out infinite 1.8s}`,
  scene: `
<svg aria-hidden="true" style="overflow: visible; position: absolute; left: 50%; top: 60px; margin-left: -150px" width="300" height="260" viewBox="0 0 300 260">
<g class="pot"><path d="M150 40 C 210 40 230 80 226 120 C 222 150 196 160 150 160 C 104 160 78 150 74 120 C 70 80 90 40 150 40Z" fill="#FFFFFF" stroke="#D9A5B3" stroke-width="3"/><path d="M226 90 C 250 70 268 60 276 58" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/><path d="M226 90 C 250 70 268 60 276 58" stroke="#D9A5B3" stroke-width="3" fill="none"/><circle cx="150" cy="34" r="10" fill="#D9A5B3"/><path d="M110 100 Q150 120 190 100" stroke="#E7B6C4" stroke-width="6" fill="none"/></g>
<rect class="stream" x="193" y="116" width="7" height="112" fill="#C98B5E"/>
<path class="st" d="M150 190 C 140 175 160 168 150 150" stroke="#C9A9B3" stroke-width="3" fill="none"/>
<path class="st" style="animation-delay: 2.4s" d="M180 190 C 170 175 190 168 180 150" stroke="#C9A9B3" stroke-width="3" fill="none"/></svg>
<div style="position: absolute; left: 50%; top: 260px; width: 150px; height: 70px; margin-left: -60px; border-radius: 0 0 70px 70px; background: #FFFFFF; border: 3px solid #D9A5B3; border-top: none; overflow: hidden"><div class="fill" style="position: absolute; left: 0; right: 0; bottom: 0; height: 56px; background: #C98B5E"></div></div>
<div style="position: absolute; left: 50%; top: 326px; width: 210px; height: 14px; margin-left: -90px; border-radius: 50%; background: #E7B6C4"></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 400px; margin: 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 28px">Spill the tea…</p>
<div style="position: absolute; left: 20px; right: 20px; top: 390px; text-align: center">
<p class="rv" style="--d: 1.60s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #A84D67">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.75s; margin: 8px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 68px; line-height: 1.25">{{names}}</h1>
<p class="rv" style="--d: 1.90s; margin: 4px 0 0; font-family: 'Pinyon Script', cursive; font-size: 24px; line-height: 1.2; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 22px">Tea, treats &amp; good company</p>
<p class="rv" style="--d: 2.05s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.20s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.35s; margin: 4px 0 0; font-size: 14px; color: #7D5A66">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Pour the tea', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #A84D67; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #A84D67; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #A84D67; border-radius: 999px; background: transparent; color: #A84D67` },
  invite: worlds['event-bridal-shower'],
  // colours and type for the chat
  chat: {
    bg: '#F7EEF0',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#5A3A45',
    me: '#A84D67',
    meInk: '#FFFFFF',
    accent: '#A84D67',
    line: '#EBD3DA',
    mute: '#7D5A66',
    mono: '#A84D67',
    body: "'DM Sans', sans-serif",
    display: "'Pinyon Script', cursive",
    radius: '18px'
  },
  chatCss: `.who b{font-size:26px;font-weight:400}`
};
