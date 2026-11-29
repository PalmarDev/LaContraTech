# Official La Contra Tech artwork

Copyright La Contra Tech, C.A. Intellectual property of Gabriel Palmar.
The owner supplied `Blanco.png` and `Negro.png`. Preserve these originals without
modification. The artwork includes the geometric lettering, stylized initial letters,
secondary `TECH, C.A.` line and two decorative dot groups. Do not substitute a font,
reconstruct the mark with CSS, stretch it, apply color filters or animate its letters.

## Web assets

| Asset | Source | Pixel dimensions | Use |
| --- | --- | --- | --- |
| `la-contra-tech-white.png` | `Blanco.png` | 1126 × 319 | Dark backgrounds |
| `la-contra-tech-dark.png` | `Negro.png` | 1057 × 296 | Light backgrounds |

Both are genuine RGBA PNGs with transparent backgrounds. These are lossless rectangular
crops, with no resizing, recoloring, thresholding or pixel edits inside the crop.
Each source has its own original proportions; do not force identical aspect ratios.
Coordinates in the original 1254 × 1254 images:

- White: left 64, top 496, width 1126, height 319.
- Dark: left 103, top 497, width 1057, height 296.

The crop surrounds all source pixels with alpha greater than 8, plus 16 pixels of
clear space. Only distant, almost-transparent noise and excess canvas outside those
bounds are omitted. Existing edge pixels and the decorative details are retained.

## Vectorization pending

`la-contra-tech-white.svg` and `la-contra-tech-dark.svg` are intentionally pending:
the supplied files are raster originals. No faithful vector source is available.
Do not wrap a PNG in an SVG or present an automatic approximation as the official mark.
Obtain the owner's original vector artwork, or review an accurate traced version
against both supplied originals before adding genuine path-based SVGs.

## React usage

Routes and native dimensions are centralized in `src/lib/branding.ts`.
Use `src/components/branding/CompanyLogo.tsx` with `variant="white"` on dark surfaces
or `variant="dark"` on light surfaces. Pass `width` or `height` and a responsive `sizes`
value when appropriate. CSS retains `height: auto` and `object-fit: contain`.
Use the default accessible company name; use `alt=""` only when an enclosing element
already supplies an equivalent accessible description. Reserve `priority` for images
visible at entry. Next.js provides responsive image optimization for these PNGs.
