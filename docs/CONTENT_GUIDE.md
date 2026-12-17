# Content Guide

This guide is written so that a club member who does not code can update the site.

## The basic method (GitHub web interface)

1. Open the file you want to edit at [github.com/asad-maiga/comu-afro](https://github.com/asad-maiga/comu-afro).
2. Click the ✏️ (**Edit this file**) icon at the top right.
3. Make the change; watch the quotes and commas.
4. **Commit changes…** → write a short description (e.g. "Add African Days event") → **Commit changes**.
5. The site updates itself after 1–2 minutes. A green ✓ in the **Actions** tab means it was published; a red ✗ means the change has a typo and the live site stays as it was.

> **Language rule:** Every text field has the form `{ tr: '…', en: '…', fr: '…', ar: '…', pt: '…' }`. A missing language falls back to English; `tr` and `en` are enough to start.
>
> **Quote rule:** For an apostrophe inside text, type `’` instead of a straight `'` (e.g. `Çanakkale’de`). A straight `'` breaks the file.

---

## Adding an event

File: [`src/data/events.js`](../src/data/events.js)

Copy the template at the top of the file between `return [` and `];` and fill it in:

```js
return [
  {
    id: 'evt-2027-afrika-gunleri',
    slug: 'afrika-kultur-gunleri-2027',
    category: 'culture',                    // culture | academic | community | career | social
    status: 'published',
    allowRegistration: true,                // show the registration form?
    startDate: '2027-04-15T18:00:00+03:00', // date and time (Turkey time)
    location: { tr: 'ÇOMÜ Terzioğlu Yerleşkesi, Kongre Merkezi', en: 'ÇOMÜ Terzioğlu Campus, Congress Centre' },
    title:    { tr: 'Afrika Kültür Günleri', en: 'African Cultural Days' },
    summary:  { tr: 'Müzik, yemek ve ülke tanıtımlarıyla bir akşam.', en: 'An evening of music, food and country presentations.' },
    description: { tr: 'Ayrıntılı açıklama…', en: 'Full description…' },
    coverMediaId: 'med-tanitim-01',         // id of a photo in the gallery
    albumId: null
  }
];
```

- Separate several events with commas.
- Past events are listed under "past" automatically.
- **Weekly events** (such as the language classes) use `recurrence` instead of `startDate`; the site shows "Every Tuesday · 17:30–19:30" and works out the next session by itself:
  ```js
  recurrence: { weekday: 2, start: '17:30', end: '19:30' },          // one day: 0 Sunday, 1 Monday … 6 Saturday
  recurrence: { weekdays: [2, 3, 4, 5], start: '17:30', end: '19:30' }, // several days: shown as "Tuesday to Friday"
  ```
  The language classes are one event, "Foreign Language Classes & Speaking Club", held Tuesday to Friday; on purpose it does not say which language is taught on which day. To change the days or time, edit its `recurrence`; to pause it (e.g. for the semester break), set its `status` to `'draft'`. Old addresses can be kept working by listing them in `aliases`.
- **An event with no known date** can leave out `startDate`; it is listed as a past event without a date.
- **Only the day or the year is known:** write `startDate: '2025-11-01'` or `startDate: '2025'`; the site shows just the date or the year.
- **Events before the founding date** (`foundedDate` in `settings.js`) are tagged "Before the club's founding" automatically. Past events are listed most recent first.
- Publish only events **approved by the Club Advisor and the university**.

## Adding an announcement

File: [`src/data/announcements.js`](../src/data/announcements.js). The template is at the top of the file.

- `pinned: true` keeps the announcement at the top.
- With `expiresAt: '2027-05-01T00:00:00+03:00'`, the announcement hides itself after that date.
- `status: 'draft'` keeps it without publishing.

## Updating the executive board

File: [`src/data/leadership.js`](../src/data/leadership.js)

Each person is one line:

```js
person('ldr-board-1', 10, 'board', 'Mufid Sime SAKA', { en: 'President', fr: 'Président', tr: 'Başkan', ar: 'الرئيس', pt: 'Presidente' }),
```

| Field | Meaning |
| --- | --- |
| `'ldr-board-1'` | Unique id |
| `10` | Order (smaller comes first) |
| `'board'` | Group: `advisor`, `board` (executive board) |
| `'Mufid Sime SAKA'` | Full name (the same in every language) |
| `{ … }` | Role, in five languages |

For a new term, changing the names is enough. The page currently has only advisor and executive board sections; adding the Audit Board members needs a new section on the page (ask the developer).

At the club's request, **no photos are used** for the executive board.

## Contact details and founding date

File: [`src/data/settings.js`](../src/data/settings.js)

```js
foundedDate: '2026-10-14',
contact: {
  email: 'afrocomu17@gmail.com',
  instagram: 'afrocomu',          // without @
  whatsapp: '+905446624521',      // international format
  // phone: '+90…',               // optional; adds a "Call" button (not used now)
  …
}
```

A channel left empty (`''`) has no icon on the site.

## Adding photos

1. Prepare the photo as **WebP**, with the long edge at most **1600 px** and preferably **under 300 KB** ([squoosh.app](https://squoosh.app) is free).
2. Upload it to `src/assets/images/photos/` (on GitHub: **Add file → Upload files**). Use no Turkish characters or spaces in the file name: `afrika-gunleri-2027-01.webp`.
   Optional: add a seventh value to the photo row, such as `'center 30%'`, to choose which part of the photo stays visible when cards crop it (the default is `'center 36%'`).
   Recommended: also upload a copy with the long edge at **800 px** and the **same file name** to `src/assets/images/photos/thumbs/`. Cards, the carousel and album grids load this small copy, which makes pages much lighter on phones. If it is missing, the site shows the full photo and `npm run check` prints a reminder.
3. Add a row to the `PHOTOS` list in [`src/data/albums.js`](../src/data/albums.js):

```js
['med-afrika-gunleri-01', 'alb-afrika-gunleri', 'afrika-gunleri-2027-01.webp', false,
  L('Opening speech', 'Discours d’ouverture', 'Açılış konuşması', 'كلمة الافتتاح', 'Discurso de abertura'),
  L('Club president speaking on stage', '…', 'Sahnede konuşma yapan kulüp başkanı', '…', '…')],
```

   Order: id, album id, file name, show it in the home page carousel (`true`/`false`), caption, `alt` text. Language order inside `L(...)`: English, French, Turkish, Arabic, Portuguese. The carousel shows the `true` photos in the order they appear in the list.

4. For a new album, add an entry to the `ALBUMS` list (`id`, `slug`, `order`, `coverMediaId`, `title`, `description`). A smaller `order` is shown first.

> **Permission:** Everyone whose face can be recognised in a photo must have agreed to it being shared.
>
> **`alt` text:** Describe in one sentence what the photo shows, for visitors who are blind or have low vision.

When you add photos, update the table in [ASSETS.md](ASSETS.md) too.

## Club introduction (aims, activities, membership)

File: [`src/data/club.js`](../src/data/club.js). The sections on the About, Events and Membership pages come from here. Each item has the form `L('English', 'French', 'Turkish', 'Arabic', 'Portuguese')`; **the order matters**.

## Privacy policy

File: [`src/data/privacy.js`](../src/data/privacy.js). The full text in five languages; **the Turkish text is authoritative**.

If any of the following changes, the text must be updated **the same day**; otherwise the information notice no longer reflects reality (KVKK Art. 10):

- a field is added to or removed from a form,
- a new service starts being used (form service, email, analytics, maps, video …),
- the club email address or postal address changes,
- retention periods change.

Edit all five languages each time and refresh the `UPDATED` date at the top of the file.

## Interface text

Menu, button and heading labels live in `src/locales/<lang>.js`. When you change a label, update the same key in **all five files**.

## If a change breaks the site

Click the red ✗ in the **Actions** tab on GitHub; the error message says which line of which file has the problem. The live site stays at its last successful version. To undo, open the earlier version from the file's **History** page and paste its content back.
