# Local Preview Guide

## Development (source files)

```bash
python -m http.server 8080
# open http://localhost:8080/
```

Any static server works (VS Code Live Server, `npx serve`, …).

## Production build (as GitHub Pages serves it)

```bash
node scripts/build.mjs --base-url http://localhost:8081/
python scripts/serve_pages.py 8081 _site
# open http://localhost:8081/  — unknown paths return 404.html like GitHub Pages
```

## Cache busting

Pages load assets with a `?v=` token. The build replaces it with the commit SHA on every deploy. When editing locally and the browser shows stale files, change the token in the HTML files or hard-reload (Ctrl+Shift+R).

## Updating content after president feedback

1. **Branding & colours:** `data/demo/settings.js` and `assets/css/variables.css`.
2. **Media:** replace files in `assets/images/` and update `assets/images/ASSET_MANIFEST.md`. Regenerate `assets/images/og-image.jpg` (1200×630) for link previews.
3. **Content & copy:** `data/demo/*.js` and `locales/*.js`.
