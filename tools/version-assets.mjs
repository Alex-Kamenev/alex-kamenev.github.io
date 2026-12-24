// Stamps every page's own stylesheets and scripts with a hash of their content,
// so a browser never mixes a new page with an old cached file.
// Run after changing a .css or .js file: node tools/version-assets.mjs
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
// Site Scout is a copy of its own repository and versions its own files.
const skipped = new Set(['site-scout', 'node_modules']);

async function htmlPages(directory) {
  const pages = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || skipped.has(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) pages.push(...await htmlPages(target));
    else if (entry.name.endsWith('.html')) pages.push(target);
  }
  return pages;
}

async function versionOf(file) {
  // Git publishes these files with LF line endings, whatever this checkout uses.
  const published = (await readFile(file, 'utf8')).replaceAll('\r\n', '\n');
  return createHash('sha256').update(published).digest('hex').slice(0, 12);
}

for (const page of await htmlPages(root)) {
  const before = await readFile(page, 'utf8');
  let after = before;
  for (const [match, attribute, asset] of before.matchAll(/(href|src)="([^":?#]+\.(?:css|js))(?:\?v=[0-9a-f]*)?"/g)) {
    const file = asset.startsWith('/') ? path.join(root, asset) : path.resolve(path.dirname(page), asset);
    after = after.replace(match, `${attribute}="${asset}?v=${await versionOf(file)}"`);
  }
  if (after !== before) {
    await writeFile(page, after);
    console.log('Updated', path.relative(root, page));
  }
}
