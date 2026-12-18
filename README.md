<div align="center">

<img src="docs/assets/comu-afro-logo.png" alt="ÇOMÜ AFRO logo" width="112">

# ÇOMÜ AFRO Student Club — Website

**Different cultures, a shared future.**

The website of the AFRO Student Club at Çanakkale Onsekiz Mart University.
A static site in five languages that works on every device and is published for free, with no server.

[**Open the site →**](http://asadmaiga.me/comu-afro/)

![Deploy](https://github.com/asad-maiga/comu-afro/actions/workflows/deploy.yml/badge.svg)
![Static site](https://img.shields.io/badge/site-static-0E5A36)
![Languages](https://img.shields.io/badge/languages-TR%20·%20EN%20·%20FR%20·%20AR%20·%20PT-1A7A47)
![Dependencies](https://img.shields.io/badge/dependencies-none-0A4228)

</div>

---

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Updating content](#updating-content)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Known limitations](#known-limitations)

## Features

| | |
| --- | --- |
| 🌍 **Five languages** | Turkish, English, French, Arabic (right-to-left) and Portuguese. The browser language is used on the first visit, and the choice is remembered. |
| 📱 **Every device** | Layouts tuned for phones (portrait and landscape), tablets and desktops; touch targets of at least 44 px and a sticky header. |
| 📨 **Forms** | Membership, contact and event registration forms are delivered to the club email through [Formspree](https://formspree.io), with a spam trap. |
| 💬 **One-tap contact** | Email, WhatsApp and Instagram icons. |
| 🖼️ **Gallery** | Albums and a photo viewer with swipe and keyboard support. |
| 🔍 **Ready to share** | A title and description on every page, Open Graph previews, `sitemap.xml` and `robots.txt`. |
| 🔒 **KVKK notice** | Privacy policy and information notice in five languages; no cookies or trackers. |
| ♿ **Accessible** | Semantic HTML, keyboard navigation, visible focus, screen reader labels and support for reduced motion. |
| 💸 **Free** | No server, database or build tool. Hosted on GitHub Pages and updated on every push to `main`. |

**Stack:** HTML5 · CSS3 (custom properties, logical properties, RTL) · Vanilla JavaScript · GitHub Actions · GitHub Pages

## Quick start

You need [Node.js 18+](https://nodejs.org) and Python 3 (only for the local server).

```bash
git clone https://github.com/asad-maiga/comu-afro.git
cd comu-afro

npm run dev       # development server: http://localhost:8080
npm run check     # JS syntax and file reference checks
npm run preview   # the site as GitHub Pages will serve it: http://localhost:8081
```

Without `npm`: `python -m http.server 8080 --directory src`

## Project structure

```text
comu-afro/
├── src/                      ← everything that is published
│   ├── *.html                14 pages (index, about, events, gallery, contact …)
│   ├── assets/
│   │   ├── css/              design system: variables → base → components → pages → RTL → mobile
│   │   ├── js/
│   │   │   ├── core/         configuration (languages, form endpoint), translation
│   │   │   ├── utils/        DOM and date helpers
│   │   │   ├── services/     content loading, form submission
│   │   │   ├── components/   header and footer, contact icons, club sections
│   │   │   └── pages/        page controllers
│   │   ├── images/           logo, photos, social preview image
│   │   ├── icons/            favicons and home screen icons
│   │   └── fonts/            Arabic font (self-hosted)
│   ├── data/                 ← site content: events, announcements, leadership, gallery …
│   └── locales/              interface text (tr, en, fr, ar, pt)
├── scripts/
│   ├── build.mjs             src/ → _site/ (cache version, SEO tags, sitemap)
│   ├── check.mjs             project checks (also run on deploy)
│   └── serve_pages.py        local server for _site/ that behaves like GitHub Pages
├── docs/                     documentation
├── .github/workflows/        automatic deployment
└── package.json              command shortcuts (no dependencies)
```

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Updating content

All content lives in small files under `src/data/`. No coding is needed: open the file on GitHub, edit it with ✏️ and press **Commit changes**.

| What to change | File |
| --- | --- |
| Add an event | [`src/data/events.js`](src/data/events.js) |
| Add an announcement | [`src/data/announcements.js`](src/data/announcements.js) |
| Advisor and executive board | [`src/data/leadership.js`](src/data/leadership.js) |
| Contact details, founding date, club introduction | [`src/data/settings.js`](src/data/settings.js) |
| Photos and albums | [`src/data/albums.js`](src/data/albums.js) + `src/assets/images/photos/` |
| Aims, activity areas, membership information | [`src/data/club.js`](src/data/club.js) |
| Privacy policy and information notice | [`src/data/privacy.js`](src/data/privacy.js) |
| Button and menu labels | `src/locales/*.js` |

Step-by-step examples: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)

## Deployment

On every push to `main`, [GitHub Actions](.github/workflows/deploy.yml):

1. checks the project (`scripts/check.mjs`),
2. builds `src/` into `_site/` (cache version, canonical and Open Graph tags, sitemap),
3. publishes to GitHub Pages (1–2 minutes).

Setup, forms and custom domain: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## Documentation

| Document | Covers |
| --- | --- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Folders, how a page is built, multilingual support, CSS layers |
| [CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) | Updating events, announcements, leadership, photos and contact details |
| [DEVELOPMENT.md](docs/DEVELOPMENT.md) | Working locally, checks, code conventions, device test list |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | GitHub Pages, forms, custom domain, pre-launch checklist |
| [ASSETS.md](docs/ASSETS.md) | Where each image comes from and where it is used |
| [CHANGELOG.md](CHANGELOG.md) | Release notes |

## Known limitations

- **No admin panel.** Content is edited on GitHub; every change is a commit.
- **Event registrations are not counted.** Each registration arrives as an email; no capacity or attendee list is kept.
- **Content is rendered with JavaScript.** For search engines, every page has a fixed title, description and sitemap entry.
- **Photos are added by hand.** New photos must be resized and listed in `src/data/albums.js`.
- **The Formspree free plan** accepts a limited number of submissions per month.

## The club

**ÇOMÜ AFRO Student Club** · Çanakkale Onsekiz Mart University, Department of Health, Culture and Sports
Email: [afrocomu17@gmail.com](mailto:afrocomu17@gmail.com) · Instagram: [@afrocomu](https://www.instagram.com/afrocomu/)

No license has been chosen yet. The logo and club content belong to the ÇOMÜ AFRO Student Club.
