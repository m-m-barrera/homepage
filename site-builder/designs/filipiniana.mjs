// Filipiniana. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'filipiniana',
  name: 'Filipiniana',
  motif: ['#2E4A2C', '#9A7530'],  // the two colours that change to match a couple's motif
  events: { kicker: { wedding: 'IKAKASAL NA', debut: 'DISIOTSO NA', other: '{{INVITED}}' } },
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #F7F1E3; color: #2E3B2C; font-family: 'Cormorant Garamond', serif`,
  css: `.calado{height:18px;background-color:#2E4A2C;background-image:radial-gradient(circle at 50% 50%,#F7F1E3 2.5px,transparent 3px),radial-gradient(circle at 0 0,#F7F1E3 1.6px,transparent 2px);background-size:14px 14px,14px 14px;background-position:0 2px,7px 9px}.slat{position:absolute;left:50%;bottom:0;width:44px;height:210px;margin-left:-22px;transform-origin:50% 100%;border-radius:22px 22px 4px 4px;background:#FCF8EE;border:1.5px solid #9A7530;box-sizing:border-box;background-image:radial-gradient(circle,#D9C38A 2px,transparent 2.5px);background-size:12px 12px;transform:rotate(0);transition:transform .9s cubic-bezier(.3,1.3,.5,1)}.open .slat{transform:rotate(var(--r));transition-delay:var(--i)}.fanph{opacity:0;transform:scale(.6);transition:all .6s ease}.open .fanph{opacity:1;transform:none;transition-delay:.9s}@keyframes wob{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}.closed .fan{animation:wob 1.8s ease-in-out infinite}`,
  scene: `
<div class="calado" aria-hidden="true"></div>
<p class="rv" style="--d: .3s; margin: 18px 0 0; text-align: center; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .35em; color: #9A7530">{{kicker}}</p>
<div class="fan" style="position: absolute; left: 0; right: 0; top: 70px; height: 250px; transform-origin: 50% 100%"><div class="slat" style="--r: -72deg; --i: 0.00s"></div><div class="slat" style="--r: -54deg; --i: 0.06s"></div><div class="slat" style="--r: -36deg; --i: 0.12s"></div><div class="slat" style="--r: -18deg; --i: 0.18s"></div><div class="slat" style="--r: 0deg; --i: 0.24s"></div><div class="slat" style="--r: 18deg; --i: 0.30s"></div><div class="slat" style="--r: 36deg; --i: 0.36s"></div><div class="slat" style="--r: 54deg; --i: 0.42s"></div><div class="slat" style="--r: 72deg; --i: 0.48s"></div>
<div class="fanph" style="position: absolute; left: 50%; bottom: -54px; width: 128px; height: 128px; margin-left: -64px; padding: 5px; border-radius: 50%; background: #9A7530"><div data-photo style="width: 100%; height: 100%; border-radius: 50%; background: #E4D9BF; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #5E6A5A">{{photo}}</div></div>
</div>
<div style="position: absolute; left: 0; right: 0; top: 400px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center">
<h1 data-fit class="rv" style="--d: 1.3s; margin: 0; font-weight: 700; font-size: 44px; line-height: 1.05">{{first}} <span style="font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 50px; color: #9A7530">&amp;</span> {{second}}</h1>
<p class="rv" style="--d: 1.5s; margin: 0; font-size: 22px; font-style: italic">{{dateFil}}</p>
<p class="rv" style="--d: 1.7s; margin: 0; font-size: 19px; font-weight: 600">{{place}}</p>
<p class="rv" style="--d: 1.9s; margin: 6px 0 0; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #5E6A5A">Sagutin bago ang {{deadlineFil}} · Kindly reply by {{deadline}}</p>
</div>
<div class="calado" aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0"></div>
`,
  open: { label: 'Buksan ang abaniko', style: `padding: 15px 28px; border: none; border-radius: 6px; background: #2E4A2C; color: #FCF8EE; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 6px; background: #2E4A2C; color: #FCF8EE; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #2E4A2C; border-radius: 6px; background: transparent; color: #2E4A2C` },
  invite: worlds['filipiniana'],
  // colours and type for the chat
  chat: {
    bg: '#F7F1E3',
    head: '#FCF8EE',
    them: '#FFFFFF',
    ink: '#2E3B2C',
    me: '#2E4A2C',
    meInk: '#FCF8EE',
    accent: '#2E4A2C',
    line: '#DCCFAE',
    mute: '#5E6A5A',
    mono: '#8A6727',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '6px'
  },
  chatCss: `header::after{content:'';display:block;height:12px;background-color:#2E4A2C;background-image:radial-gradient(circle at 50% 50%,#F7F1E3 2px,transparent 2.5px);background-size:12px 12px}`
};
