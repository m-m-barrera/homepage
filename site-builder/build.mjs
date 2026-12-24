// node build.mjs <couple.json> <output folder>
// Makes <output folder>/index.html. "design" in the JSON picks a file from designs/.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export async function build(config, out) {
  if (!/^[a-z\d-]+$/.test(config.design || '')) throw new Error('Pick a "design", like "rustic"');
  const design = (await import(join(here, 'designs', config.design + '.mjs'))).default;
  const [chatCss, chatJs] = await Promise.all(['chat.css', 'chat.js'].map(f => readFile(join(here, f), 'utf8')));
  await mkdir(out, { recursive: true });
  await writeFile(join(out, 'index.html'), render({ config, design, chatCss, chatJs }));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , file, out] = process.argv;
  if (!out) { console.error('Use: node build.mjs <couple.json> <output folder>'); process.exit(1); }
  await build(JSON.parse(await readFile(file, 'utf8')), out);
  console.log('Made ' + join(out, 'index.html'));
}
