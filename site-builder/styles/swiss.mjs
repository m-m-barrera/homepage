// Swiss minimal: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'swiss',
  name: 'Swiss minimal',
  pair: 'minimalist',
  card: true,
  motif: ['#E30613', '#FFFFFF'],
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
  look: {
    page: '#FFFFFF',
    bg: '#FFFFFF',
    ink: '#000000',
    soft: '#555555',
    body: `'Inter', sans-serif`,
    head: `'Inter', sans-serif`,
    headWeight: 900,
    headSize: '34px',
    line: '#000000',
    field: '#FFFFFF',
    btn: '#E30613',
    btnInk: '#FFFFFF',
    on: '#E30613',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#000000',
    err: '#C00010',
    round: '0px'
  },
  css: '.sw{margin:16px 0 0;font-weight:900;font-size:70px;line-height:.9;letter-spacing:-.04em}.sw b{color:#E30613}.sw.long{font-size:50px}',
  hero: '<div style="padding: 30px 24px 0"><div style="display: flex; justify-content: space-between; border-top: 3px solid #000000; padding-top: 8px; font-size: 13px; font-weight: 700"><span>RSVP</span><span>{{dotted}}</span></div>{{blocks}}<div style="margin-top: 18px; display: flex; justify-content: space-between; gap: 12px; border-top: 3px solid #000000; padding-top: 8px; font-size: 13px; font-weight: 700"><span>{{place}}</span><span style="white-space: nowrap">{{time1}}</span></div></div>',
  done: '<p style="padding-top: 44px; font-weight: 900; font-size: 90px; color: #E30613; line-height: 1" aria-hidden="true">+</p>',
  words: {
    label: 'Name',
    q: '{first}. Attending?',
    yes: 'Yes',
    no: 'No',
    count: 'Guests',
    msg: 'Message',
    msgHold: 'Optional',
    send: 'Send',
    yesDone: 'Confirmed. {first}, party of {n}.',
    noDone: 'Noted. Thank you, {first}.'
  }
};
