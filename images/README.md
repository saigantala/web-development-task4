# Images & Visual Assets Directory

This directory holds visual assets and documentation screenshots for **Spice & Ember**.

## Included Vector Asset
- `hero-tandoor-dish.svg`: Lightweight vector dish illustration rendered on `index.html` with explicit `width="600"`, `height="450"`, and `loading="eager"` to prevent Cumulative Layout Shift (CLS).

## Optimized WebP Production Asset Plan
When replacing the vector illustration or expanding the gallery with culinary photography, convert source photos to `.webp` (quality `80–85`, max width `1200px` for hero, `800px` for cards) using `cwebp` or Squoosh:

- `images/hero-tandoor-dish.webp` — Primary hero plating shot (`600x450` / `1200x900` @2x, `loading="eager"`)
- `images/malabar-prawns.webp` — Signature starter card (`800x600`, `loading="lazy"`)
- `images/black-cod-moilee.webp` — Coastal main course (`800x600`, `loading="lazy"`)
- `images/lamb-roganjosh.webp` — Tandoor main course (`800x600`, `loading="lazy"`)
- `images/saffron-brulee.webp` — Dessert & drink pairing (`800x600`, `loading="lazy"`)

## Capstone Verification Screenshots (Placeholders)
Capture and store the following screenshots for final submission and `README.md` embeds:
- `images/screenshots/home-desktop.png` (`1280x800`)
- `images/screenshots/home-mobile.png` (`375x812` with mobile navigation drawer open/closed)
- `images/screenshots/menu-filtered.png` (active category filter state)
- `images/screenshots/contact-confirmation.png` (reservation form validation & confirmation banner)
