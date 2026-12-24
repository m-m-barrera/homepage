// Now playing: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'now-playing',
  name: 'Now playing',
  pair: 'polaroid',
  motif: ['#1ED760', '#3A3A3A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  look: {
    page: '#121212',
    bg: '#121212',
    ink: '#FFFFFF',
    soft: '#B3B3B3',
    body: `'Inter', sans-serif`,
    head: `'Inter', sans-serif`,
    headSize: '28px',
    line: '#6A6A6A',
    field: '#1E1E1E',
    btn: '#1ED760',
    btnInk: '#121212',
    on: '#1ED760',
    onInk: '#121212',
    off: '#1E1E1E',
    offInk: '#FFFFFF',
    err: '#FF9C8F',
    round: '27px'
  },
  css: '.eq{display:flex;align-items:flex-end;gap:3px;margin-top:12px;font-size:13px;color:#1ED760}.eq i{width:4px;height:16px;background:#1ED760;transform-origin:bottom;animation:eq .8s ease-in-out infinite}.eq span{margin-left:6px}@keyframes eq{50%{transform:scaleY(.3)}}',
  hero: '<div style="padding: 40px 30px 0"><div class="ph" data-photo style="background: #3A3A3A; height: 260px; max-width: 260px; margin: 0 auto; border-radius: 8px; box-shadow: 0 20px 40px rgba(0,0,0,.5); color: #D0D0D0">{{photo}}</div><h1 style="margin: 20px 0 0; font-size: 23px; line-height: 1.25; font-weight: 800">{{track}}</h1><p style="margin: 2px 0 0; color: #B3B3B3">{{names}} · {{date}}</p><div style="margin-top: 14px; height: 4px; border-radius: 2px; background: #4A4A4A"><div style="width: 62%; height: 100%; border-radius: 2px; background: #FFFFFF"></div></div><div class="eq"><i></i><i style="animation-delay: -.3s"></i><i style="animation-delay: -.6s"></i><span>Now playing in {{place}}</span></div></div>',
  done: '<div style="padding-top: 44px"><div data-show="yes"><svg class="pop" width="90" height="90" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="45" fill="#1ED760"/><path d="M27 46 l12 12 l24 -26" fill="none" stroke="#121212" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div data-show="no"><svg class="pop" width="90" height="90" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="43" fill="none" stroke="#1ED760" stroke-width="4"/><path d="M45 66 C 20 48 26 28 37 28 C 42 28 45 33 45 35 C 45 33 48 28 53 28 C 64 28 70 48 45 66Z" fill="#1ED760"/></svg></div></div>',
  events: {
    track: { wedding: 'Forever (Wedding Version)', other: 'Best Day (Live Version)' }
  },
  words: {
    label: 'Listener name',
    go: 'Join the session',
    q: '{first}, add yourself to the guest list?',
    yes: 'Add me',
    no: 'Skip this one',
    count: 'Listeners in your group',
    msg: 'Leave a comment on the track',
    msgHold: 'Your message for {{them}}…',
    send: 'Save to library',
    yesDone: 'You’re on the list, {first}! {n|1 seat|{n} seats}',
    noDone: 'We’ll play one for you, {first}.'
  }
};
