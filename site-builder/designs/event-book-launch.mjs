// Press release. Words in {{double braces}} are filled in from the client's details.
export default {
  id: 'event-book-launch',
  name: 'Press release',
  motif: ['#2E6F95', '#A8794E'],  // the two colours that change to match a client's motif
  keep: ['#1F1F1F', '#2B2B2B', '#444444', '#E7E4DE'],
  fonts: 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #E7E4DE; color: #1F1F1F; font-family: 'DM Sans', sans-serif`,
  css: `.paper{transform:translateY(300px);transition:transform 1s ease}.open .paper{transform:none}.tl{margin:0 0 14px;font-size:18px;line-height:1.35;clip-path:inset(0 100% 0 0)}.open .tl{animation:ty .8s steps(22) forwards;animation-delay:var(--i)}@keyframes ty{to{clip-path:inset(0)}}@media (prefers-reduced-motion: reduce){.open .tl{clip-path:none}}`,
  scene: `
<div style="position: absolute; left: 0; right: 0; top: 0; height: 600px; overflow: hidden"><div class="paper" style="position: absolute; left: 30px; right: 30px; top: 50px; height: 520px; padding: 30px 24px; box-sizing: border-box; background: #FFFFFF; box-shadow: 0 10px 24px rgba(0,0,0,.15); font-family: 'Courier Prime', monospace">
<p class="tl" style="--i: 0.8s; font-size: 22px; font-weight: 700">PRESS RELEASE</p>
<p class="tl" style="--i: 1.4s">For immediate celebration</p>
<div style="height: 1px; margin: 0 0 16px; background: #D0CBC1"></div>
<p class="tl" style="--i: 2s">You are invited to</p>
<h1 class="tl" style="--i: 2.6s; font-family: 'Playfair Display', serif; font-size: 32px; line-height: 1.2; color: #2A6689">{{title}}</h1>
<p class="tl" style="--i: 3.3s; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="tl" style="--i: 3.9s">{{place}}</p>
<p class="tl" style="--i: 4.5s">Kindly reply by {{deadline}}.</p></div></div>
<div aria-hidden="true" style="position: absolute; left: 14px; right: 14px; top: 580px; height: 130px; border-radius: 20px 20px 10px 10px; background: #2B2B2B; box-shadow: 0 -4px 0 #444444 inset"><div style="display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; padding: 26px 18px"><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span><span style="height: 20px; border-radius: 50%; background: #444444"></span></div></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 200px; margin: 0; text-align: center; font-family: 'Playfair Display', serif; font-size: 28px; font-style: italic; ">Breaking news…</p>
`,
  open: { label: 'Read the release', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #2A6689; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #2A6689; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #2A6689; border-radius: 999px; background: #E7E4DE; color: #2A6689` },
  invite: { css: `@media (min-width:740px){.broad .paper{max-width:640px;margin-inline:auto!important}}` },
  // colours and type for the chat
  chat: {
    bg: '#E7E4DE',
    head: '#F5F3EE',
    them: '#FFFFFF',
    ink: '#1F1F1F',
    me: '#2A6689',
    meInk: '#FFFFFF',
    accent: '#2A6689',
    line: '#D0CBC1',
    mute: '#5D5A54',
    mono: '#2A6689',
    body: "'Courier Prime', monospace",
    display: "'Playfair Display', serif",
    radius: '4px'
  },
  chatCss: ``
};
