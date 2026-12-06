# Amina Sabit - personal website (Software Engineering TSIS #01)

A three-language (Kazakh / Russian / English) personal website designed as a "walkable timeline":
life chapters are drawn as coloured halls on a year timeline, and each hall opens a "room" with framed
exhibits and museum plaques. The design takes ideas from the art-history museum site artmuseum.artfrompixels.com
(timeline bands, year range slider, paper palette), but the layout, content and code are original.

- Static site: HTML + CSS + vanilla JavaScript, no framework, no build step, no dependencies.
- Hosting: InfinityFree free subdomain over HTTPS.
- All text lives in `site/assets/js/content.js` (content is kept separate from presentation).

## Repository map

```
site/                    <- upload THIS folder's contents to InfinityFree htdocs/
  index.html             main hall: intro, timeline (or gallery) and year slider
  education.html         Room I   - KBTU, school-lyceum, subject catalogue
  activities.html        Room II  - chess, teaching English, achievements
  projects.html          Room III - projects / evidence of skills
  plans.html             Room IV  - future plans (cybersecurity)
  contact.html           Room V   - contact links, form, privacy statement, photo credits
  404.html               custom "room closed" page
  .htaccess              HTTPS redirect, UTF-8, security headers, 404 page
  assets/css/style.css   all styles
  assets/js/content.js   ALL text (kk, ru, en) + timeline data + photo list
  assets/js/app.js       rendering, language switch, timeline, form validation
  assets/img/            your own photos go here (see assets/img/README.txt)
docs/                    report, AI evidence, diagrams (PlantUML + Mermaid)
tools/check.mjs          automated checks (translations, links, dashes, alt text, privacy)
tools/shots.py           Playwright screenshots for test evidence
tools/generate_pages.py  regenerates the HTML page shells
AGENTS.md                instructions for AI coding agents working on this repo
```

## Commands

```bash
node tools/check.mjs                     # automated checks - must report 0 errors
cd site && python3 -m http.server 8000   # local preview at http://localhost:8000
python3 tools/shots.py "home,index.html?lang=kk,390,844,1"   # screenshot (needs the server running + playwright)
```

## How to edit

- Change text: edit `site/assets/js/content.js`, always in all three languages, then run `node tools/check.mjs`.
- Add your photos: copy them into `site/assets/img/` with the names listed in `assets/img/README.txt`.
  Until a photo exists the site shows an empty labelled frame.
- Contact: set `SITE.contact.email` (and optional GitHub / LinkedIn) in `content.js`.
- Subjects: compare `SITE.subjects` with your transcript, then set `subjectsVerified: true`.
- Language in a link: `page.html?lang=kk|ru|en`. The choice is remembered in localStorage.

## Deploy to InfinityFree

1. Create a free account at infinityfree.com, then "Create Account" with a free subdomain (e.g. `aminasabit.free.nf`).
2. Control panel - SSL certificates - request the free certificate for the subdomain and wait until it is issued.
3. Open the Online File Manager (or FTP with FileZilla), go to `htdocs/`, delete the default `index2.html`,
   and upload everything inside `site/` (including the hidden `.htaccess`).
4. Open `https://<your-subdomain>/` and run the deployed-site tests in `docs/01_Report.md` section 7.

## Licences

- Code: MIT (see `LICENSE`).
- Text and personal photos: (c) 2026 Amina Sabit, all rights reserved.
- Stock photographs: Wikimedia Commons, each under its own licence - see `CREDITS.md` and the site's Photo credits section.
- Fonts: Cormorant Garamond and PT Serif from Google Fonts, SIL Open Font License 1.1.
