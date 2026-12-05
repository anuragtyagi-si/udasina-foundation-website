# Image credits and usage

All editorial images are real photographs downloaded into `src/assets/`.
No image is hotlinked at runtime. Source links below are
outbound credits, not image requests. No generative imagery is used.

These photographs illustrate areas of inquiry; they do **not** depict Foundation
facilities, staff, fieldwork or completed research. The same assets are reused
decoratively on research cards (`alt=""`); editorial figures have descriptive alt
text. Credits are kept in this file only, not on the pages. Do not replace them with wellness stock imagery.

| Local source | Photographer | Original source | Licence |
| --- | --- | --- | --- |
| `src/assets/laboratory.jpg` | [Louis Reed](https://unsplash.com/@_louisreed) | [Refill of liquid on tubes](https://unsplash.com/photos/refill-of-liquid-on-tubes-pwcKF7L4-no), CDN ID `photo-1532187863486-abf9dbad1b69` | [Unsplash License](https://unsplash.com/license) |
| `src/assets/forest.jpg` | [Łukasz Szmigiel](https://unsplash.com/@szmigieldesign) | [Forest trees](https://unsplash.com/photos/forest-trees-jFCViYFYcus), CDN ID `photo-1441974231531-c6227db76b6e` | [Unsplash License](https://unsplash.com/license) |
| `src/assets/water.jpg` | [kazuend](https://unsplash.com/@kazuend) | [Mountain stream flowing over grey rocks](https://unsplash.com/photos/mountain-stream-flowing-over-grey-rocks-cCthPLHmrzI), CDN ID `photo-1437482078695-73f5ca6c96e2` | [Unsplash License](https://unsplash.com/license) |

Source/licence checked 5 December 2026. These are standard Unsplash photographs,
not Unsplash+ assets. The Unsplash License permits downloading, copying, modifying
and distributing images, including commercial use, without permission or required
attribution. It excludes selling unmodified images and compiling a competing
image service. Credits are retained voluntarily; this website does neither
excluded activity. No identifiable people or third-party logos appear in the
editorial photographs.

## Local optimisation

- `Photo.astro` emits responsive AVIF and WebP plus a local fallback using Astro's
  image pipeline, at 480/768/1024 pixels and a maximum of 1440 pixels (1400 for
  forest, 1200 for water, avoiding upscaling; hero capped at 1280). Encoder
  quality is tuned per source to meet delivery budgets while preserving detail. The above-the-fold photograph loads
  eagerly; below-fold photographs load lazily.
- `PillarCard.astro` generates local 400/700-pixel AVIF/WebP variants. All generated
  images include dimensions to reserve layout space.
- Unused, separately encoded copies formerly in `public/images/` were removed;
  `src/assets/` is the single source of editorial photography.

## Client artwork, icons and social preview

`public/logo.jpg` is the client-supplied Foundation logo, not stock photography.
The `public/og-image.png` is a 1200×630 brand composition using that
unchanged logo and typeset text, not a photograph or AI image. Its background and typography now follow the final
Gemini tokens and Newsreader/IBM Plex Sans pairing. Usage follows the
client's supplied artwork; the Unsplash License does not apply to it.

`favicon.ico` (16/32/48 pixels), `favicon-32.png` and `apple-touch-icon.png`
(180 pixels) are proportionally resized, non-destructively framed derivatives of the supplied logo, without
redrawing or recolouring. Tab icons frame the outer gold seal (excluding only
outside whitespace/tagline); the Apple icon frames the complete original on white
with at least 8% margin. Lucide interface icons are distributed under
the [ISC licence](https://lucide.dev/license), not stock photographs.

## Mandatory imagery QC

See [the eight-gate audit](imagery-qc.md) for every unique photo, original artwork,
framed icon and social composite. No AI image was used. The original supplied
logo remains byte-for-byte unchanged; responsive crops never imply Foundation
ownership of a photographed facility or site.
