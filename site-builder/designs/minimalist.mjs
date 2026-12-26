// Minimalist. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'minimalist',
  name: 'Minimalist',
  motif: ['#726B64', '#69727B'],  // the two colours that change to match a couple's motif
  boost: 12,  // its motif colours are almost grey, so let the couple's colours come through stronger
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@500;700&display=swap',
  stage: `background: #FFFFFF; color: #111111; font-family: 'Space Grotesk', sans-serif`,
  css: `.ln{position:absolute;left:50%;top:420px;width:8px;height:8px;margin-left:-4px;border-radius:4px;background:#111;transition:all .7s cubic-bezier(.7,0,.2,1)}.open .ln{left:24px;width:calc(100% - 48px);margin-left:0;top:78px;background:#726B64;height:3px;border-radius:0}.cl{clip-path:inset(0 0 100% 0);transform:translateY(30px);transition:clip-path .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}.open .cl{clip-path:inset(0 0 -25% 0);transform:none;transition-delay:var(--d)}.ph{transform:scaleY(0);transform-origin:top;transition:transform 1s cubic-bezier(.7,0,.2,1)}.open .ph{transform:none;transition-delay:1.6s}@keyframes pulse{50%{transform:scale(1.6)}}.closed .ln{animation:pulse 1.6s ease-in-out infinite}`,
  scene: `
<div class="ln" aria-hidden="true"></div>
<div class="rv" style="--d: .6s; position: absolute; left: 24px; right: calc(24px + var(--room, 0px)); top: 44px; display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; letter-spacing: .2em"><span>{{INVITED}}</span><span>{{dateShort}}</span></div>
<div style="position: absolute; left: 24px; right: 24px; top: 104px"><h1 style="margin: 0; font-weight: 700; font-size: 64px; line-height: .95; letter-spacing: -.03em"><span data-fit class="cl" style="--d: .8s; display: block">{{first}}</span>{{#second}}<span class="cl" style="--d: 1s; display: block; color: #726B64">and</span><span data-fit class="cl" style="--d: 1.2s; display: block">{{second}}</span>{{/second}}</h1></div>
<div class="ph" style="position: absolute; left: 24px; right: 24px; top: 312px; height: 262px"><div data-photo style="width: 100%; height: 100%; background: #E6E6E2; filter: grayscale(1); display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #6B6B6B">{{photo}}</div></div>
<div class="rv" style="--d: 2s; position: absolute; left: 24px; right: 24px; top: 590px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px"><div style="padding-top: 10px; border-top: 2px solid #111"><p style="margin: 0; font-size: 11px; letter-spacing: .2em; color: #6B6B6B">WHEN</p><p style="margin: 2px 0 0; font-size: 15px; font-weight: 700">{{weekday}}, {{monthDay}}</p></div><div style="padding-top: 10px; border-top: 2px solid #111"><p style="margin: 0; font-size: 11px; letter-spacing: .2em; color: #6B6B6B">WHERE</p><p style="margin: 2px 0 0; font-size: 15px; font-weight: 700">{{place}}</p></div><p style="grid-column: 1 / -1; margin: 0; font-size: 12px; color: #5F5F5F">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'OPEN', style: `padding: 14px 28px; border: 2px solid #111; border-radius: 0; background: #FFF; color: #111; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: .2em` },
  rsvp: { style: `background: #111; color: #FFF; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 2px solid #111; background: #FFF; color: #111` },
  invite: worlds['minimalist'],
  // colours and type for the chat
  chat: {
    bg: '#FFFFFF',
    head: '#FFFFFF',
    them: '#F2F2F2',
    ink: '#111111',
    me: '#111111',
    meInk: '#FFFFFF',
    accent: '#111111',
    line: '#DDDDDD',
    mute: '#5F5F5F',
    mono: '#726B64',
    body: "'Inter', sans-serif",
    display: "'Space Grotesk', sans-serif",
    radius: '0px'
  },
  chatCss: `.msg,.typing{border-radius:0}.compose input,.compose textarea,.send{border-radius:0}`
};
