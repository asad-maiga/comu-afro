# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Search engines: every language has its own address (`?lang=tr`, `?lang=fr` …), and each page lists its language versions and its canonical address. Events and albums count as separate pages, page descriptions are written in all five languages, and the sitemap lists every page, event and album in every language. Empty or missing pages are kept out of search results.

### Fixed
- Phones: pinching or panning a zoomed-in photo in the photo viewer no longer jumps to another photo.
- Phones: tapped cards and buttons no longer stay lifted or coloured after the tap; a short press shade shows instead.
- Phones with a large text size: the header name shortens instead of pushing the menu button off screen.
- Phones: the home page main photo and the event cover load an 800px copy; the full photo opens in the viewer.
- Privacy page: short contents links are at least 44px wide.

### Security
- The published pages carry a Content Security Policy: scripts only from the site itself, form data only to Formspree, no plugins or frames; the build refuses pages with inline scripts. Pages also limit the referrer to the site address.

### Changed
- Events: past events are listed most recent first.
- Events: the four language classes are now one event, "Foreign Language Classes & Speaking Club" (Tuesday to Friday, 17:30–19:30), without naming which language is taught on which day. Old per-language addresses open the new event.
- Contact: the call button was removed at the club's request; WhatsApp, email and Instagram remain.
- Cropped photos in cards and thumbnails keep the important part in view: each photo, and each activity card, can set its own focus point.
- Pages load only the content files they use; page titles and descriptions are clearer.
- Forms trim empty input and do not send the same message twice; with no form service configured, pages show the club email and Instagram instead.
- `npm run check` also verifies script order and that the five language files have the same keys.
- The 520 px logo moved to `docs/assets/`, so it is no longer published; the social preview image is lighter (195 KB → 79 KB).
- Project structure: every published file moved under `src/`; content flattened into `src/data/` (`data/demo/*` → `data/*`, `data/club/charter.js` → `data/club.js`).
- Simpler names in the code: `DEMO_DATA` → `CONTENT`, `CharterBlocks` → `ClubBlocks`.
- Documentation rewritten, now in English: README, architecture, content guide, development, deployment and assets.
- The home page carousel opens with the ÇOMÜ Rector's visit to the club stand during the promotion days.

### Added
- Home screen: adding the site to a phone's home screen shows the club logo and the name "ÇOMÜ AFRO", and the site opens full screen like an app (web app manifest with Android icons; iPhone already used the logo); 192 px and 512 px icons are also linked as page icons, so phones that ignore the manifest on a non-HTTPS address still use the logo instead of a letter).
- Gallery and events: Dinner Together (March 2025), TÖMER Graduation 2025, Extracurricular Activity Certificates 2025 and Breakfast Gathering (1 November 2025), tagged "Before the club's founding". New photos for the certificate, language class (including two speaking practice photos) and country presentation albums.
- Events can give just a day (`2025-11-01`) or a year (`2025`) when the exact time is unknown.
- Events: the weekly language classes and Speaking Club at Terzioğlu Genç Ofis (Tuesday to Friday, 17:30–19:30) and the Club Promotion Days. Weekly events show their next session and have a registration form.
- Photos on the home page and activity cards open in the photo viewer.
- The 404 page asks search engines not to index it.
- The club's real photos: 18 photos in 6 albums (promotion days, language classes and Speaking Club, nature trip, certificate ceremony, football, country presentation). The home page, activity cards and gallery use them.
- Privacy policy and KVKK information notice in five languages (KVKK Art. 10–11, Law 5651 site notice), with a table of contents and section links.
- `npm run dev | check | build | preview` commands (no dependencies).
- `scripts/check.mjs`: JS syntax and broken file reference check; also runs on deploy.
- `.editorconfig`, `.gitattributes`, a copy-and-fill template for announcements.

### Fixed
- Photos that did nothing when tapped now respond: event and album card photos open the event or album, and the cover photo on an event page opens full size and lets you browse that event's album.
- Phones: opening the menu or a photo no longer shows the logo or the Close button outlined as if selected, and closing them leaves no outline on the Menu button or the photo. Keyboard users still see the focus outline.
- Every page downloaded the 276 KB logo to show it at 38 px; the site now uses a 7 KB copy.
- Cards, the carousel and album grids downloaded full 1600 px photos; they now use 800 px copies (`photos/thumbs/`), and the full photo opens in the viewer. `npm run check` also verifies that every photo named in the content exists.
- The form consent checkbox now confirms the notice was read and says the data passes through services abroad (notice ≠ consent).
- Leftover "Demo" and "temporary hub" wording in the menu, tab title and 404 page.
- The "Club Meeting" album is a country presentation, and is now named so.

### Removed
- The 6 placeholder illustrations and the "illustrative images" notice.
- 11 unused images (old placeholder logos, fictional avatars, unused photos).
- Code and content no page read: 100 of the 158 strings in each language file, 7 unused helper functions, old ticket-card and page-hero styles, 3 CSS variables, unread fields in `settings.js` and the Web3Forms leftovers.

## 2026-12-17

### Added
- Real club details: founding date (14 October 2026), academic advisor, 9-member executive board, club email.
- Instagram (@afrocomu), phone and WhatsApp; contact channels as clickable icons.
- Forms connected to email through Formspree.

### Fixed
- The sticky header did not work on any screen.
- iOS Safari zoomed in when the language pickers were tapped.
- 44 px touch targets on touch screens (including iPad landscape).
- A slimmer header on landscape phones; a tidy language grid in the mobile menu.
- In Arabic, gallery scrolling and arrow keys follow the reading direction.
- Layout shift from the gallery cover image.

## 2026-12-15

### Added
- Free, serverless publishing on GitHub Pages (GitHub Actions, sitemap, Open Graph).
- Club content: aims, activity areas, principles, membership and club bodies.
- Five languages (TR, EN, FR, AR, PT) and responsive design.
