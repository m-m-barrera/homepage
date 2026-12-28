// A sample of one service, opened from the homepage. It draws the same card or video the client would get.
import { K, $, make, wait } from './lib.js';
import { saveTheDate, player } from './video.js';
import { askSponsor, FIELDS } from './ninong.js';
import { stylesFor, thankYou, standIns } from './thanks.js';
import { PRINTS, draw } from './print.js';

const app = $('#app'), q = new URLSearchParams(location.search), what = q.get('what');
const FILMS = {
  save: ['Save-the-date video', async () => { const f = await saveTheDate(null); return { ...f, poster: f.still ?? 2 }; }],   // the still picture before Play says what it is
  ninong: ['Ninong and ninang video', async () => ({ ...await askSponsor({ name: 'Ninong Jun', role: 'Ninong' }, [], Object.fromEntries(FIELDS.map(f => [f.id, f.value]))), poster: 13 })],
  thanks: ['Thank-you video', async () => { const STYLES = await stylesFor(), s = STYLES.find(x => x.id === q.get('style')) || STYLES[0]; return thankYou(s, standIns(), Object.fromEntries(s.fields.map(f => [f.id, f.value]))); }]
};
if (what === 'cards') {
  const site = K.site, links = { rsvp: site, welcome: site + '/welcome', photos: site + '/photos', seat: site + '/seat' };
  for (const k of ['card', 'sign']) {
    const c = await draw(k, links, 700);
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', PRINTS[k].name);
    app.append(make('figure', {}, c, make('figcaption', { textContent: `${PRINTS[k].name}, ${PRINTS[k].size}, ready to print` })));
  }
} else {
  const [title, film] = Object.hasOwn(FILMS, what) ? FILMS[what] : FILMS.save;
  const canvas = make('canvas', { className: 'video', role: 'img', 'aria-label': title }), play = make('button', { type: 'button', className: 'main', textContent: 'Play' });
  app.append(canvas, make('div', { className: 'row' }, play));
  await player(canvas, play).set(await film());
}
document.body.dataset.ready = '1';
