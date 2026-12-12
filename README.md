# Mohamed Ezzat — Portfolio

Personal portfolio for Mohamed Ezzat, independent e-commerce developer and web designer based in Cairo.

**Live site:** https://melbaba75-design.github.io/mohamed-ezzat-portfolio/

A static site in plain HTML, CSS and JavaScript. It has no build step and no dependencies, and runs as-is on GitHub Pages.

## Structure

```
index.html              The whole page (content, SEO metadata, structured data)
404.html                Not-found page used by GitHub Pages
favicon.svg             Vector favicon
robots.txt, sitemap.xml Search engine files
.nojekyll               Tells GitHub Pages to serve files as-is
assets/
  css/style.css         All styles (design tokens at the top under :root)
  js/main.js            Menu, project filters, Cairo clock, scroll reveals
  fonts/                Self-hosted fonts (Bricolage Grotesque, Geist, Geist Mono, IBM Plex Sans Arabic)
  img/og.jpg            Social sharing image (1200×630)
  img/favicon-32.png, img/apple-touch-icon.png
  img/work/             Project screenshots (WebP)
  img/logos/            Platform logos (SVG)
```

## Project screenshots

Every image in `assets/img/work/` is a real screenshot of the live store, captured in December 2026. Each captured project has up to four files:

| File | Size | Used for |
| --- | --- | --- |
| `<name>-desktop.webp` | 1280×800 | Main desktop preview |
| `<name>-desktop-sm.webp` | 640×400 | Small hero thumbnail |
| `<name>-mobile.webp` | 420 px wide | Phone previews |
| `<name>-long.webp` | 720 px wide, tall | Full-page image that scrolls inside the frame on hover |

**For Her** has no screenshot yet: its Vondera storefront blocks automated browsers, so its card shows a placeholder panel. To add one, save `forher-desktop.webp` (1280×800) in `assets/img/work/` and replace the `screen-empty` div in its card with the `<div class="screen">…</div>` markup of another card.

## Updating projects

Every project is an `<article class="project …" data-platform="…">` block inside `<div class="projects">` in `index.html`.

1. **Add a project:** copy an existing `<article>` block and change the name, meta line, description, links, image paths and `alt` text.
2. **Platform filter:** set `data-platform` to `shopify`, `vondera`, `easyorders` or `wordpress`. For a new platform (for example `salla`), add a matching button to `.filters`: `<button type="button" class="chip" data-filter="salla" aria-pressed="false"><img class="pf-logo" src="assets/img/logos/salla.svg" width="18" height="18" alt="" aria-hidden="true">Salla</button>`.
3. **Counts:** update the platform table ("4 stores →") and the section title. The filter buttons show no numbers.
4. **Layout:** the class sets the card's size on the 12-column grid.
   - `p-feature`: full width, with a phone overlay. Add `p-reverse` to mirror it.
   - `p-wide`: 8 columns.
   - `p-narrow`: 4 columns.
   - `p-half`: 6 columns.

   Each row should add up to 12 columns.
5. **Images:** keep them in WebP and include `width`/`height` and `loading="lazy"`.

## Portrait

The header mark shows "ME" until a portrait is added. Save it as `assets/img/portrait.webp` (square, about 160×160), then uncomment the `<img>` inside `.wordmark-mark` in `index.html` (search for `PORTRAIT`).

## Contact details

WhatsApp, phone, Calendly booking (https://calendly.com/mohamedezz1/30min), LinkedIn and Instagram are live. **No email address is published yet.** An email row is ready but commented out in the contact section of `index.html`; search for `EMAIL PLACEHOLDER`. Uncomment it and replace `YOUR-EMAIL@example.com` once a business email is confirmed.

## Local preview

```
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages serves the `main` branch from the repository root. Push to `main` and the site updates within a minute or two.
