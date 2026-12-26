// Secret Garden. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'secret-garden',
  name: 'Secret Garden',
  motif: ['#3E5A36', '#8A6D3B'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F3F1E7; color: #2F3E2C; font-family: 'DM Sans', sans-serif`,
  css: `.cl{transition:transform 1.4s cubic-bezier(.6,0,.3,1) .2s}.open .cl{transform:translateX(-102%)}.open .cr{transform:translateX(102%)}`,
  scene: `
<div style="position: absolute; left: 20px; right: 20px; top: 80px; text-align: center; color: #2F3E2C"><div class="rv" data-photo style="--d: 1.2s; margin: 0 auto 14px; width: 170px; height: 190px; border-radius: 85px 85px 8px 8px; background: #DDE6D0; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #2F3E2C">{{photo}}</div><p class="rv" style="--d: 1.4s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #8A6D3B">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.6s; margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.8s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.9s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
<div class="cl" aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 51%; background: #3E5A36; background-image: radial-gradient(ellipse 14px 8px at 20% 30%, #557A4A 98%, transparent), radial-gradient(ellipse 14px 8px at 70% 70%, #9DB58A 98%, transparent); background-size: 46px 40px; box-shadow: inset -12px 0 20px rgba(0,0,0,.25)"></div>
<div class="cl cr" aria-hidden="true" style="position: absolute; right: 0; top: 0; bottom: 0; width: 51%; background: #3E5A36; background-image: radial-gradient(ellipse 14px 8px at 20% 30%, #557A4A 98%, transparent), radial-gradient(ellipse 14px 8px at 70% 70%, #9DB58A 98%, transparent); background-size: 46px 40px; box-shadow: inset 12px 0 20px rgba(0,0,0,.25)"></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 360px; margin: 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-size: 28px; font-style: italic; font-weight: 600; color: #F3F1E7"><span style="display: inline-block; padding: 14px 34px; border-radius: 999px; background: rgba(38,58,33,.88)">Behind the ivy…</span></p>
`,
  open: { label: 'Part the vines', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #8A6D3B; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #8A6D3B; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #8A6D3B; border-radius: 999px; background: #F3F1E7; color: #8A6D3B` },
  invite: worlds['secret-garden'],
  // colours and type for the chat
  chat: {
    bg: '#EDF0E2',
    head: '#FBFAF3',
    them: '#FFFFFF',
    ink: '#2F3E2C',
    me: '#3E5A36',
    meInk: '#FFFFFF',
    accent: '#3E5A36',
    line: '#CFDABF',
    mute: '#5A6A55',
    mono: '#86683A',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '999px'
  },
  chatCss: ``
};
