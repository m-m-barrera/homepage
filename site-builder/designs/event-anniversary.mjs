// The silver edition. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-anniversary',
  name: 'The silver edition',
  motif: ['#C9CED6', '#C9B79A'],  // the two colours that change to match a client's motif
  keep: ['#1C1712', '#241E18', '#2B241D', '#3D342A', '#121212', '#1E1E1E'],
  boost: 4,
  fonts: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&display=swap',
  stage: `background: #1C1712; color: #F2E8DA; font-family: 'Inter', sans-serif`,
  css: `@keyframes spin{to{transform:rotate(360deg)}}@keyframes eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}.disc{animation:spin 6s linear infinite paused}.open .disc{animation-play-state:running;animation-delay:.8s}.arm{transform-origin:64px 26px;transition:transform 1s cubic-bezier(.3,.7,.2,1)}.open .arm{transform:rotate(22deg)}.eq{width:3px;height:14px;background:#D9DEE6;transform-origin:50% 100%;animation:eq .9s ease-in-out infinite}`,
  scene: `
<div style="position: absolute; left: 20px; right: 20px; top: 36px; text-align: center"><p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: .28em; color: #C9CED6">{{INVITED}}</p><h1 data-fit style="margin: 10px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 46px; line-height: 1.15">{{names}}</h1></div>
<div style="position: absolute; left: 50%; top: 136px; width: 340px; height: 300px; margin-left: -170px; border-radius: 22px; background: #2B241D; box-shadow: inset 0 0 0 1px #3D342A, 0 18px 36px rgba(0,0,0,.45)">
<div style="position: absolute; left: 18px; top: 22px; width: 256px; height: 256px; border-radius: 50%; background: #3D342A"></div>
<div class="disc" style="position: absolute; left: 24px; top: 28px; width: 244px; height: 244px; border-radius: 50%; background: repeating-radial-gradient(circle, #121212 0 2px, #1E1E1E 2px 4px)"><div data-photo style="position: absolute; left: 67px; top: 67px; width: 110px; height: 110px; border-radius: 50%; background: #C9CED6; color: #2B241D; display: flex; align-items: center; justify-content: center">{{photo}}</div></div>
<svg class="arm" aria-hidden="true" style="position: absolute; left: 250px; top: 14px" width="90" height="220" viewBox="0 0 90 220"><circle cx="64" cy="26" r="16" fill="#8E949E"/><circle cx="64" cy="26" r="6" fill="#2B241D"/><path d="M64 26 L60 150 L30 196" stroke="#C9CED6" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="20" y="188" width="22" height="14" rx="3" fill="#8E949E" transform="rotate(-30 31 195)"/></svg></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 470px; margin: 0; text-align: center; font-family: 'DM Serif Display', serif; font-style: italic; font-size: 26px">Put the needle down…</p>
<div class="after" style="--d: 1s; position: absolute; left: 24px; right: 24px; top: 456px"><p style="margin: 0 0 12px; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 13px; font-weight: 600; letter-spacing: .15em; color: #D9DEE6"><span aria-hidden="true" style="display: inline-flex; gap: 3px"><span class="eq"></span><span class="eq" style="animation-delay: -.3s"></span><span class="eq" style="animation-delay: -.6s"></span></span>NOW PLAYING · SIDE A</p>
<div class="rv" style="--d: 1.2s; display: flex; align-items: baseline; gap: 12px; padding: 10px 2px; border-top: 1px solid #3D342A"><span style="width: 20px; font-size: 13px; color: #B9B0A2">1</span><span style="flex: 1; font-family: 'DM Serif Display', serif; font-size: 20px; line-height: 1.25">{{weekday}}, {{date}}</span></div>
<div class="rv" style="--d: 1.4s; display: flex; align-items: baseline; gap: 12px; padding: 10px 2px; border-top: 1px solid #3D342A"><span style="width: 20px; font-size: 13px; color: #B9B0A2">2</span><span style="flex: 1; font-family: 'DM Serif Display', serif; font-size: 20px; line-height: 1.25">{{place}}</span></div>
<div class="rv" style="--d: 1.6s; display: flex; align-items: baseline; gap: 12px; padding: 10px 2px; border-top: 1px solid #3D342A"><span style="width: 20px; font-size: 13px; color: #B9B0A2">3</span><span style="flex: 1; font-family: 'DM Serif Display', serif; font-size: 20px; line-height: 1.25">Kindly reply by {{deadline}}</span></div></div>
`,
  open: { label: 'Play the record', style: `padding: 15px 30px; border: none; border-radius: 12px; background: #C9CED6; color: #1C1712; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 12px; background: #C9CED6; color: #1C1712; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #D9DEE6; border-radius: 12px; background: #1C1712; color: #D9DEE6` },
  invite: worlds['event-anniversary'],
  // colours and type for the chat
  chat: {
    bg: '#1C1712',
    head: '#241E18',
    them: '#2B241D',
    ink: '#F2E8DA',
    me: '#C9CED6',
    meInk: '#1C1712',
    accent: '#D9DEE6',
    line: '#3D342A',
    mute: '#B9B0A2',
    mono: '#C9CED6',
    body: "'Inter', sans-serif",
    display: "'DM Serif Display', serif",
    radius: '18px'
  },
  chatCss: ``
};
