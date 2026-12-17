# Deployment (GitHub Pages — free)

The site is fully static; it needs no server, database or paid hosting.

| | |
| --- | --- |
| **Repository** | [github.com/asad-maiga/comu-afro](https://github.com/asad-maiga/comu-afro) (public) |
| **Live address** | http://asadmaiga.me/comu-afro/ |
| **Workflow** | [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) |
| **Form service** | Formspree, endpoint in [`src/assets/js/core/config.js`](../src/assets/js/core/config.js) |

## How it works

On every push to `main`, GitHub Actions runs:

```text
checkout → Node 22 → scripts/check.mjs → scripts/build.mjs → _site/ → GitHub Pages
```

If the check fails, nothing is published and the live site stays at its last successful version. You can follow the status in the repository's **Actions** tab; a deployment usually takes 1–2 minutes.

## First-time setup (if the site moves to a new repository)

1. Create a public repository on GitHub and push the code:
   ```bash
   git remote add origin https://github.com/<user>/comu-afro.git
   git push -u origin main
   ```
2. Choose **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Wait for the "Deploy to GitHub Pages" workflow in the **Actions** tab to turn green.
   The site opens at `https://<user>.github.io/comu-afro/`.

## Forms (Formspree)

The membership, contact and event registration forms are delivered by email through [Formspree](https://formspree.io). The free plan accepts a limited number of submissions per month.

1. Create a Formspree account, add a form with **+ New Form** and choose the email that receives notifications (the club address).
2. **Click the link in Formspree's verification email.** Nothing is delivered to an unverified address.
3. Put the form endpoint (`https://formspree.io/f/xxxxxxxx`) in `config.js`:
   ```js
   forms: Object.freeze({
     endpoint: 'https://formspree.io/f/xxxxxxxx'
   })
   ```
4. Send a test message from the site; it should appear in the **Submissions** list on the Formspree dashboard and in the inbox (check **Spam** if needed).

This endpoint is public by design and safe to commit. Each submission includes the form type (`membership`, `contact`, `event-registration`) and the visitor's language. A hidden trap field (`_gotcha`) stops simple spam bots; more protection can be turned on in the Formspree dashboard.

If `endpoint` is left empty, the forms **send nothing** and tell the visitor so.

**If messages do not arrive:** check Formspree → the form → **Submissions** (and **Spam**). If the submission is there, the problem is on the email side: check that the target address is verified and look in the spam folder. If it is not there either, look at the error in the browser console.

## Custom domain

The site is currently served under the user page's domain (`asadmaiga.me`); that setting lives in the user page repository, not in this one.

To use a separate domain for the club (e.g. `comuafro.org`):

1. Create a `src/CNAME` file containing only the domain (the build copies it into `_site/`).
2. Add the GitHub Pages DNS records at the domain provider ([GitHub docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. Enter the domain under **Settings → Pages** and, once DNS is verified, tick **Enforce HTTPS**.

> **HTTPS:** The live address currently opens only over `http://`: `https://asadmaiga.me` fails with a certificate error, because GitHub has not issued a certificate for the domain yet, and `https://asad-maiga.github.io/comu-afro/` redirects to the `http://` address. Over plain HTTP, someone on the same network (for example public Wi-Fi) could alter the pages a visitor sees. To fix it, in the **asad-maiga.github.io** repository go to **Settings → Pages**, remove the custom domain, save, enter `asadmaiga.me` again, wait until GitHub reports the certificate as issued (minutes to about a day), then tick **Enforce HTTPS**. Afterwards, add `upgrade-insecure-requests` to the CSP list in `scripts/build.mjs`.

## Pre-launch checklist

- [x] Founding date, advisor, executive board, contact channels
- [x] Approval to use the logo with the ÇOMÜ emblem
- [x] Form service connected
- [x] Confirm that a test message sent from a form reaches the club email (17 December 2026)
- [x] Privacy policy and information notice (KVKK)
- [ ] Review of the privacy text by the Department of Health, Culture and Sports / the ÇOMÜ KVKK office
- [ ] Settle the KVKK Art. 9 basis for transferring form data abroad
- [ ] Audit Board members
- [ ] Approved events and announcements
- [x] Replace the illustrative images with real photos
- [ ] Confirm publication permission from the people in the photos
- [ ] Enforce `https://`
- [ ] `npm run check` is clean and the [device test list](DEVELOPMENT.md#manual-test-list-before-publishing) is done
