# Current Limitations

The site is a static website hosted on GitHub Pages. These limits are deliberate (no paid server) or pending input from the club.

1. **No database or admin panel.** Content lives in `data/demo/*.js` and is edited through GitHub (web editor or git). Each commit to `main` redeploys the site.
2. **Forms need a form service.** Membership, contact and event-registration forms send data only after `CONFIG.forms.endpoint` is set (Formspree or Web3Forms, free tiers). Until then they run in demo mode, say so on screen and transmit nothing. See [DEPLOYMENT.md](DEPLOYMENT.md).
3. **Event registrations are not counted.** Each registration arrives as an email; there is no capacity limit or attendee list on the site.
4. **Client-side rendering.** Page content is rendered by JavaScript. Each page has a static title, description, Open Graph tags and a sitemap entry, but search engines see less text than on a server-rendered site.
5. **Placeholder content.** Officer names, founding date, real events, announcements and contact channels await confirmation from the club president.
6. **Representative media.** Photos in `assets/images/` are placeholder illustrations, not photos of actual members.
7. **Browser storage.** LocalStorage holds only the visitor's chosen interface language.
