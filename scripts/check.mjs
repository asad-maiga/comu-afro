#!/usr/bin/env node
/**
 * Quick project checks (no dependencies, Node 18+):
 *   - every JavaScript file under src/ and scripts/ parses
 *   - every <script src> and <link href> in the HTML pages points to an existing file
 *
 *   npm run check
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '..');
const src = join(repo, 'src');
let failures = 0;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const jsFiles = [...walk(src), ...walk(join(repo, 'scripts'))].filter((f) => /\.(m?js)$/.test(f));
for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    failures++;
    console.error(`✗ syntax: ${relative(repo, file)}\n${err.stderr}`);
  }
}

const pages = readdirSync(src).filter((f) => f.endsWith('.html'));
for (const page of pages) {
  const html = readFileSync(join(src, page), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"#?:]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref.endsWith('.html') || ref === '/' || /[%' +]/.test(ref)) continue;
    if (!existsSync(join(src, ref))) {
      failures++;
      console.error(`✗ missing file: ${page} → ${ref}`);
    }
  }
}

// Every photo named in src/data/ must exist in assets/images/photos/.
// A missing 800 px copy in photos/thumbs/ is only a warning: the site then
// shows the full photo instead.
const photoDir = join(src, 'assets', 'images', 'photos');
const dataText = readdirSync(join(src, 'data')).map((f) => readFileSync(join(src, 'data', f), 'utf8')).join('\n');
const photos = [...new Set([...dataText.matchAll(/([\w-]+\.webp)'/g)].map((m) => m[1]))];
let missingThumbs = 0;
for (const name of photos) {
  if (!existsSync(join(photoDir, name))) {
    failures++;
    console.error(`✗ missing photo: assets/images/photos/${name}`);
  } else if (!existsSync(join(photoDir, 'thumbs', name))) {
    missingThumbs++;
    console.warn(`! no small copy: assets/images/photos/thumbs/${name} (the full photo is used)`);
  }
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log(`✓ ${jsFiles.length} JavaScript files parse, ${pages.length} pages reference only existing files, ${photos.length} photos found` + (missingThumbs ? ` (${missingThumbs} without a small copy).` : ' with small copies.'));
