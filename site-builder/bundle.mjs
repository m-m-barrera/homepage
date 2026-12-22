// node site-builder/bundle.mjs
// Packs the designs, chat.css and chat.js into bundle.js for the live couple pages. Run it after changing any of them.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const designs = {};
for (const f of (await readdir(join(here, 'designs'))).sort()) {
  const d = (await import(join(here, 'designs', f))).default;
  designs[d.id] = d;
}
const read = f => readFile(join(here, f), 'utf8');
await writeFile(join(here, 'bundle.js'), '// Made by bundle.mjs. Change the source files, not this one.\n' +
  `export const designs = ${JSON.stringify(designs)};\nexport const chatCss = ${JSON.stringify(await read('chat.css'))};\nexport const chatJs = ${JSON.stringify(await read('chat.js'))};\n`);
