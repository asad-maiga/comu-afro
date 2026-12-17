# Architecture

The site is **a static application with no build-time framework**: the browser loads the HTML, and JavaScript reads the content from the `src/data/` files and renders the page. There is no server-side code, database or package dependency.

## Folders

| Path | Purpose |
| --- | --- |
| `src/` | The whole published site. GitHub Pages serves only its built version (`_site/`). |
| `src/*.html` | A thin shell per page: `<head>` (title, description, styles, scripts) and an empty `#site-header-host`, `<main>` and `#site-footer-host`. |
| `src/assets/css/` | The design system (see below). |
| `src/assets/js/` | Application code (see below). |
| `src/data/` | Site content. Each file adds a function under `window.COMU_AFRO.CONTENT`. |
| `src/locales/` | Interface text; one file per language. |
| `scripts/` | Build, check and local preview tools. Not published. |
| `docs/` | These documents. Not published. |
| `_site/` | Build output (not committed). |

## How a page is built

```text
HTML loads
  └─ <script defer> files run in order:
       core/config.js         → COMU_AFRO.CONFIG (languages, time zone, form endpoint)
       utils/dom.js           → COMU_AFRO.DOM   (D.el, language choice, date format)
       locales/*.js           → COMU_AFRO.LOCALES
       core/i18n.js           → COMU_AFRO.I18n  (I.t('nav.home'))
       data/*.js              → COMU_AFRO.CONTENT (settings, events, albums …)
       services/*.js          → DataService (content), FormService (form submission)
       components/*.js        → PublicShell, ContactIcons, ClubBlocks
       pages/public-*.js      → page controller
  └─ DOMContentLoaded
       the controller reads <body data-page="…">
       PublicShell.initPublicPage(page, render)
         ├─ applies language and direction (ltr/rtl), sets the tab title
         ├─ draws the header and footer
         └─ render() → draws the <main> content
```

When the language changes, the choice is saved to `localStorage` and the same `render()` runs again; the page does not reload.

### Rules

- **The DOM is built only with `D.el(tag, attributes, children)`.** Content is always inserted as text, which rules out XSS. The only `innerHTML` is in two fixed decorative SVGs on the home page that contain no content.
- **Modules attach to a global namespace** (`window.COMU_AFRO`). With no bundler, load order is the order of the `<script>` tags in the HTML.
- **Multilingual fields** are `{ tr, en, fr, ar, pt }` objects. `D.pickLocalized(field, lang)` returns the requested language, or English if it is missing.

## JavaScript modules

| File | Responsibility |
| --- | --- |
| `core/config.js` | Supported languages, default language, time zone, **form endpoint** |
| `core/i18n.js` | Interface text through `I.t(key, lang)` |
| `utils/dom.js` | `el`, `clear`, `getLang`/`setLang`, `applyDocLang`, `formatDate`, `pickLocalized`, dialog helpers |
| `services/data-service.js` | Reads the `src/data/` content, filters it (publication status, dates) and sorts it |
| `services/form-service.js` | Form fields, consent checkbox, spam trap, submission and status messages |
| `components/public-shell.js` | Header, mobile menu, footer, language picker, photo viewer |
| `components/contact-icons.js` | Email / WhatsApp / Instagram icon buttons (a phone button appears only if `contact.phone` is set) |
| `components/club-blocks.js` | Aims, activity areas, principles, membership and governance sections |
| `pages/public-home.js` | Home page |
| `pages/public-events.js` | Event list and detail |
| `pages/public-gallery.js` | Gallery and album |
| `pages/public-community.js` | About, leadership, announcements, guide, membership, contact, privacy (`data/privacy.js`), 404 |

## CSS layers

Styles load in this order; a later file can override an earlier one.

| File | Contents |
| --- | --- |
| `variables.css` | Colours, spacing, radii, shadows, fonts (design tokens) |
| `base.css` | Reset, typography, focus style |
| `components.css` | Buttons, tags, panels, form fields, callouts, photo viewer, contact icons |
| `layout.css` | Header, mobile menu, footer, containers |
| `pages.css` | Page-specific sections (hero, cards, leadership, founding card …) |
| `animations.css` | Transitions and `prefers-reduced-motion` |
| `rtl.css` | Right-to-left fixes for Arabic |
| `mobile.css` | Breakpoints, touch screens (`pointer: coarse`) and landscape phones |

**Breakpoints:** 640 px (large phone), 860 px (two columns), 980 px (desktop menu), 1366 px (full language row).
Logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) are used wherever possible, so the same CSS works both left-to-right and right-to-left.

## Build (`scripts/build.mjs`)

1. Copies the `assets/`, `data/` and `locales/` folders from `src/` into `_site/` (except `.md` files).
2. Replaces the `?v=` cache token in every HTML file with the commit SHA, so visitors always get the latest files.
3. Adds `canonical`, Open Graph and Twitter tags.
4. Adds a fixed `<base>` to `404.html` (so styles load on nested URLs too).
5. Generates `sitemap.xml`, `robots.txt` and `.nojekyll`; copies `src/CNAME` if it exists.

## Security and privacy

- The browser stores only the chosen interface language (`localStorage`). No cookies, no analytics.
- Form data is sent to Formspree only when the visitor ticks the consent box and submits.
- The Formspree endpoint is public by design and contains no secret key.
- **Content Security Policy:** the build adds a CSP `<meta>` tag to every published page (GitHub Pages cannot send headers). Scripts load only from the site itself, data can be sent only to the site and the Formspree origin, and plugins, frames and foreign `<base>` tags are blocked. Inline style attributes are allowed; inline `<script>` is not, and the build stops if a page contains one. The local development server (`npm run dev`) serves `src/` without the policy.
- Pages also set `referrer: strict-origin-when-cross-origin`, so external sites see only the site's address, never the full page URL.
- Text from the URL (`?slug=`, `?id=`, `#…`) is only compared with known content and never inserted as HTML.
