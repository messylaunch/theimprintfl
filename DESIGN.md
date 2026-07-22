# DESIGN.md — The Imprint of Florida

## World: The Print Shop of Legacy ("Bold ink & paper")
The surface behaves like a letterpress print floor where the community's story gets
physically impressed onto paper. Everything on screen is either **paper** (warm,
fibrous, light) or **ink** (deep, saturated, permanent). The brand mark is a
fingerprint — the most personal imprint there is — drawn as engraved ridge lines.

User-pinned direction: "Bold ink & paper — warm paper background, oversized type,
orange ink accent, halftone/print textures."

## Palette (Committed strategy — ink carries whole bands)
- `--paper`        #F6EEDF  warm paper ground
- `--paper-deep`   #EFE3CC  darker paper wash / alt bands
- `--ink`          #211711  near-black umber ink (text, dark bands)
- `--ink-soft`     #4A3A2F  secondary text on paper
- `--orange`       #D9481C  primary ink orange (stamps, CTA band, fingerprint)
- `--orange-deep`  #B23413  pressed/hover state
- `--gold`         #C2913A  foil accent — used only for the "legacy" moments
- `--cream-on-ink` #F6EEDF  text on dark bands
- Tinted secondary on orange band: #FFD9C9 (never gray on color)

Bands pace the scroll: paper → paper-deep → ink (events) → paper → ink (tiers rate
card) → orange (closing CTA) → ink (footer).

## Type
- Display: **Young Serif** (chunky old-style; letterpress warmth). Weights: 400 only —
  scale and ink color do the hierarchy work. Display max 6rem, tracking -0.02em.
- Body/UI: **Archivo** (grotesque workhorse), 400/500/600/700; body 16–18px, lh 1.6.
- Kicker system: one named kicker style — the "stamp chip": Archivo 700 caps,
  tracked +0.08em, boxed in a 1.5px ink border, slight rotation (-1deg), like a rubber
  stamp. Used as the single section-label device.

## Grammar / components
- **Registration marks** (⌖ crosshair corners) as quiet print-world details.
- **Halftone dot fields** (SVG pattern) as the only texture; from the print world.
- **Rules**: 1.5–2px solid ink horizontal rules, ledger-style, for list rows.
- **Buttons**: rectangular, 2px ink border. Primary = ink-filled (paper text);
  on dark = paper-filled; hover presses down 2px with hard offset shadow (letterpress).
  Radius 4px max — print corners, not pills (small chips may be stamps, still square).
- **Cards are refused as page structure.** Pillars are ledger rows; team is a credits
  roster; tiers are a rate-card table/board.
- Elevation: hard offset shadows (4px 4px 0 ink) only — no soft blur halos.
- Numbers 01/02 appear only in the two-step mission sequence (real sequence).

## Motion (one authored moment + quiet support)
- Authored moment: the hero fingerprint **draws itself in** (stroke-dashoffset) once,
  then a slow subtle rotation of the outer ridge group. Marquee strip "BUILT TO
  INSPIRE · DESIGNED TO IMPACT" rolls like an ink roller.
- Support: IntersectionObserver reveals (translate+fade from visible default, expo
  ease-out), letterpress button press. All gated by prefers-reduced-motion.

## Accessibility & floor
- Contrast ≥4.5:1 body, ≥3:1 large. Focus-visible: 3px orange outline offset 2px.
- 44px touch targets, mobile-first breakpoints 375/768/1024/1440, no horizontal scroll.
- Semantic landmarks, skip link, alt text on meaningful SVGs, aria-hidden decorations.
