#!/usr/bin/env node
/**
 * Project verification checks (no dependencies, Node 18+):
 *   - JS syntax across src/ and scripts/
 *   - HTML <script>/<link> targets, load order, and internal page/anchor/detail links
 *   - Local asset paths in CSS (url(...)) and JS (assets/...)
 *   - Photo existence + 800 px thumbnails
 *   - Five-language locale parity + static I.t(...) key checks
 *   - Undefined CSS custom properties var(--...)
 *   - Unintended deployment files under src/
 *   - build.mjs --base-url validation
 *
 *   npm run check
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import vm from 'node:vm';

const repo = resolve(import.meta.dirname, '..');
const src = join(repo, 'src');
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`✗ ${msg}`);
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const allSrcFiles = walk(src);

// 1. JS syntax check
const jsFiles = [...allSrcFiles, ...walk(join(repo, 'scripts'))].filter((f) => /\.(m?js)$/.test(f));
for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    fail(`syntax: ${relative(repo, file)}\n${err.stderr}`);
  }
}

// 2. Check HTML refs, script ordering, and internal links
const pages = readdirSync(src).filter((f) => f.endsWith('.html'));
const pageHtml = Object.fromEntries(pages.map((p) => [p, readFileSync(join(src, p), 'utf8')]));
const pageSet = new Set(pages);

const ORDER_GROUPS = [
  'assets/js/core/config.js',
  'assets/js/utils/dom.js',
  'locales/',
  'assets/js/core/i18n.js',
  'data/',
  'assets/js/services/',
  'assets/js/components/',
  'assets/js/pages/'
];
const orderRank = (ref) => ORDER_GROUPS.findIndex((prefix) => ref.startsWith(prefix));

for (const page of pages) {
  const html = pageHtml[page];
  const refs = [...html.matchAll(/(?:src|href)="([^"#?:]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref.endsWith('.html') || ref === '/' || /[%' +]/.test(ref)) {
      if (ref.endsWith('.html') && !ref.startsWith('http') && !pageSet.has(ref)) {
        fail(`broken page link: ${page} → ${ref}`);
      }
      continue;
    }
    if (!existsSync(join(src, ref))) {
      fail(`missing file: ${page} → ${ref}`);
    }
  }

  // Script dependency ordering check
  const scripts = [...html.matchAll(/<script[^>]+src="([^"?]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
  let maxRank = -1;
  for (const s of scripts) {
    const rank = orderRank(s);
    if (rank === -1) {
      fail(`unexpected script location in ${page}: ${s}`);
      continue;
    }
    if (rank < maxRank) {
      fail(`invalid script order in ${page}: ${s}`);
    }
    maxRank = rank;
  }
}

// 3. Check local asset paths in CSS & JS, plus photos/thumbs
const cssFiles = allSrcFiles.filter((f) => f.endsWith('.css'));
const cssTextMap = Object.fromEntries(cssFiles.map((f) => [f, readFileSync(f, 'utf8')]));
for (const [file, css] of Object.entries(cssTextMap)) {
  const baseDir = dirname(file);
  for (const m of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
    const target = m[1].trim();
    if (/^(data:|https?:|#)/.test(target)) continue;
    const resolved = resolve(baseDir, target.split('?')[0]);
    if (!existsSync(resolved)) {
      fail(`broken CSS asset: ${relative(repo, file)} → ${target}`);
    }
  }
}

const srcJsFiles = allSrcFiles.filter((f) => f.endsWith('.js'));
const srcJsMap = Object.fromEntries(srcJsFiles.map((f) => [f, readFileSync(f, 'utf8')]));
for (const [file, code] of Object.entries(srcJsMap)) {
  for (const m of code.matchAll(/['"](assets\/[^'"?]+)['"]/g)) {
    const ref = m[1];
    if (ref.endsWith('/')) continue;
    if (!existsSync(join(src, ref))) {
      fail(`broken JS asset path: ${relative(repo, file)} → ${ref}`);
    }
  }
}

// Web app manifest: valid JSON and every icon it lists exists.
try {
  const manifest = JSON.parse(readFileSync(join(src, 'manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons || []) {
    if (!existsSync(join(src, icon.src))) fail(`missing manifest icon: ${icon.src}`);
  }
} catch (err) {
  fail(`manifest.webmanifest: ${err.message}`);
}

const photoDir = join(src, 'assets', 'images', 'photos');
const dataText = readdirSync(join(src, 'data')).map((f) => readFileSync(join(src, 'data', f), 'utf8')).join('\n');
const photos = [...new Set([...dataText.matchAll(/['"]([\w-]+\.webp)['"]/g)].map((m) => m[1]))];
let missingThumbs = 0;
for (const name of photos) {
  if (!existsSync(join(photoDir, name))) {
    fail(`missing photo: assets/images/photos/${name}`);
  } else if (!existsSync(join(photoDir, 'thumbs', name))) {
    missingThumbs++;
    console.warn(`! no small copy: assets/images/photos/thumbs/${name} (the full photo is used)`);
  }
}

// 4. Locale key parity + static I.t(...) key checks
const langs = ['en', 'fr', 'tr', 'ar', 'pt'];
const ctx = { window: { COMU_AFRO: { LOCALES: {} } } };
ctx.global = ctx.window;
vm.createContext(ctx);
for (const l of langs) {
  vm.runInContext(readFileSync(join(src, 'locales', `${l}.js`), 'utf8'), ctx, { filename: `locales/${l}.js` });
}
const flatten = (obj, prefix = '', out = {}) => {
  for (const [k, v] of Object.entries(obj || {})) {
    const nk = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, nk, out);
    else out[nk] = v;
  }
  return out;
};
const enFlat = flatten(ctx.window.COMU_AFRO.LOCALES.en);
const enKeys = new Set(Object.keys(enFlat));
for (const l of langs.slice(1)) {
  const flat = flatten(ctx.window.COMU_AFRO.LOCALES[l]);
  for (const k of enKeys) {
    if (!(k in flat) || String(flat[k]).trim() === '') fail(`missing/empty locale key in ${l}.js: ${k}`);
  }
  for (const k of Object.keys(flat)) {
    if (!enKeys.has(k)) fail(`extra locale key in ${l}.js: ${k}`);
  }
}
for (const [file, code] of Object.entries(srcJsMap)) {
  const cleanCode = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  for (const m of cleanCode.matchAll(/\bI\.t\(\s*'([^']+)'\s*[,)]/g)) {
    const key = m[1];
    if (!enKeys.has(key)) fail(`missing I18n key referenced in ${relative(repo, file)}: ${key}`);
  }
}

// 5. Undefined CSS variables
const allCss = Object.values(cssTextMap).join('\n');
const definedVars = new Set([...allCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
for (const [file, content] of [...Object.entries(cssTextMap), ...Object.entries(srcJsMap)]) {
  for (const m of content.matchAll(/var\(\s*(--[\w-]+)/g)) {
    if (!definedVars.has(m[1])) {
      fail(`undefined CSS variable ${m[1]} in ${relative(repo, file)}`);
    }
  }
}

// 6. Internal page links, anchors, and detail-page parameters
const contentCtx = { window: { COMU_AFRO: { CONTENT: {}, CONFIG: {}, LOCALES: ctx.window.COMU_AFRO.LOCALES, DOM: {}, I18n: {}, DataService: {}, PublicShell: {}, FormService: {}, ClubBlocks: {}, ContactIcons: {} } } };
contentCtx.global = contentCtx.window;
vm.createContext(contentCtx);
for (const f of readdirSync(join(src, 'data')).filter((x) => x.endsWith('.js'))) {
  vm.runInContext(readFileSync(join(src, 'data', f), 'utf8'), contentCtx, { filename: `data/${f}` });
}
const eventsList = contentCtx.window.COMU_AFRO.CONTENT.events();
const albumsList = contentCtx.window.COMU_AFRO.CONTENT.albums();
const guidesList = contentCtx.window.COMU_AFRO.CONTENT.studentGuides();
const privacySections = contentCtx.window.COMU_AFRO.CONTENT.privacy().policy.tr.sections.map((s) => s.id);
const knownAnchors = new Set([
  'main-content', 'who-we-are', 'amaclar', 'faaliyet-alanlari', 'ilkeler',
  ...guidesList.map((g) => g.id),
  ...privacySections
]);
const validEventParams = new Set(['slug', 'id']);
const validAlbumParams = new Set(['id', 'slug']);
const validAnnParams = new Set(['slug', 'id']);
const eventKeys = new Set(eventsList.flatMap((e) => [e.slug, e.id]));
const albumKeys = new Set(albumsList.flatMap((a) => [a.slug, a.id]));

for (const [file, code] of [...Object.entries(pageHtml), ...Object.entries(srcJsMap)]) {
  const name = file.includes(repo) ? relative(repo, file) : `src/${file}`;
  for (const m of code.matchAll(/['"]([\w-]+\.html(?:\?[^'"` ]*)?(?:#[^'"` ]*)?)['"]/g)) {
    const raw = m[1];
    const [pathAndQuery, hash] = raw.split('#');
    const [pg, query] = pathAndQuery.split('?');
    if (!pageSet.has(pg)) fail(`broken HTML link in ${name}: ${raw}`);
    if (hash && !knownAnchors.has(hash)) fail(`unknown anchor #${hash} in ${name}: ${raw}`);
    if (query) {
      const [param, val] = query.split('=');
      if (pg === 'event.html' && (!validEventParams.has(param) || (val && !eventKeys.has(val)))) {
        fail(`invalid event detail link in ${name}: ${raw}`);
      }
      if (pg === 'album.html' && (!validAlbumParams.has(param) || (val && !albumKeys.has(val)))) {
        fail(`invalid album detail link in ${name}: ${raw}`);
      }
      if (pg === 'announcement.html' && !validAnnParams.has(param)) {
        fail(`invalid announcement detail link in ${name}: ${raw}`);
      }
    }
  }
  for (const m of code.matchAll(/href\s*:\s*['"]#([\w-]+)['"]/g)) {
    if (!knownAnchors.has(m[1])) fail(`unknown internal anchor #${m[1]} in ${name}`);
  }
}

// 7. Unintended deployment files under src/
for (const file of allSrcFiles) {
  const rel = relative(src, file).replace(/\\/g, '/');
  if (/(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini|\.git)|(\.md|\.bak|\.tmp|\.log)$/i.test(rel)) {
    fail(`unintended file under src/: ${rel}`);
  }
}

// 8. Validate build.mjs --base-url handling (must reject invalid URLs)
try {
  execFileSync(
    process.execPath,
    [join(repo, 'scripts', 'build.mjs'), '--base-url', 'ftp://invalid.example/', '--out', join(tmpdir(), 'comu-afro-invalid-url-check')],
    { stdio: 'pipe' }
  );
  fail('build.mjs accepted an invalid non-HTTP(S) --base-url');
} catch {
  // Expected non-zero exit
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log(`✓ ${jsFiles.length} JavaScript files parse, ${pages.length} pages & script order valid, ${photos.length} photos verified, 5 locales synced.`);
