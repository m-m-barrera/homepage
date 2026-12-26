// Love Letter. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'typewriter',
  name: 'Love Letter',
  motif: ['#9C2F2F', '#8A7A5E'],  // the two colours that change to match a couple's motif
  events: { line: { wedding: 'You are invited.', other: 'Join our {{event}}.' } },
  fonts: 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Homemade+Apple&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #E9E2D5; color: #2B2622; font-family: 'DM Sans', sans-serif`,
  css: `.paper{transform:translateY(300px);transition:transform 1s ease}.open .paper{transform:none}.tl{overflow:hidden;white-space:nowrap;width:0;border-right:2px solid transparent}.open .t0{animation:ty 1s steps(9) 1.0s forwards}.open .t1{animation:ty 1s steps(23) 2.1s forwards}.open .t2{animation:ty 1s steps(14) 3.2s forwards}.open .t3{animation:ty 1s steps(14) 4.3s forwards}.open .t4{animation:ty 1s steps(14) 5.4s forwards}@keyframes ty{from{width:0}to{width:100%}}@media (prefers-reduced-motion: reduce){.open .tl{width:100%}}`,
  scene: `
<div class="paper" style="position: absolute; left: 34px; right: 34px; top: 60px; height: 470px; padding: 30px 24px; background: #FFFDF6; box-shadow: 0 10px 24px rgba(0,0,0,.15); font-family: 'Courier Prime', monospace; color: #2B2622"><p data-fit class="tl t0" style="margin: 0 0 12px; font-size: 22px; font-weight: 700">Dear you,</p><p data-fit class="tl t1" style="margin: 0 0 12px; font-size: 18px; font-weight: 400">{{line}}</p><p data-fit class="tl t2" style="margin: 0 0 12px; font-size: 18px; font-weight: 400">{{date}}.</p><p data-fit class="tl t3" style="margin: 0 0 12px; font-size: 18px; font-weight: 400">{{place}}.</p><p data-fit class="tl t4" style="margin: 0 0 12px; font-size: 18px; font-weight: 400">Kindly reply by {{deadline}}.</p>
<p data-fit class="rv" style="--d: 6.8s; position: absolute; left: 24px; right: 24px; bottom: 62px; margin: 0; text-align: right; font-family: 'Homemade Apple', cursive; font-size: 30px; line-height: 2; color: #9C2F2F">{{names}}</p></div>
<div aria-hidden="true" style="position: absolute; left: 14px; right: 14px; top: 560px; height: 130px; border-radius: 20px 20px 10px 10px; background: #3D3B38; box-shadow: 0 -4px 0 #5A5753 inset"><div style="display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; padding: 26px 18px"><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span><span style="height: 20px; border-radius: 50%; background: #5A5753"></span></div></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 200px; margin: 0; text-align: center; font-family: 'Homemade Apple', cursive; font-size: 28px; font-style: italic; color: #2B2622">Fresh off the typewriter…</p>
`,
  open: { label: 'Start typing', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #9C2F2F; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #9C2F2F; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #9C2F2F; border-radius: 999px; background: #E9E2D5; color: #9C2F2F` },
  invite: worlds['typewriter'],
  // colours and type for the chat
  chat: {
    bg: '#E9E2D5',
    head: '#FFFDF6',
    them: '#FFFDF6',
    ink: '#2B2622',
    me: '#9C2F2F',
    meInk: '#FFFFFF',
    accent: '#9C2F2F',
    line: '#D2C7B3',
    mute: '#625A50',
    mono: '#9C2F2F',
    body: "'DM Sans', sans-serif",
    display: "'Courier Prime', monospace",
    radius: '8px'
  },
  chatCss: ``
};
