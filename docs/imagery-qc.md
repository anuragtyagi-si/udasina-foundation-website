# Imagery QC — Redesign v2 Stage 2

All imagery is the supplied generated v2 set (`src/assets/v2`, 18 masters). No other image source is used. Provenance: [image-credits.md](image-credits.md).

## Placements

| Placement | Master | Frame | Crop focus |
|---|---|---|---|
| Home hero, 1024px and wider | hero-wide.jpg | full-bleed behind the text card | centre |
| Home hero, below 1024px | hero-16x10.jpg | 16:10 | centre |
| Home I — inset | section1-study.jpg | 16:9 | centre |
| Home III — panoramic | water-research-wide.jpg | 21:9 desktop, 16:10 mobile | centre |
| Home IV — portrait | integrative-health-4x5.jpg | 4:5 | centre |
| Home V — panoramic | regeneration-wide.jpg | 3:1 desktop, 16:10 mobile | centre |
| Home VI and /ananta backdrop (about 18% opacity, decorative) | ananta-studio.jpg | 16:9 | centre |
| Home VII, About feature, Get Involved | collaboration.jpg | 16:9 / 21:9 | centre |
| Research overview hero | hero-wide.jpg | 3:2 desktop, 16:9 mobile | centre |
| About hero | about-archive.jpg | 3:2 desktop, 16:9 mobile | centre |
| Pillar 01 | section1-study.jpg | 3:2 | centre |
| Pillar 02 | pillar02-bioinfo.jpg | 3:2 | centre |
| Pillar 03 | water-research-wide.jpg | 3:2 | centre |
| Pillar 04 | integrative-health.jpg | 3:2 | left |
| Pillar 06 | integrative-health.jpg | 3:2 | right |
| Pillar 07 | food-lab.jpg | 3:2 | centre |
| Pillar 05 | pillar05-floral.jpg | 4:3 | centre |
| Pillar 08 | regeneration.jpg | 16:9 | right |
| Pillar 09 | regeneration.jpg | 16:9 | centre |
| Pillar 10 | pillar10-remediation.jpg | 4:3 | centre |
| Pillar 11 | regeneration.jpg | 3:2 | bottom |
| Pillar 12 | collaboration.jpg | 3:2 | centre |
| Pillar 13 | pillar13-ai.jpg | 3:2 | centre |

Pillar pages use a 16:9 frame below 1024px. **Pillar 13** has its own plate (`pillar13-ai.jpg`). Home VII is typographic (no photograph). Contact hero uses `collaboration.jpg`; Get Involved hero uses `get-involved.jpg`; the ANANTA page shows `ananta-studio.jpg` at full strength as a full-width band (16:7 desktop, 16:9 mobile) above "Five learning levels".

## Export

- Astro image pipeline (`src/components/Plate.astro`), AVIF then WebP sources, WebP fallback `<img>` with explicit width and height.
- **Quality first (Anurag, 5 Dec 2026):** every rung is encoded at AVIF q68 / WebP q84, above the q62 / q78 floor. There are no byte budgets and no quality step-down.
- Width ladder 480 / 768 / 1200 / 1672 / 2400 / 2880 on desktop sources (480 / 768 / 1200 / 1672 on art-directed mobile sources), never upscaled: a master narrower than a rung ships its own largest crop instead (1121w for the 1122px-wide 4:5 masters), and every ladder ends at the master crop width (2172w regeneration-wide, 3344w hero-wide, 2896w water-research-wide). A rung within 2% of the master crop is skipped.
- The hero image on each page is `loading="eager"` with `fetchpriority="high"`; every other image is lazy.

## Exported sizes (largest file per master, role, format and width)

| Master | Role | Format | Widths and sizes |
|---|---|---|---|
| about-archive | hero | avif | 480w 18 KB, 768w 36 KB, 1200w 68 KB, 1411w 86 KB, 1672w 106 KB |
| about-archive | hero | webp | 480w 21 KB, 768w 41 KB, 1200w 78 KB, 1411w 97 KB, 1672w 117 KB |
| ananta-studio | hero | avif | 480w 29 KB, 768w 58 KB, 1200w 109 KB, 1672w 175 KB |
| ananta-studio | plate | avif | 480w 32 KB, 768w 64 KB, 1200w 115 KB, 1254w 126 KB, 1672w 175 KB |
| ananta-studio | hero | webp | 480w 36 KB, 768w 72 KB, 1200w 131 KB, 1672w 206 KB |
| ananta-studio | plate | webp | 480w 41 KB, 768w 79 KB, 1200w 140 KB, 1254w 151 KB, 1672w 206 KB |
| collaboration | hero | avif | 480w 33 KB, 768w 60 KB, 1200w 106 KB, 1411w 130 KB, 1672w 166 KB |
| collaboration | plate | avif | 480w 32 KB, 768w 60 KB, 1200w 106 KB, 1672w 166 KB |
| collaboration | hero | webp | 480w 41 KB, 768w 74 KB, 1200w 130 KB, 1411w 152 KB, 1672w 195 KB |
| collaboration | plate | webp | 480w 38 KB, 768w 73 KB, 1200w 130 KB, 1672w 195 KB |
| food-lab | hero | avif | 480w 40 KB, 768w 79 KB, 1200w 144 KB, 1411w 180 KB, 1672w 219 KB |
| food-lab | hero | webp | 480w 49 KB, 768w 100 KB, 1200w 179 KB, 1411w 224 KB, 1672w 264 KB |
| get-involved | hero | avif | 480w 27 KB, 768w 53 KB, 1200w 97 KB, 1411w 121 KB, 1672w 156 KB |
| get-involved | hero | webp | 480w 32 KB, 768w 61 KB, 1200w 113 KB, 1411w 135 KB, 1672w 165 KB |
| hero-16x10 | hero | avif | 480w 18 KB, 768w 36 KB, 1121w 62 KB |
| hero-16x10 | hero | webp | 480w 20 KB, 768w 39 KB, 1121w 68 KB |
| hero-4x5 | hero | avif | 480w 26 KB, 768w 50 KB, 1121w 86 KB |
| hero-4x5 | hero | webp | 480w 28 KB, 768w 57 KB, 1121w 93 KB |
| integrative-health | hero | avif | 480w 33 KB, 768w 64 KB, 1200w 112 KB, 1411w 144 KB, 1672w 161 KB |
| integrative-health | hero | webp | 480w 41 KB, 768w 78 KB, 1200w 135 KB, 1411w 166 KB, 1672w 187 KB |
| integrative-health-4x5 | plate | avif | 480w 56 KB, 768w 114 KB, 1121w 189 KB |
| integrative-health-4x5 | plate | webp | 480w 67 KB, 768w 136 KB, 1121w 226 KB |
| pillar13-ai | hero | avif | 480w 20 KB, 768w 37 KB, 1200w 66 KB, 1411w 82 KB, 1672w 104 KB |
| pillar13-ai | hero | webp | 480w 24 KB, 768w 44 KB, 1200w 76 KB, 1411w 94 KB, 1672w 116 KB |
| pillar02-bioinfo | hero | avif | 480w 25 KB, 768w 51 KB, 1200w 99 KB, 1411w 128 KB, 1672w 149 KB |
| pillar02-bioinfo | hero | webp | 480w 29 KB, 768w 57 KB, 1200w 108 KB, 1411w 138 KB, 1672w 157 KB |
| pillar05-floral | hero, 4:3 crop | avif | 480w 45 KB, 768w 88 KB, 1200w 158 KB, 1254w 170 KB |
| pillar05-floral | hero, 4:3 crop | webp | 480w 55 KB, 768w 109 KB, 1200w 194 KB, 1254w 207 KB |
| pillar05-floral | hero, 16:9 | avif | 480w 38 KB, 768w 75 KB, 1200w 140 KB, 1672w 223 KB |
| pillar05-floral | hero, 16:9 | webp | 480w 46 KB, 768w 92 KB, 1200w 173 KB, 1672w 266 KB |
| pillar10-remediation | hero, 4:3 crop | avif | 480w 52 KB, 768w 108 KB, 1200w 197 KB, 1254w 213 KB |
| pillar10-remediation | hero, 4:3 crop | webp | 480w 67 KB, 768w 138 KB, 1200w 257 KB, 1254w 277 KB |
| pillar10-remediation | hero, 16:9 | avif | 480w 42 KB, 768w 90 KB, 1200w 175 KB, 1672w 285 KB |
| pillar10-remediation | hero, 16:9 | webp | 480w 52 KB, 768w 115 KB, 1200w 226 KB, 1672w 359 KB |
| regeneration | hero | avif | 480w 59 KB, 768w 132 KB, 1200w 248 KB, 1254w 269 KB, 1411w 293 KB, 1672w 338 KB |
| regeneration | plate | avif | 480w 49 KB, 768w 111 KB, 1200w 220 KB, 1505w 308 KB, 1672w 269 KB |
| regeneration | hero | webp | 480w 69 KB, 768w 157 KB, 1200w 306 KB, 1254w 330 KB, 1411w 355 KB, 1672w 402 KB |
| regeneration | plate | webp | 480w 57 KB, 768w 130 KB, 1200w 262 KB, 1505w 370 KB, 1672w 326 KB |
| regeneration-wide | plate, 3:1 desktop | avif | 480w 20 KB, 768w 49 KB, 1200w 109 KB, 1672w 182 KB, 2172w 271 KB |
| regeneration-wide | plate, 3:1 desktop | webp | 480w 23 KB, 768w 56 KB, 1200w 125 KB, 1672w 209 KB, 2172w 308 KB |
| regeneration-wide | plate, 16:10 mobile | avif | 480w 43 KB, 768w 95 KB, 1158w 172 KB |
| regeneration-wide | plate, 16:10 mobile | webp | 480w 48 KB, 768w 109 KB, 1158w 202 KB |
| section1-study | plate | avif | 480w 19 KB, 768w 37 KB, 1200w 69 KB, 1672w 111 KB |
| section1-study | plate | webp | 480w 22 KB, 768w 43 KB, 1200w 79 KB, 1672w 118 KB |

| hero-wide | Home hero 16:9 desktop | avif | 480w 28 KB, 768w 57 KB, 1200w 103 KB, 1672w 157 KB, 2400w 231 KB, 2880w 283 KB, 3344w 343 KB |
| hero-wide | Home hero 16:9 desktop | webp | 480w 34 KB, 768w 70 KB, 1200w 129 KB, 1672w 194 KB, 2400w 285 KB, 2880w 351 KB, 3344w 410 KB |
| hero-wide | Research hero 3:2 desktop | avif | 480w 31 KB, 768w 64 KB, 1200w 114 KB, 1672w 169 KB, 2400w 252 KB, 2823w 306 KB |
| hero-wide | Research hero 3:2 desktop | webp | 480w 39 KB, 768w 80 KB, 1200w 144 KB, 1672w 213 KB, 2400w 309 KB, 2823w 368 KB |
| hero-wide | Research hero 16:9 mobile | avif | 480w 28 KB, 768w 57 KB, 1200w 103 KB, 1672w 157 KB, 3344w 343 KB |
| hero-wide | Research hero 16:9 mobile | webp | 480w 34 KB, 768w 70 KB, 1200w 129 KB, 1672w 194 KB, 3344w 410 KB |
| water-research-wide | Home III 21:9 desktop | avif | 480w 21 KB, 768w 43 KB, 1200w 79 KB, 1672w 116 KB, 2400w 173 KB, 2896w 214 KB |
| water-research-wide | Home III 21:9 desktop | webp | 480w 25 KB, 768w 51 KB, 1200w 95 KB, 1672w 138 KB, 2400w 212 KB, 2896w 254 KB |
| water-research-wide | Home III 16:10 mobile | avif | 480w 27 KB, 768w 53 KB, 1200w 95 KB, 1672w 141 KB, 2896w 259 KB |
| water-research-wide | Home III 16:10 mobile | webp | 480w 32 KB, 768w 64 KB, 1200w 116 KB, 1672w 171 KB, 2896w 316 KB |
| water-research-wide | Pillar 03 hero 3:2 desktop | avif | 480w 28 KB, 768w 55 KB, 1200w 98 KB, 1672w 145 KB, 2400w 216 KB, 2896w 267 KB |
| water-research-wide | Pillar 03 hero 3:2 desktop | webp | 480w 34 KB, 768w 66 KB, 1200w 119 KB, 1672w 175 KB, 2400w 263 KB, 2896w 324 KB |
| water-research-wide | Pillar 03 hero 16:9 mobile | avif | 480w 25 KB, 768w 50 KB, 1200w 91 KB, 1672w 134 KB, 2896w 257 KB |
| water-research-wide | Pillar 03 hero 16:9 mobile | webp | 480w 30 KB, 768w 60 KB, 1200w 111 KB, 1672w 162 KB, 2896w 307 KB |

## Known limits (master resolution)

- `hero-wide.jpg` (3344px wide) and `water-research-wide.jpg` (2896px wide) are 2x EDSR super-resolution masters; a 1440px 2x screen is served 2880w for the full-bleed Home hero and 2896w for the 1240px Home III slot.
- `hero-16x10.jpg` (1122px wide): Home hero below 1024px, full width. Sharp at 2x up to 561px and 3x up to 374px.
- `integrative-health-4x5.jpg` (1122px wide): Home IV slot is 560 CSS px wide (4:5). Sharp at 2x (1120px); 3x would want 1680px.
- `regeneration-wide.jpg` (2172px wide, 3:1): Home V slot is up to 1240 CSS px wide. Served up to 2172w with no upscaling, about 1.75x; a full 2x desktop screen would want 2480px.
- Slot widths are the layout's `sizes` values, not browser measurements.

## Changes round 2 (6 Dec 2026): EDSR 2x masters

Four local EDSR super-resolution masters replace their originals (composition unchanged, QC-passed at 100% crops):

| Master | Size | Replaces | Serves |
|---|---|---|---|
| ananta-studio-wide.jpg | 3344×1882 | ananta-studio.jpg | Home ANANTA band, ANANTA learning-levels plate |
| regeneration-2x.jpg | 3344×1882 | regeneration.jpg | Pillars 08, 09, 11; Natural Khad card (Products & Services) |
| collaboration-wide.jpg | 3344×1882 | collaboration.jpg | About feature plate, Pillar 12 |
| integrative-health-4x5-wide.jpg | 2244×2804 | integrative-health-4x5.jpg | Home Section IV |

Home V keeps regeneration-wide.jpg. Ladders run 480 / 768 / 1200 / 1672 / 2400 / 2880 plus the master crop width, AVIF q68 / WebP q84, never upscaled.
No new imagery was generated for Publications or Products & Services: they reuse about-archive, water-research-wide (clay vessel crop) and regeneration-2x.

## Round 2 presentation plates (6 Dec 2026)

Five plates generated from description for the new sections. They are premium presentation imagery, **not photographs of the Foundation's own products or premises**; Sarika's own product photos are pending and will replace them at launch. They are never captioned as the actual products, and alt text describes only what is pictured.

| Master | Size | Serves | Crop |
|---|---|---|---|
| clay-bottle-hero.jpg | 1122×1402 | Clay Water Bottle card (Products & Services) | 8:9, to 1122w |
| natural-khad.jpg | 1672×941 | Natural Khad card | 8:9, to 836w |
| biowell-space.jpg | 1672×941 | Energy Scan card | 3:2, to 1411w |
| jaisa-pani-vaisi-vani.jpg | 1672×941 | Pillar 03 flagship section | 16:9, to 1672w |
| jaisa-ann-vaisa-man.jpg | 1672×941 | Home food section | 16:10, to 1505w |

All five passed the eight-gate check on first render (photorealism, anatomy, lighting, palette, no text or artefacts, composition, cultural authenticity, editorial feel). AVIF q68 / WebP q84, never upscaled, lazy-loaded. clay-bottle-lifestyle.jpg was supplied but is not placed.
