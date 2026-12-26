// Barn Doors. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'barn',
  name: 'Barn Doors',
  motif: ['#C47A3A', '#8B5A3C'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F3E9DC; color: #3B2A1E; font-family: 'DM Sans', sans-serif`,
  css: `.dr{transition:transform 1.3s cubic-bezier(.6,0,.3,1) .1s}.dl{transform-origin:left center}.drr{transform-origin:right center}.open .dl{transform:perspective(900px) rotateY(80deg)}.open .drr{transform:perspective(900px) rotateY(-80deg)}.glow{opacity:0;transition:opacity 1.2s ease .5s}.open .glow{opacity:1}`,
  scene: `
<div class="glow" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 35%, rgba(255,214,150,.7) 0%, transparent 60%)"></div><div style="position: absolute; left: 42px; right: 42px; top: 150px; text-align: center; color: #3B2A1E"><div class="rv" data-photo style="--d: 1.0s; margin: 0 auto 14px; width: 180px; height: 220px; border-radius: 90px 90px 8px 8px; background: #E6D3BB; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #3B2A1E">{{photo}}</div><p class="rv" style="--d: 1.2s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #8F5120">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.4s; margin: 8px 0 0; font-family: 'Abril Fatface', serif; font-weight: 700; font-size: 42px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.6s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.7s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 640px"><div class="dr dl" style="position: absolute; top: 0; bottom: 0; left: 0; width: 50%; background: #8B5A3C; box-shadow: inset 0 0 0 10px #6B4229; border-radius: 195px 0 0 0"><div style="position: absolute; inset: 40px 26px 60px; border: 3px solid #6B4229; border-radius: 150px 0 0 0"></div><span style="position: absolute; right: 16px; top: 52%; width: 10px; height: 34px; border-radius: 5px; background: #C47A3A"></span></div><div class="dr drr" style="position: absolute; top: 0; bottom: 0; right: 0; width: 50%; background: #8B5A3C; box-shadow: inset 0 0 0 10px #6B4229; border-radius: 0 195px 0 0"><div style="position: absolute; inset: 40px 26px 60px; border: 3px solid #6B4229; border-radius: 0 150px 0 0"></div><span style="position: absolute; left: 16px; top: 52%; width: 10px; height: 34px; border-radius: 5px; background: #C47A3A"></span></div></div>

`,
  open: { label: 'Slide the barn doors', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #8B5230; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #8B5230; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #874E2A; border-radius: 999px; background: #F3E9DC; color: #874E2A` },
  invite: worlds['barn'],
  // colours and type for the chat
  chat: {
    bg: '#F3E9DC',
    head: '#FBF5EC',
    them: '#FBF5EC',
    ink: '#3B2A1E',
    me: '#8B5230',
    meInk: '#FFFFFF',
    accent: '#874E2A',
    line: '#DDC9AE',
    mute: '#6E5A48',
    mono: '#8F5120',
    body: "'DM Sans', sans-serif",
    display: "'Abril Fatface', serif",
    radius: '999px'
  },
  chatCss: `header{border-bottom:4px solid #8B5A3C}`
};
