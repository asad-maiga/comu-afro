# Development

## Requirements

- **Node.js 18+**: for the build and check scripts. Nothing is installed; no `npm install` is needed.
- **Python 3**: for the local server. Any other static server works too (VS Code Live Server, `npx serve src`).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Serves `src/` at http://localhost:8080. The source files run as they are. |
| `npm run check` | Checks the syntax of every JS file and that every `src`/`href` file in the HTML exists. Also runs on deploy. |
| `npm run build` | Builds `src/` → `_site/` (default address `http://localhost:8080/`). |
| `npm run preview` | Builds and serves `_site/` at http://localhost:8081 like GitHub Pages (unknown URL → `404.html`). |

To build with the real address: `node scripts/build.mjs --base-url https://example.com/comu-afro/`

## Cache (`?v=`)

Every CSS/JS link in the HTML files carries a `?v=…` token. On deploy the build replaces it with the commit SHA, so **nothing needs to be done by hand for a release**. If the browser shows an old file locally, hard-reload with `Ctrl+Shift+R`.

## Code conventions

- **Do not add dependencies.** The site is designed to run without a build tool or packages.
- **Build the DOM with `D.el()`**; do not use `innerHTML` for content (the two fixed decorative SVGs on the home page are the only exception).
- **No inline `<script>`** in pages: the published site's Content Security Policy blocks it and `npm run build` stops with an error. Put code in `assets/js/`. A new outside service (a form provider, an embed) must also be added to the CSP list in `scripts/build.mjs`.
- **New text = five languages.** Interface text is added to all five `src/locales/*.js` files. Short page-specific text can live in the `extra` object of the page controller.
- **Direction-agnostic CSS.** Use `inline-start/inline-end` instead of `left/right`, and `margin-inline-start` instead of `margin-left`; Arabic then renders correctly by itself.
- **Touch targets.** Every clickable element must be at least 44 px tall on touch screens (`mobile.css` → `@media (pointer: coarse)`).
- **Form fields use at least 16 px text**; otherwise iOS Safari zooms in on focus.
- **Adding a page:** copy an existing HTML file, change its `<title>`, description and `data-page`, add a `render` function to the controller, add it to the `SITEMAP_PAGES` list in `scripts/build.mjs` and link it from the menu (`public-shell.js`).
- **File encoding** is UTF-8, line endings LF, indentation 2 spaces (`.editorconfig` and `.gitattributes` take care of this).

## Manual test list before publishing

The automatic check catches syntax, not appearance. After a significant change:

| Device / size | Check |
| --- | --- |
| Phone 360–414 px (portrait) | No horizontal scrolling; **Menu** opens and closes with Esc or a tap outside; no zoom on forms |
| Phone landscape (≈ 844×390) | Slim header, content visible |
| Tablet 768 px | Cards in two columns, no overflowing text |
| iPad landscape 1024 px | Desktop menu fits, touch targets comfortable |
| Desktop 1280–1920 px | Content centred, language buttons visible |
| **Arabic** | Page is right-to-left; icons and arrows mirrored; gallery scrolls in the right direction |
| Keyboard | Every link reachable with `Tab`, focus ring visible |
| Forms | Green success message after sending; the email reaches the club address |

The device mode in the browser's developer tools (`F12` → `Ctrl+Shift+M`) covers most cases; after big changes, still check on a real iPhone and Android phone.

## Git

- Every commit pushed to `main` **updates the live site**. Experiment on a separate branch.
- Commit messages are in English, short and imperative: `Add spring 2027 events`.
- Use GitHub's `noreply` address so no personal email shows in the public repository (**Settings → Emails → Keep my email addresses private**).
- `docs/private/` is a local notes folder; it is not committed.
