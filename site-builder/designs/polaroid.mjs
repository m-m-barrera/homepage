// Instant Film. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'polaroid',
  name: 'Instant Film',
  motif: ['#B4532A', '#C9B9A3'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #EDE6DA; color: #2B2622; font-family: 'DM Sans', sans-serif`,
  css: `.pol{transform:rotate(-3deg)}.open .pol{animation:shake .45s ease-in-out 2}@keyframes shake{25%{transform:rotate(-7deg) translateX(-6px)}75%{transform:rotate(2deg) translateX(6px)}}.dev{position:absolute;inset:0;background:#1F1D1B;transition:opacity 3.2s ease 1s}.open .dev{opacity:0}.sep{filter:sepia(.9) contrast(.8);transition:filter 3.5s ease 1.2s}.open .sep{filter:none}@keyframes bob{50%{transform:rotate(-3deg) translateY(-6px)}}.closed .pol{animation:bob 2.4s ease-in-out infinite}`,
  scene: `
<p class="cover" style="position: absolute; left: 0; right: 0; top: 44px; margin: 0; text-align: center; font-family: 'Caveat', cursive; font-size: 30px">Fresh out of the camera…</p>
<div class="pol" style="position: absolute; left: 50%; top: 110px; width: 300px; margin-left: -150px; padding: 16px 16px 70px; background: #FFFEFA; box-shadow: 0 18px 36px rgba(43,38,34,.22)">
<div class="sep" style="position: relative; height: 300px; overflow: hidden"><div data-photo style="width: 100%; height: 100%; background: #C9B9A3; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #5A5048">{{photo}}</div><div class="dev" aria-hidden="true"></div></div>
<p class="rv" style="--d: 3.2s; position: absolute; left: 0; right: 0; bottom: 18px; margin: 0; text-align: center; font-family: 'Caveat', cursive; font-size: 30px; font-weight: 700">{{monogram}} · {{dateShort}}</p>
</div>
<div style="position: absolute; left: 0; right: 0; top: 530px; text-align: center">
<p class="rv" style="--d: 3.6s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #9C431F">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 3.8s; margin: 6px 0 0; font-family: 'Caveat', cursive; font-weight: 700; font-size: 50px; line-height: 1">{{names}}</h1>
<p class="rv" style="--d: 4s; margin: 8px 0 0; font-size: 15px; line-height: 1.5">{{date}} · {{place}}<br>Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Shake it', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #2B2622; color: #FFFEFA; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #A34822; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #2B2622; border-radius: 999px; background: transparent; color: #2B2622` },
  invite: worlds['polaroid'],
  // colours and type for the chat
  chat: {
    bg: '#EDE6DA',
    head: '#FFFEFA',
    them: '#FFFEFA',
    ink: '#2B2622',
    me: '#A34822',
    meInk: '#FFFFFF',
    accent: '#9C431F',
    line: '#D6CBB9',
    mute: '#655B50',
    mono: '#9C431F',
    body: "'DM Sans', sans-serif",
    display: "'Caveat', cursive",
    radius: '999px'
  },
  chatCss: `.who b{font-weight:700;font-size:26px}`
};
