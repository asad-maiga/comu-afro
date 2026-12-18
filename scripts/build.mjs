#!/usr/bin/env node
/**
 * Static build for GitHub Pages (no dependencies, Node 18+).
 *
 *   node scripts/build.mjs [--base-url https://comu-afro.com/] [--cname comu-afro.com] [--out _site]
 *
 * - copies the public site from src/ (HTML, assets, data, locales) into the output folder;
 *   docs, scripts and repo files live outside src/ and are never published
 * - replaces the ?v= cache-busting token with a fresh version (commit SHA or timestamp)
 * - adds a Content Security Policy, Open Graph URLs, sitemap.xml (every language, event and album), robots.txt, .nojekyll and CNAME
 *   (canonical and language links are set in the page itself, because they depend on ?lang= and ?slug=)
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const repo = resolve(import.meta.dirname, '..');
const root = join(repo, 'src');
const out = resolve(repo, opt('--out', '_site'));
let baseUrl = opt('--base-url', process.env.SITE_URL || 'http://localhost:8080/').trim();
baseUrl = baseUrl.replace(/\/+$/, '') + '/';

let parsedBase;
try {
  parsedBase = new URL(baseUrl);
} catch {
  console.error(`Invalid --base-url: ${baseUrl}`);
  process.exit(1);
}
if (!['http:', 'https:'].includes(parsedBase.protocol)) {
  console.error(`--base-url must use http:// or https:// (got ${parsedBase.protocol})`);
  process.exit(1);
}

const basePath = parsedBase.pathname;
const version = (process.env.GITHUB_SHA || Date.now().toString(36)).slice(0, 10);

// Pages listed in the sitemap. Event and album pages are added from the data files below.
const SITEMAP_PAGES = [
  'index.html', 'about.html', 'events.html', 'gallery.html', 'announcements.html',
  'leadership.html', 'student-guide.html', 'membership.html', 'contact.html', 'privacy.html'
];
const LANGS = ['en', 'fr', 'tr', 'ar', 'pt'];

/** Reads the site's data files the way the browser does, to list events, albums and announcements. */
function readContent() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of ['events.js', 'albums.js', 'announcements.js']) {
    vm.runInContext(readFileSync(join(root, 'data', f), 'utf8'), sandbox, { filename: f });
  }
  const C = sandbox.window.COMU_AFRO.CONTENT;
  return {
    events: C.events().filter((e) => e.status === 'published'),
    albums: C.albums().filter((a) => a.status === 'published'),
    announcements: C.announcements().filter((a) => a.status === 'published')
  };
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const dir of ['assets', 'data', 'locales']) {
  cpSync(join(root, dir), join(out, dir), {
    recursive: true,
    filter: (src) => !src.endsWith('.md')
  });
}
// Web app manifest: name and icons used when the site is added to a phone's home screen.
cpSync(join(root, 'manifest.webmanifest'), join(out, 'manifest.webmanifest'));

// Content Security Policy for the published pages. GitHub Pages cannot send
// headers, so it goes in a <meta> tag right after <meta charset>. Scripts may
// only come from this site; forms may only post to the Formspree origin.
// Inline style attributes are allowed (the pages set some from JavaScript).
// Add `upgrade-insecure-requests` only once the site is served over HTTPS.
const configText = readFileSync(join(root, 'assets', 'js', 'core', 'config.js'), 'utf8');
const formEndpoint = (configText.match(/endpoint:\s*'([^']*)'/) || [])[1] || '';
const formOrigin = /^https:\/\//.test(formEndpoint) ? new URL(formEndpoint).origin : '';
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${formOrigin ? ' ' + formOrigin : ''}`,
  `form-action 'self'${formOrigin ? ' ' + formOrigin : ''}`,
  "base-uri 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "manifest-src 'self'"
].join('; ');

const htmlFiles = readdirSync(root).filter((f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  let html = readFileSync(join(root, file), 'utf8').replace(/^\uFEFF/, '');
  html = html.replace(/\?v=[\w.-]+/g, `?v=${version}`);
  // 404.html: GitHub Pages serves it at any missing (possibly nested) URL, so its
  // relative assets need a static <base>. The runtime fallback script is for local use.
  html = html.replace(/<script>[\s\S]*?%BASE_PATH%[\s\S]*?<\/script>/, `<base href="${basePath}">`);

  // The CSP allows no inline scripts, so the build must not publish any.
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) {
    console.error(`Inline <script> in ${file}: move it to a file under assets/js/ (the CSP blocks inline scripts).`);
    process.exit(1);
  }
  html = html.replace(/(<meta charset="[^"]*">)/i, `$1\n  <meta http-equiv="Content-Security-Policy" content="${CSP}">\n  <meta name="referrer" content="strict-origin-when-cross-origin">`);

  const pageUrl = baseUrl + (file === 'index.html' ? '' : file);
  const tags = [];
  if (!html.includes('property="og:title"')) {
    const title = (html.match(/<title>(.*?)<\/title>/) || [])[1] || 'ÇOMÜ AFRO Student Club';
    tags.push(`<meta property="og:title" content="${title}">`);
  }
  if (!html.includes('property="og:description"')) {
    const desc = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1];
    if (desc) tags.push(`<meta property="og:description" content="${desc}">`);
  }
  if (!html.includes('property="og:type"')) tags.push('<meta property="og:type" content="website">');
  tags.push(
    `<meta property="og:url" content="${pageUrl}">`,
    '<meta property="og:site_name" content="ÇOMÜ AFRO Student Club">',
    `<meta property="og:image" content="${baseUrl}assets/images/og-image.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">'
  );
  // Tell search engines who runs the site (home page only). It is a data block, not a script, so the CSP does not apply.
  if (file === 'index.html') {
    const org = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ÇOMÜ AFRO Öğrenci Kulübü',
      alternateName: ['ÇOMÜ AFRO Student Club', 'comu-afro'],
      url: baseUrl,
      logo: `${baseUrl}assets/icons/icon-512.png`,
      email: 'afrocomu17@gmail.com',
      sameAs: ['https://www.instagram.com/afrocomu/'],
      parentOrganization: { '@type': 'CollegeOrUniversity', name: 'Çanakkale Onsekiz Mart Üniversitesi', url: 'https://www.comu.edu.tr/' }
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>`);
  }
  html = html.replace('</head>', `  ${tags.join('\n  ')}\n</head>`);
  writeFileSync(join(out, file), html);
}

const today = new Date().toISOString().slice(0, 10);
const content = readContent();
const sitemapPaths = SITEMAP_PAGES.filter((p) => existsSync(join(root, p)))
  // An empty announcements page is kept out of search results.
  .filter((p) => p !== 'announcements.html' || content.announcements.length)
  .map((p) => (p === 'index.html' ? '' : p))
  .concat(content.events.map((e) => `event.html?slug=${encodeURIComponent(e.slug)}`))
  .concat(content.albums.map((a) => `album.html?id=${encodeURIComponent(a.id)}`));
const xml = (s) => s.replace(/&/g, '&amp;');
const variant = (path, lang) => baseUrl + path + (path.includes('?') ? '&' : '?') + 'lang=' + lang;
// Each address appears once per language, and each entry lists all its language versions.
const alternates = (path) =>
  LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${xml(variant(path, l))}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(baseUrl + path)}"/>`)
    .join('\n');
const entries = [];
for (const path of sitemapPaths) {
  for (const loc of [baseUrl + path, ...LANGS.map((l) => variant(path, l))]) {
    entries.push(`  <url>\n    <loc>${xml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates(path)}\n  </url>`);
  }
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
writeFileSync(join(out, 'sitemap.xml'), sitemap);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}sitemap.xml\n`);
writeFileSync(join(out, '.nojekyll'), '');

const cnameArg = opt('--cname', process.env.CUSTOM_DOMAIN || '').trim();
if (cnameArg) {
  if (/[:/\s]/.test(cnameArg) || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(cnameArg)) {
    console.error(`Invalid custom domain / CNAME host (must be bare hostname like comu-afro.com): ${cnameArg}`);
    process.exit(1);
  }
  writeFileSync(join(out, 'CNAME'), `${cnameArg}\n`);
} else if (existsSync(join(root, 'CNAME'))) {
  cpSync(join(root, 'CNAME'), join(out, 'CNAME'));
}

console.log(`Built ${htmlFiles.length} pages into ${out} · sitemap: ${entries.length} addresses`);
console.log(`Base URL: ${baseUrl}  ·  asset version: ${version}`);
