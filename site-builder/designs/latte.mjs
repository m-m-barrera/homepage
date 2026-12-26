// Café Latte. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'latte',
  name: 'Café Latte',
  motif: ['#6F4A30', '#E9C48A'],  // the two colours that change to match a couple's motif
  keep: ['#8A5A3C', '#6F4A31', '#EAD7BE', '#F8EEDF'],
  events: { special: { wedding: 'Today’s special', other: 'Today’s special: {{event}}' } },
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #F1E7DA; color: #3A2A1E; font-family: 'DM Sans', sans-serif`,
  css: `.milk{transform:scale(0);transition:transform 1.4s cubic-bezier(.2,.7,.2,1) .2s}.open .milk{transform:scale(1)}.heart{opacity:0;transform:scale(.6);transition:all .9s ease 1.3s}.open .heart{opacity:1;transform:none}@keyframes steam{0%{opacity:0;transform:translateY(10px)}40%{opacity:.6}100%{opacity:0;transform:translateY(-40px)}}.st{animation:steam 3s ease-in-out infinite}`,
  scene: `
<svg aria-hidden="true" style="position: absolute; left: 50%; margin-left: -55px; top: 30px" width="110" height="80" viewBox="0 0 110 80"><path class="st" d="M30 70 C 20 50 40 40 30 20" stroke="#B9A48C" stroke-width="3" fill="none" stroke-linecap="round"/><path class="st" style="animation-delay: -1s" d="M55 70 C 45 50 65 40 55 20" stroke="#B9A48C" stroke-width="3" fill="none" stroke-linecap="round"/><path class="st" style="animation-delay: -2s" d="M80 70 C 70 50 90 40 80 20" stroke="#B9A48C" stroke-width="3" fill="none" stroke-linecap="round"/></svg>
<div style="position: absolute; left: 50%; top: 100px; width: 300px; height: 300px; margin-left: -150px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 14px 30px rgba(58,42,30,.15)">
<div style="position: absolute; inset: 34px; border-radius: 50%; background: #FAF6F0; box-shadow: inset 0 0 0 4px #EDE3D5"></div>
<div style="position: absolute; inset: 50px; border-radius: 50%; background: radial-gradient(circle, #8A5A3C 0%, #6F4A31 70%); overflow: hidden">
<div class="milk" style="position: absolute; inset: 34px; border-radius: 50%; background: #EAD7BE"></div>
<svg class="heart" aria-hidden="true" style="position: absolute; inset: 0" width="200" height="200" viewBox="0 0 200 200"><path d="M100 150 C 50 115 45 75 72 66 C 86 62 97 72 100 82 C 103 72 114 62 128 66 C 155 75 150 115 100 150Z" fill="#F8EEDF"/><text x="100" y="112" text-anchor="middle" font-family="Caveat, cursive" font-size="30" font-weight="700" fill="#8A5A3C">{{monogram}}</text></svg>
</div>
<div style="position: absolute; right: -30px; top: 110px; width: 50px; height: 70px; border: 12px solid #FFFFFF; border-left: none; border-radius: 0 40px 40px 0; box-sizing: border-box"></div>
</div>
<div style="position: absolute; left: 30px; right: 30px; top: 450px; padding: 22px 20px; border-radius: 14px; background: #2E2B28; color: #F4EDE2; text-align: center; box-shadow: inset 0 0 0 6px #6F4A30">
<p style="margin: 0; font-family: 'Caveat', cursive; font-size: 22px; color: #E9C48A">{{special}}</p>
<h1 data-fit class="rv" style="--d: 1.8s; margin: 4px 0 0; font-family: 'Caveat', cursive; font-weight: 700; font-size: 46px; line-height: 1">{{names}}</h1>
<p class="rv" style="--d: 2s; margin: 8px 0 0; font-family: 'Caveat', cursive; font-size: 24px">Served fresh: {{date}}</p>
<p class="rv" style="--d: 2.1s; margin: 4px 0 0; font-size: 13px; color: #CDBFAE">{{place}} · Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Pour the latte', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #6F4A30; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #6F4A30; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #6F4A30; border-radius: 999px; background: transparent; color: #6F4A30` },
  invite: worlds['latte'],
  // colours and type for the chat
  chat: {
    bg: '#F1E7DA',
    head: '#FBF5EC',
    them: '#FBF5EC',
    ink: '#3A2A1E',
    me: '#6F4A30',
    meInk: '#FFFFFF',
    accent: '#6F4A30',
    line: '#DCCAB3',
    mute: '#6E5A49',
    mono: '#8A5528',
    body: "'DM Sans', sans-serif",
    display: "'Caveat', cursive",
    radius: '999px'
  },
  chatCss: `.who b{font-weight:700;font-size:26px}`
};
