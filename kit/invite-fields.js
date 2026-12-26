// The one form every client fills in for their full invitation, whatever their design.
// The private page draws it, the website cleans what it sends, and toInvite() turns the answers into what site-builder/invite.mjs shows.
// Answers are kept as they were typed, so changing the design or the form never loses anything.

const NAMES = 'One name on each line.';
const TITLES = {
  wedding: ['Our wedding party', 'Wedding party', 'Our story'], debut: ['My eighteens', 'My eighteens', 'My story'], birthday: ['With us on the day', 'With us', 'Through the years'], binyag: ['Godparents', 'Godparents', 'Our little one'],
  anniversary: ['With us on the day', 'With us', 'Our story'], company: ['Speakers and hosts', 'Speakers', 'About the event'], other: ['With us on the day', 'With us', 'Our story']
};

// ready-made lines that go under the names; {event} is "7th birthday", {invites} is "invites" or "invite"
const WORDINGS = {
  wedding: [
    ['joy', 'invite you to share their joy as they are united in holy matrimony'],
    ['honor', 'request the honor of your presence as they exchange their vows'],
    ['celebrate', 'invite you to celebrate their wedding day'],
    ['pagiisang', 'ay malugod na nag-aanyaya sa inyo upang saksihan ang kanilang pag-iisang dibdib', 'fil'],
    ['araw', 'ay nag-aanyaya sa inyong makisaya sa araw ng kanilang kasal', 'fil']
  ],
  debut: [
    ['eighteen', 'is turning eighteen, and you’re invited to celebrate'],
    ['pleasure', 'requests the pleasure of your company on the night of the debut'],
    ['labingwalo', 'ay magdiriwang ng ika-18 kaarawan, at inaanyayahan kayong dumalo', 'fil']
  ],
  binyag: [
    ['baptism', 'will be welcomed into the Christian faith, and we’d love for you to be there'],
    ['family', 'invites you to the baptism, with love from the family'],
    ['binyagan', 'ay bibinyagan, at malugod namin kayong inaanyayahan', 'fil']
  ],
  other: [
    ['to', '{invites} you to the {event}'],
    ['love', 'We’d love for you to celebrate the {event} with us'],
    ['halina', 'Malugod namin kayong inaanyayahang makisaya sa amin', 'fil']
  ]
};
export const wordings = (type, fill) => (WORDINGS[type] || WORDINGS.other).map(([id, text, lang]) => ({ id, lang: lang || 'en', text: text.replace('{event}', fill.event).replace('{invites}', fill.two ? 'invite' : 'invites') }));

const QUESTIONS = [
  ['plus', 'Can I bring a plus-one?', 'We’ve saved seats for the names on your invitation. When you reply, you’ll see how many are saved for you.'],
  ['kids', 'Are children welcome?', 'Yes, if they’re included in your saved seats.'],
  ['parking', 'Is there parking?', 'Yes, there’s parking at the venue.'],
  ['phones', 'Can I take photos?', 'Yes, but please keep phones away during the ceremony. After that, take as many as you like.'],
  ['late', 'What if I can’t make it after replying?', 'Please open this invitation again and change your reply, so we can update the count.']
];

const one = (id, label, ph = '', help = '') => ({ id, label, ph, help, max: 80 });
const area = (id, label, ph, help, rows = 3, max = 2400) => ({ id, label, ph, help, rows, max });
const names = (id, label, ph, half = true) => ({ ...area(id, label, ph, '', 2), half });

// Starter has the simple invitation: these parts, and the RSVP. Classic and Premium have the full one.
const SIMPLE = ['card', 'details', 'i-wear', 'reply'];

// what the form asks, in order. "part" is where the answer shows on the invitation, so the preview can go there.
export function groups(type, simple) {
  const wedding = type === 'wedding', people = {
    wedding: ['Your wedding party', NAMES + ' You can paste your list. Boxes you leave empty don’t show.', [
      names('ninongs', 'Ninongs', 'Mr. Antonio Villanueva\nEngr. Rafael Mendoza'), names('ninangs', 'Ninangs', 'Mrs. Carmela Villanueva\nDr. Isabel Mendoza'), names('bestman', 'Best man'), names('maid', 'Maid or matron of honor'), names('groomsmen', 'Groomsmen'), names('bridesmaids', 'Bridesmaids'),
      names('candle', 'Candle sponsors'), names('veil', 'Veil sponsors'), names('cord', 'Cord sponsors'), names('bearers', 'Ring, coin and Bible bearers'), names('flowers', 'Flower girls'), { ...area('others', 'Anyone else', 'Reader: Ana Cruz\nUsher: Leo Tan', 'The role first, then a colon and the name.', 2), half: true }]],
    debut: ['Your eighteens', NAMES + ' You can paste your list. They’re numbered for you, in this order.', [names('roses', '18 roses'), names('candles', '18 candles'), names('treasures', '18 treasures'), names('bills', '18 blue bills'), names('cotillion', 'Cotillion'), { ...area('others', 'Anyone else', 'Emcee: Ana Cruz', 'The role first, then a colon and the name.', 2), half: true }]],
    binyag: ['Ninongs and ninangs', NAMES + ' You can paste your list.', [names('ninongs', 'Ninongs'), names('ninangs', 'Ninangs')]],
    company: ['Speakers and hosts', '', [area('others', 'Who’s on the program', 'Keynote speaker: Ana Cruz\nHost: Leo Tan', 'The role first, then a colon and the name. One on each line.')]]
  }[type] || ['Special people', '', [area('others', 'Who should we mention?', 'Host: Ana Cruz\nCake by: Tita Malou', 'The role first, then a colon and the name. One on each line.')]];
  const all = [
    { part: 'card', title: 'The invitation', about: '', fields: [
      { id: 'wording', label: 'Your message', type: 'wording' },
      area('own', 'Write your own', '', 'It goes right under the names, so start it like the others.', 2, 240),
      ...(wedding ? [one('name1', 'First full name', 'Miguel Dela Cruz', 'As you’d like it printed.'), one('name2', 'Second full name', 'Andrea Santos')] : type === 'company' ? [] : [one('name1', type === 'debut' || type === 'binyag' ? 'Full name' : 'Name on the invitation', '', 'Leave it empty to use the name on your order.')]),
      type === 'company' ? one('parents', 'Hosted by', 'The Management') : area('parents', wedding || type === 'debut' || type === 'binyag' ? 'Parents' : 'Hosted by', wedding ? 'Roberto & Teresa Dela Cruz\nEduardo & Lourdes Santos' : 'Roberto & Teresa Reyes', wedding ? 'One couple on each line. Write names just as you want them, such as “the late Roberto Dela Cruz”.' : '', 2, 320)] },
    { part: 'details', title: 'Where and when', about: 'places', fields: [
      one('note1', wedding ? 'Note for the ceremony' : 'Note for the venue', wedding ? 'Please be seated by 1:45 PM.' : 'Use the side entrance.'), one('note2', wedding ? 'Note for the reception' : 'Note for the second venue', 'Cocktails start at 4:00 PM.')] },
    { part: 'i-program', title: 'Program', about: '', fields: [area('program', 'What happens when', '2:00 PM Ceremony\n4:00 PM Cocktails (in the garden)\n5:00 PM Grand entrance', 'One on each line, with the time first. Anything in ( ) shows as a small note.', 6)] },
    { part: 'i-wear', title: 'What to wear', about: 'dress', fields: [
      one('colours', 'Colors guests can wear', 'sage, terracotta, champagne', 'Up to 6, with commas. We’ll show a swatch for each. You can also use codes like #8A9F7B.'),
      ...(wedding ? [area('wear1', 'Principal sponsors', 'Barong Tagalog and long gowns', '', 2, 240)] : []), area('wear2', 'Guests', 'Long-sleeved polo and midi or long dresses', '', 2, 240), area('wear3', 'Anything else', wedding ? 'Please leave white for the bride.' : 'Comfortable shoes for dancing.', '', 2, 240)] },
    { part: 'i-party', title: people[0], about: people[1], fields: people[2] },
    { part: 'i-story', title: TITLES[type] ? TITLES[type][2] : 'Your story', about: 'Up to 3 short parts and 6 photos.', fields: [
      ...[1, 2, 3].flatMap(n => [one('when' + n, 'Part ' + n + ' title', ['2019, a birthday party', '2023, our first trip', '2026, the big question'][n - 1]), area('what' + n, 'What happened', '', '', 2, 400)]), { id: 'photos', type: 'photos', label: 'Photos' }] },
    { part: 'i-gifts', title: 'Gifts', about: 'gifts', fields: [area('gifts', 'Your note about gifts', 'Your presence is the best gift.', '', 2, 300)] },
    { part: 'i-faqs', title: 'Good to know', about: 'Only questions with an answer show.', fields: [...QUESTIONS.map(([id, label, ready]) => ({ ...area('q-' + id, label, '', '', 2, 400), ready })),
      one('ask1', 'Your own question'), area('answer1', 'Your answer', '', '', 2, 400), one('ask2', 'Another question'), area('answer2', 'Your answer', '', '', 2, 400)] },
    { part: 'reply', title: 'The last touch', about: '', fields: [one('hashtag', 'Hashtag', '#MiguelAndAndrea')] }
  ];
  return simple ? all.filter(g => SIMPLE.includes(g.part)) : all;
}

// what the website keeps: only fields we know, never too long
export function clean(raw, type, simple) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const f of groups(type, simple).flatMap(g => g.fields)) {
    if (f.type === 'photos') {
      const list = (Array.isArray(raw.photos) ? raw.photos : []).slice(0, 6).map(p => ({ id: String(p?.id || ''), caption: String(p?.caption || '').replace(/\s+/g, ' ').trim().slice(0, 80) })).filter(p => /^[0-9a-f]{24}$/.test(p.id));
      if (list.length) out.photos = list;
      continue;
    }
    const v = typeof raw[f.id] === 'string' ? raw[f.id].replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').slice(0, f.max || 40) : '';
    if (v.trim()) out[f.id] = v.trim();
  }
  return out;
}

const rows = s => String(s || '').split('\n').map(x => x.trim().replace(/\s+/g, ' ').replace(/^(?:\d{1,2}[.)]|[-•*])\s+/, '').slice(0, 120)).filter(Boolean).slice(0, 60);   // "1. Ana", "- Ana" → "Ana"
const TIME = /^(\d{1,2}(?:[:.]\d{2})?\s*(?:[ap]\.?m\.?|nn|mn|noon)?(?:\s*(?:-|–|to)\s*\d{1,2}(?:[:.]\d{2})?\s*(?:[ap]\.?m\.?|nn|mn|noon)?)?)(?=[\s\-–—:|,])\s*[-–—:|,]*\s*(.+)$/i;

// answers → what invite.mjs shows. src(id) gives a photo's address.
export function toInvite(a = {}, { type, event, two, short = [], src }) {
  const T = TITLES[type] || TITLES.other, ready = wordings(type, { event, two }), pick = ready.find(w => w.id === a.wording) || ready[0], own = a.wording === 'own' && a.own;
  const group = (label, id, note) => rows(a[id]).length ? [[label, rows(a[id]), note]] : [], many = (one, more, id) => group(rows(a[id]).length > 1 ? more : one, id);
  const N = rows(a.ninongs), G = rows(a.ninangs), sponsors = N.length && G.length ? Array.from({ length: Math.max(N.length, G.length) }, (_, i) => [N[i] || '', G[i] || '']) : [...N, ...G].map(n => [n]);
  const extra = {};
  for (const r of rows(a.others)) { const m = /^([^:]{1,40}):\s*(.+)$/.exec(r); (extra[m ? m[1].trim() : ''] ||= []).push(m ? m[2] : r); }
  return {
    titles: { party: T[0], partyMenu: T[1], story: [1, 2, 3].some(n => a['when' + n] || a['what' + n]) ? T[2] : 'Photos', sponsors: type === 'binyag' ? '' : 'Principal sponsors' },
    names: two ? (a.name1 || a.name2 ? [a.name1 || short[0], a.name2 || short[1]] : []) : a.name1 ? [a.name1] : [],
    parents: rows(a.parents), parentsLine: type === 'wedding' ? '' : type === 'debut' || type === 'binyag' ? 'Together with proud parents' : 'Hosted by', wording: own || pick.text, lang: own ? 'en' : pick.lang,
    ceremonyNote: a.note1, receptionNote: a.note2,
    program: rows(a.program).map(r => { const n = /\s*\(([^()]+)\)\s*$/.exec(r), s = n ? r.slice(0, n.index) : r, m = TIME.exec(s); return [m ? m[1].replace(/\s*([ap])\.?m\.?/gi, (_, x) => ' ' + x.toUpperCase() + 'M') : '', m ? m[2] : s, n ? n[1] : '']; }),
    colours: a.colours, wear: [['Principal sponsors', a.wear1], ['Guests', a.wear2]].filter(x => x[1]), wearNote: a.wear3,
    sponsors,
    numbered: [['18 roses', 'roses'], ['18 candles', 'candles'], ['18 treasures', 'treasures'], ['18 blue bills', 'bills']].map(([t, id]) => [t, rows(a[id])]).filter(x => x[1].length),
    entourage: [...group('Best man', 'bestman'), ...group('Maid of honor', 'maid'), ...group('Groomsmen', 'groomsmen'), ...group('Bridesmaids', 'bridesmaids'), ...group('Candle', 'candle'), ...group('Veil', 'veil'), ...group('Cord', 'cord'),
      ...many('Bearer', 'Bearers', 'bearers'), ...many('Flower girl', 'Flower girls', 'flowers'), ...group('Cotillion', 'cotillion'), ...Object.entries(extra)],
    story: [1, 2, 3].map(n => [a['when' + n] || '', a['what' + n] || '']).filter(x => x[0] || x[1]),
    photos: (a.photos || []).map(p => ({ src: src(p.id), caption: p.caption })),
    gifts: a.gifts, faqs: [...QUESTIONS.map(([id, q]) => [q, a['q-' + id]]), [a.ask1, a.answer1], [a.ask2, a.answer2]].filter(x => x[0] && x[1]), hashtag: a.hashtag
  };
}
