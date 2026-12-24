// Forecast: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'weather',
  name: 'Forecast',
  pair: 'beach-sunset',
  motif: ['#1F66AE', '#FFD447'],
  keep: ['#FFD447'],
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  look: {
    page: 'linear-gradient(#1F66AE 0, #2F78C2 480px, #3A80C6 100%)',
    bg: '#1F66AE',
    ink: '#FFFFFF',
    soft: '#F0F7FF',
    body: `'Inter', sans-serif`,
    head: `'Inter', sans-serif`,
    headSize: '30px',
    line: 'rgba(255,255,255,.6)',
    field: 'rgba(0,30,70,.28)',
    btn: '#FFFFFF',
    btnInk: '#1C5DA8',
    on: '#FFFFFF',
    onInk: '#1C5DA8',
    off: 'rgba(0,30,70,.28)',
    offInk: '#FFFFFF',
    err: '#FFE1B8',
    round: '14px',
    focus: '#FFD447'
  },
  css: '.sun{animation:rot 24s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}.cloud{animation:drift 6s ease-in-out infinite}@keyframes drift{50%{transform:translateX(16px)}}',
  hero: '<div style="padding: 40px 24px 0; text-align: center"><p style="font-size: 17px; font-weight: 600">{{place}}</p><p style="font-size: 14px">{{weekday}}, {{date}}</p><div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 10px"><svg class="sun" width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="22" fill="#FFD447"/><g stroke="#FFD447" stroke-width="5" stroke-linecap="round"><path d="M48 6V16M48 80V90M6 48H16M80 48H90M18 18L25 25M71 71L78 78M18 78L25 71M71 25L78 18"/></g></svg><p style="font-size: 82px; white-space: nowrap; font-weight: 300; line-height: 1">100%</p></div><p style="font-size: 20px; font-weight: 600">chance of {{chance}}</p>{{#time1}}<div style="margin-top: 20px; padding: 16px; border-radius: 18px; background: rgba(0,30,70,.22)"><p style="margin: 0 0 10px; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-align: left">HOURLY FORECAST</p><div style="display: flex; justify-content: space-around; font-size: 13px; gap: 6px"><div><b>{{time1}}</b><br>{{h1}}</div>{{#time2}}<div><b>{{time2}}</b><br>{{h2}}</div>{{/time2}}<div><b>Late</b><br>Dancing</div></div></div>{{/time1}}<h1 style="margin: 22px 0 0; font-size: 22px; line-height: 1.25; font-weight: 700">{{title}}</h1></div>',
  ask: '<svg class="cloud" style="display: block; margin: 40px 0 -20px 24px" width="120" height="60" viewBox="0 0 120 60" aria-hidden="true"><path d="M30 55 H95 A20 20 0 0 0 92 15 A26 26 0 0 0 45 18 A18 18 0 0 0 30 55Z" fill="#FFFFFF" opacity=".9"/></svg>',
  done: '<div style="display: flex; justify-content: center; padding-top: 50px"><svg class="sun" width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="22" fill="#FFD447"/><g stroke="#FFD447" stroke-width="5" stroke-linecap="round"><path d="M48 6V16M48 80V90M6 48H16M80 48H90M18 18L25 25M71 71L78 78M18 78L25 71M71 25L78 18"/></g></svg></div>',
  events: {
    chance: { wedding: 'love', other: 'fun' },
    h1: { wedding: 'Vows', other: 'Start' },
    h2: { wedding: 'Dinner', other: 'More fun' }
  },
  words: {
    go: 'Check my forecast',
    q: '{first}, will you be there on {{monthDay}}?',
    yes: 'Sunny: I’ll be there',
    no: 'Cloudy: Can’t make it',
    count: 'Group size',
    msg: 'Send a warm front',
    msgHold: 'A warm message for {{them}}',
    yesDone: 'Clear skies ahead, {first}! {n|1 happy face|{n} happy faces} expected.',
    noDone: 'We’ll miss you, {first}. Thanks for the warm wishes.'
  }
};
