# Assets

Where every file in `src/assets/images/` and `src/assets/icons/` comes from and where it is used.

| File | Type | Source | Used on |
| --- | --- | --- | --- |
| `docs/assets/comu-afro-logo.png` | PNG, 520×520 | The club's official logo (contains the ÇOMÜ emblem; use approved by the club). Kept outside `src/`, so it is not published | Source for the smaller copies; README |
| `images/comu-afro-logo-128.webp` | WebP, 128×128, 7 KB | Made from the logo | Header, mobile menu, footer, membership card (the site uses this small copy) |
| `images/og-image.jpg` | JPG, 1200×630 | Made from the logo | Link previews (WhatsApp, Instagram, X …) |
| `icons/favicon-64.png` | PNG, 64×64 | Made from the logo | Browser tab icon |
| `icons/apple-touch-icon.png` | PNG, 180×180 | Made from the logo | iPhone/iPad home screen icon |
| `icons/icon-192.png`, `icons/icon-512.png` | PNG, 192×192 and 512×512 | Made from the logo | Android home screen icon (listed in `manifest.webmanifest`) |
| `icons/icon-maskable-512.png` | PNG, 512×512 | Logo at 78 % on its light background | Android icon that the phone may crop to a circle or rounded square |
| `images/photos/tanitim-gunleri-01…05.webp` | WebP | The club's real photos — Club Promotion Days (`-05`: the ÇOMÜ Rector visiting the stand) | Home page (hero, "Who we are", carousel), Culture card, gallery |
| `images/photos/dil-dersleri-01…06.webp` | WebP | Real — Language Classes and Speaking Club | Academic card, home carousel, gallery |
| `images/photos/doga-gezisi-01…03.webp` | WebP | Real — Nature Trip and Picnic | Community card, gallery |
| `images/photos/sertifika-01…02.webp` | WebP | Real — Certificate Ceremony | Career card, gallery |
| `images/photos/futbol-01.webp` | WebP | Real — Football Night | Volunteering/Sport card, gallery |
| `images/photos/ulke-tanitimi-01.webp` | WebP | Real — Country Presentation | Gallery |
| `fonts/ibm-plex-sans-arabic-*.woff2` | WOFF2 | [IBM Plex Sans Arabic](https://github.com/IBM/plex), SIL Open Font License | Arabic text |

> The photos were chosen from WhatsApp photos supplied by the club (17 December 2026), resized to 1600 px and stripped of metadata. Everyone whose face can be recognised must have given the club permission to publish. The mosque visit photos were left out without explicit consent, because they can reveal religious belief (KVKK Art. 6). How to add photos: [CONTENT_GUIDE.md → Adding photos](CONTENT_GUIDE.md#adding-photos).

## Rules

- Photos go in `images/photos/` as **WebP**, long edge at most 1600 px, preferably under 300 KB.
- Each photo has an 800 px copy with the same name in `images/photos/thumbs/`, used wherever the photo is shown small (cards, carousel, album grid). The full photo is used for the home page hero, event pages and the photo viewer.
- File names are lowercase, without Turkish characters, with hyphens between words: `afrika-gunleri-2027-01.webp`.
- If the logo changes, `comu-afro-logo-128.webp`, `og-image.jpg`, `favicon-64.png`, `apple-touch-icon.png` and the three `icon-*.png` files must be regenerated.
- No photos are used for the executive board (club decision).
