// node site-builder/bundle.mjs
// Also makes /colours.js, the homepage's colour picker, from motif.mjs and paint.js.
// Packs the designs, the RSVP styles and their page scripts into bundle.js for the live couple pages. Run it after changing any of them.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isLight } from './motif.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const load = async dir => {
  const all = {};
  for (const f of (await readdir(join(here, dir))).sort()) {
    const d = (await import(join(here, dir, f))).default;
    all[d.id] = d;
  }
  return all;
};
const read = f => readFile(join(here, f), 'utf8');
// the shared part + the chat (or the form), in one function
export const script = async f => `(function () {\n${await read('core.js')}\n${await read(f)}})();\n`;
export const parts = async () => ({ chatCss: await read('chat.css'), chatJs: await script('chat.js'), formCss: await read('form.css'), formJs: await script('form.js'), inviteCss: await read('invite.css') });
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const designs = await load('designs'), styles = await load('styles');
  await writeFile(join(here, 'bundle.js'), '// Made by bundle.mjs. Change the source files, not this one.\n' +
    Object.entries({ designs, styles, ...await parts() }).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join(''));
  // each design's two colours, the ones that never change, and "boost"; the chat's homepage demo has no file of its own
  const two = d => [d.motif, d.keep || [], +isLight(d), d.boost].slice(0, d.boost ? 4 : 3), list = { 'rsvp-chat': [['#3F6FE8', '#C76B6B'], [], 1] };
  for (const d of Object.values(designs)) list[d.id] = two(d);
  for (const d of Object.values(styles)) list['rsvp-' + d.id] = two(d);
  await writeFile(join(here, '../colours.js'), '// Made by site-builder/bundle.mjs from motif.mjs and paint.js. Change those, not this one.\n(function () {\n' +
    (await read('motif.mjs')).replace(/^export /gm, '') + '\nconst DESIGNS = ' + JSON.stringify(list) + ';\n' + await read('paint.js') + '})();\n');
  // changes when a collection's file does, so browsers get the new one (kitVersion in extras.mjs)
  const kit = join(here, '../kit'), sum = createHash('sha256');
  for (const f of (await readdir(kit)).filter(f => f.startsWith('set-')).sort()) sum.update(f + '\n' + await readFile(join(kit, f), 'utf8'));
  await writeFile(join(here, 'sets-version.mjs'), `// Made by bundle.mjs from kit/set-*. Run it after changing any of them.\nexport const SETS_VERSION = '${sum.digest('hex').slice(0, 12)}';\n`);
}
