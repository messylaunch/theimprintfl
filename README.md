# The Imprint of Florida — Website Redesign

A single-page redesign concept for [theimprintofflorida.com](https://theimprintofflorida.com/),
built as a fast, dependency-free static site.

**Direction: "Bold ink & paper."** The page behaves like a letterpress print floor —
warm paper ground, deep umber ink, one orange press color, gold foil for legacy
moments. The brand mark is a procedurally generated fingerprint (every person leaves
a mark) that draws itself in on load.

## Structure

```
index.html        — the whole page (hero, mission, pillars, events, team, shop,
                    sponsorship rate card, closing CTA, footer)
css/styles.css    — design system + layout
css/fonts.css     — self-hosted @font-face rules
js/main.js        — mobile nav, scroll reveals, fingerprint draw-in, stat count-up
assets/fonts/     — Young Serif + Archivo (variable), woff2, self-hosted
assets/favicon.svg
PRODUCT.md        — product truth captured from the live site
DESIGN.md         — the visual system contract
```

No build step. Open `index.html` directly, or deploy the repo root to GitHub Pages /
Netlify / any static host.

## Content notes

- All copy, tiers, prices, team names, and the phone number come from the live site.
- Fixed the live site's "Treasure" typo → **Treasurer** (Michael Quinn).
- **Placeholder to replace:** `hello@theimprintofflorida.com` (the live site only has
  an "Email Us" button; swap in the real address in `index.html` — 3 occurrences).
- "Shop All" links to `https://theimprintofflorida.com/shop` — verify that URL.
- The original site's Blog page is out of scope for this one-page concept.
- Hoodie images are flat illustrations (synthetic); replace with product photos when
  available.

## Accessibility & performance

- Semantic landmarks, skip link, keyboard-visible focus, 4.5:1+ text contrast,
  `prefers-reduced-motion` respected, no horizontal scroll at 375/768/1024/1440.
- Everything is inline SVG or self-hosted — zero third-party requests.
