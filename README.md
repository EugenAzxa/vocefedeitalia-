# VoceFede

An interactive learning page and QR code for faith communities, in **English and Italian**.
Live at **https://vocefede.com**.

Children scan, listen, interact, and ask questions out loud about their faith, and hear a warm,
reverent answer back. Every page is meant to be approved by the community's own teachers before it goes live.

This site is a copy of saylavy.world, rebranded as VoceFede and extended with a full Italian version.

## What is here

- `index.html` - the home page (a prebuilt React bundle in `landing/`), with an intro video.
- Twelve faith pages: `protestant.html`, `catholic.html`, `orthodox.html`, `muslim.html`, `hindu.html`,
  `sikh.html`, `jewish.html`, `buddhist.html`, `bahai.html`, `jain.html`, `zoroastrian.html`, `taoist.html`.
  Each has a guide you can talk to, famous people of the faith to "speak with", stories, a quiz,
  a 3D walk-through, and a QR code.
- `index-classic.html` - an older home page, kept from the original but not linked anywhere.

It is a static site: no backend, no build step. Voices use the browser's speech APIs.

## Languages

Every page works in English and Italian. Visitors switch with the **EN | IT** control
(in the page header on faith pages, the language menu on the home page). The choice is remembered.
`?lang=it` or `?lang=en` in a link forces a language, which is useful for QR codes and sharing.
Without a choice, Italian browsers get Italian and everyone else English.
The Orthodox page also keeps its Russian, Ukrainian and Serbian versions.

In Italian mode the guides answer in Italian, speak with an Italian browser voice, and listen in Italian.
The recorded MP3 voice clips in `assets/audio/` are English only, so Italian uses the browser voice.

### How the Italian layer works

- `i18n/it.json` - all translations: `t` (exact English text -> Italian), `p` (patterns with `{0}`),
  `k` (extra Italian keywords so the chat matches Italian questions).
- `assets/js/vf-it-dict.js` - generated from `i18n/it.json`. After editing translations run:
  ```
  node tools/build-it-dict.mjs
  ```
- `assets/js/vf-lang.js` - picks the language, translates the content data before a page renders,
  translates text as it appears on screen, switches speech to Italian, and draws the EN | IT switch.

To fix a wording, find the English text in `i18n/it.json` and change its Italian value.
If some English text still shows in Italian mode, add it to `t` with its translation.

## Contacts

Contacts are not set yet. Fill in `assets/js/vf-config.js` (email, contact link, booking link)
and every contact button and form on the site picks them up.

## Intro video

`assets/js/vf-intro.js` plays `assets/video/intro.mp4` full screen on the home page once per session,
then fades into the page. It can be skipped, and is not shown to visitors who prefer reduced motion.

## The app

VoceFede installs on phones and computers as an app (a Progressive Web App): an icon on the home screen,
full screen, no App Store. It is the same website, so it is always up to date.

- `app.html` - the App tab: what the app is, a slide presentation (also as PDF), and how to install it.
  Linked as **App** in the menu of every page.
- `manifest.webmanifest` - app name, icons, colours, shortcuts.
- `sw.js` - service worker. Network first; pages already visited also open offline. Videos are not cached.
- `assets/js/vf-app.js` - registers the service worker and powers the "Install the app" buttons.
- `assets/app/` - page styles and script, app icons, phone screenshots (`shots/en-*.jpg`, `shots/it-*.jpg`)
  and the presentation PDFs (`VoceFede-app-presentation-en.pdf` / `-it.pdf`).

To refresh the screenshots or PDFs after the site changes, re-capture them at 390x844 and print `app.html`
to a 1280x720 PDF (the page has a print layout with one slide per page).
After changing `sw.js`, bump `CACHE` in it so installed apps drop the old cache.

## Run locally

```
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy (GitHub Pages + vocefede.com)

1. Push to `main` on `EugenAzxa/vocefedeitalia-`.
2. Repo **Settings -> Pages**: Source **Deploy from a branch**, branch **main / (root)**.
   The `CNAME` file already says `vocefede.com`.
3. At the domain registrar, set the DNS for vocefede.com:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www`: `eugenazxa.github.io`
   - remove any other `A` / forwarding records for `@`
4. Once DNS resolves, tick **Enforce HTTPS** in Settings -> Pages.

QR codes encode the live page URL, so printed codes open the real page.

## Sensitivity

The answering voice is always a teacher or guide, never God, a prophet, or a deity. Islam pages have no
depiction of Allah, the Prophet, or any prophet. No images of God on Jewish or Sikh pages.
The word "idol" ("idolo") is never used. Icons are "venerated" ("venerate"), not worshipped.
The Italian translation follows the same rules.

## Files

```
index.html               Home page (React bundle in landing/)
*.html                   One page per faith (12)
assets/css/style.css     Design system + faith colour themes
assets/js/faith-data.js  Content, guides, per-faith Q&A
assets/js/faith-people.js People of each faith and their answers
assets/js/faith.js       Renders a faith page + the ask/listen engine
assets/js/vf-*.js        VoceFede: language layer, Italian dictionary, contacts, intro, app install
app.html                 The App tab (presentation + install)
manifest.webmanifest     Installable app manifest
sw.js                    Service worker (offline for visited pages)
assets/app/              App page assets, icons, screenshots, presentation PDFs
i18n/it.json             Italian translations (source)
tools/                   Helper scripts
```

Made with reverence for every faith. Scan, listen, interact, learn.
