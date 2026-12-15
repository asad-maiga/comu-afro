# ÇOMÜ AFRO Student Club — Website

Public website of **ÇOMÜ AFRO Öğrenci Kulübü** (African students at Çanakkale Onsekiz Mart University).

A static site built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**: no framework, no database, no paid server.
It is hosted for free on **GitHub Pages**, and forms are delivered by a free form service (Formspree or Web3Forms).

> **Content status:** Content comes from the approved club constitution. The founding date, officer names, real events and photos, and official contact channels are still awaiting confirmation from the club president. See [docs/CONTENT_SOURCES.md](docs/CONTENT_SOURCES.md).

## Quick start

```bash
python -m http.server 8080        # or any static server / VS Code Live Server
# open http://localhost:8080/
```

Preview the production build (what GitHub Pages will serve):

```bash
node scripts/build.mjs --base-url http://localhost:8081/
python scripts/serve_pages.py 8081 _site
```

## Deployment

Every push to `main` deploys automatically through [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
Setup, forms and custom domain: **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** (Turkish).

## Project structure

| Path | Contents |
| --- | --- |
| `*.html` | 14 pages: `index`, `about`, `events`, `event`, `gallery`, `album`, `announcements`, `announcement`, `leadership`, `student-guide`, `membership`, `contact`, `privacy`, `404` |
| `assets/css/` | Design system: `variables.css` (tokens), `base`, `components`, `layout`, `pages`, `animations`, `rtl`, `mobile` |
| `assets/js/core/` | `config.js` (languages, **form endpoint**), `i18n.js` |
| `assets/js/services/` | `data-service.js` (read-only content), `form-service.js` (form submission) |
| `assets/js/components/`, `pages/` | Shared header/footer and per-page controllers |
| `data/demo/` | Content: settings, events, albums, announcements, leadership, student guides |
| `locales/` | UI text in English, French, Turkish, Arabic (RTL) and Portuguese |
| `scripts/` | `build.mjs` (Pages build: copy, cache-busting, SEO tags, sitemap), `serve_pages.py` (local preview) |
| `docs/` | Content sources, deployment guide, limitations |

The build publishes only the HTML pages, `assets/`, `data/` and `locales/`. Docs, scripts and `.verification/` are never published.

## Design

- Colours: deep violet `#382478`, purple `#7653CF`, lilac `#E9E2FF`, white (see `assets/css/variables.css`).
- Type: system UI fonts (Segoe UI Variable / system-ui); IBM Plex Sans Arabic (self-hosted) for Arabic.
- Language: follows the visitor's browser language on first visit, then remembers their choice (LocalStorage).

## Imagery

Photos in `assets/images/` are placeholder illustrations, not documentary photos of club members. Provenance: [assets/images/ASSET_MANIFEST.md](assets/images/ASSET_MANIFEST.md). Replace them with real, consented photos before official launch.
