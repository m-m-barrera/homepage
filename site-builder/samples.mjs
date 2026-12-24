// node site-builder/samples.mjs
// Remakes the public samples of the RSVP styles, /reply/<style>/. Run it after changing styles/ or form.*.
import { readFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const sample = JSON.parse(await readFile(join(here, 'sample.json'), 'utf8'));
const apiUrl = /"apiUrl":"([^"]+)"/.exec(await readFile(join(here, '../rsvp/rustic/index.html'), 'utf8'))[1];   // the template Sheet, used only with ?live
const EXTRA = {
  menu: { meals: 'Slow-braised beef kare-kare, Lemon-herb roast chicken, Wild mushroom risotto' },
  quiz: { trivia: 'Where did Miguel & Andrea first meet? | At a friend’s birthday | At school | On a jeepney | Online' }
};
const details = ['Ceremony: Our Lady of Lourdes Parish, 2:00 PM', 'Reception: Hillcreek Gardens, 5:00 PM'];
for (const f of await readdir(join(here, 'styles'))) {
  const s = (await import(join(here, 'styles', f))).default;
  await build({ ...sample, ...EXTRA[s.id], apiUrl, details, design: s.pair, rsvp: s.id, opening: false, preview: `https://theguestlistcoph.com/thumbs/rsvp-${s.id}.jpg` }, join(here, '../reply', s.id));
}
