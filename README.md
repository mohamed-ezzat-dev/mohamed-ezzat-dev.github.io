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
```

## Project screenshots

Every image in `assets/img/work/` is a real screenshot of the live store, captured in December 2026. Each captured project has up to four files:

| File | Size | Used for |
| --- | --- | --- |
| `<name>-desktop.webp` | 1280×800 | Main desktop preview |
| `<name>-desktop-sm.webp` | 640×400 | Small hero thumbnail |
| `<name>-mobile.webp` | 420 px wide | Phone previews |
| `<name>-long.webp` | 720 px wide, tall | Full-page image that scrolls inside the frame on hover |

**Roqico, Beitique and For Her** have no screenshots. Their Vondera storefronts block automated browsers, so they appear as a text index with links to the live stores. To add screenshots, save desktop (1280×800) and mobile (420 px wide) WebP files using the naming above. Then turn their rows into full project cards by copying the markup of an existing card.

## Updating projects

Every project is an `<article class="project …" data-platform="…">` block inside `<div class="projects">` in `index.html`.

1. **Add a project:** copy an existing `<article>` block and change the name, meta line, description, links, image paths and `alt` text.
2. **Platform filter:** set `data-platform` to `shopify`, `vondera` or `easyorders`. For a new platform (for example `salla`), add a matching button to `.filters`: `<button type="button" class="chip" data-filter="salla" aria-pressed="false">Salla <sup>1</sup></button>`.
3. **Counts:** update the numbers in the filter buttons (`<sup>4</sup>`), the platform table ("4 stores →") and the section title.
4. **Layout:** the class sets the card's size on the 12-column grid.
   - `p-feature`: full width, with a phone overlay. Add `p-reverse` to mirror it.
   - `p-wide`: 8 columns.
   - `p-narrow`: 4 columns.
   - `p-half`: 6 columns.
   - `p-phone`: 4 columns, phone-only screenshot.

   Each row should add up to 12 columns.
5. **Images:** keep them in WebP and include `width`/`height` and `loading="lazy"`.

## Contact details

WhatsApp, LinkedIn and Instagram are live. **No email address is published yet.** An email row is ready but commented out in the contact section of `index.html`; search for `EMAIL PLACEHOLDER`. Uncomment it and replace `YOUR-EMAIL@example.com` once a business email is confirmed.

## Local preview

```
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages serves the `main` branch from the repository root. Push to `main` and the site updates within a minute or two.
