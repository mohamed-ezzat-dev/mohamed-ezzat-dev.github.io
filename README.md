# Mohamed Ezzat — Portfolio

Personal portfolio for Mohamed Ezzat, independent e-commerce developer and web designer based in Cairo.

**Live site:** https://mohamed-ezzat-dev.github.io/

A static site in plain HTML, CSS and JavaScript. It has no build step and no dependencies, and runs as-is on GitHub Pages.

## Structure

```
index.html              The whole page (content, SEO metadata, structured data)
404.html                Not-found page used by GitHub Pages
platforms/
  shopify.html          Shopify projects page
  easy-orders.html      Easy Orders projects page
  vondera.html          Vondera projects page
  wordpress.html        WordPress projects page
favicon.svg             Vector favicon
robots.txt, sitemap.xml Search engine files
.nojekyll               Tells GitHub Pages to serve files as-is
assets/
  css/style.css         All styles (design tokens at the top under :root)
  js/main.js            Menu, platform jump buttons, Cairo clock, scroll reveals
  fonts/                Self-hosted fonts (Bricolage Grotesque, Geist, Geist Mono)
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

## Updating projects

Every project is an `<article class="project …" data-platform="…">` block inside `<div class="projects">` in `index.html`.

1. **Add a project:** copy an existing `<article>` block and change the name, meta line, description, links, image paths and `alt` text.
2. **Platform jump:** all projects always show. Clicking a platform chip (or "See projects →" in the platform table) only scrolls to that platform's first project; nothing is filtered or hidden. Set `data-platform` to `shopify`, `vondera`, `easyorders` or `wordpress`. For a new platform (for example `salla`), add a matching button to `.filters`: `<button type="button" class="chip" data-jump="salla"><img class="pf-logo" src="assets/img/logos/salla.svg" width="18" height="18" alt="" aria-hidden="true">Salla</button>`.
3. **Counts:** update the section title ("Seventeen live projects…"). The platform chips and platform table show no numbers.
4. **Layout:** the class sets the card's size on the 12-column grid.
   - `p-feature`: full width, with a phone overlay. Add `p-reverse` to mirror it.
   - `p-wide`: 8 columns.
   - `p-narrow`: 4 columns.
   - `p-half`: 6 columns.

   Each row should add up to 12 columns.
5. **Images:** keep them in WebP and include `width`/`height` and `loading="lazy"`.

## Portrait

The header mark shows the portrait from `assets/img/portrait.webp` (160×160 WebP). To change it, replace that file. If the file is missing, the mark falls back to the letters "ME".

## Contact details

WhatsApp, phone, email (melbaba75@gmail.com), Calendly booking (https://calendly.com/mohamedezz1/30min), LinkedIn and Instagram are all live in the contact section of `index.html`.

## Local preview

```
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages serves the `main` branch from the repository root. Push to `main` and the site updates within a minute or two.
