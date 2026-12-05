# Imagery QC — Redesign v2 Stage 2

All imagery is the supplied generated v2 set (`src/assets/v2`, 12 masters). No other image source is used. Provenance: [image-credits.md](image-credits.md).

## Placements

| Placement | Master | Frame | Crop focus |
|---|---|---|---|
| Home hero, 1024px and wider | hero-4x5.jpg | 4:5 | centre |
| Home hero, below 1024px | hero-16x10.jpg | 16:10 | centre |
| Home I — inset | consciousness.jpg | 16:9 | centre |
| Home III — panoramic | water-research.jpg | 21:9 desktop, 16:10 mobile | centre |
| Home IV — portrait | integrative-health-4x5.jpg | 4:5 | centre |
| Home V — panoramic | regeneration.jpg | 16:7 desktop, 16:10 mobile | centre |
| Home VI and /ananta backdrop (about 18% opacity, decorative) | ananta-studio.jpg | 16:9 | centre |
| Home VII, About feature, Get Involved | collaboration.jpg | 16:9 / 21:9 | centre |
| Research overview hero | hero.jpg | 3:2 desktop, 16:9 mobile | centre |
| About hero | about.jpg | 3:2 desktop, 16:9 mobile | centre |
| Pillar 01 | consciousness.jpg | 3:2 | left |
| Pillar 02 | consciousness.jpg | 3:2 | right |
| Pillar 03 | water-research.jpg | 3:2 | centre |
| Pillar 04 | integrative-health.jpg | 3:2 | left |
| Pillar 06 | integrative-health.jpg | 3:2 | right |
| Pillar 07 | food-lab.jpg | 3:2 | centre |
| Pillar 05 | regeneration.jpg | 4:3 | left |
| Pillar 08 | regeneration.jpg | 16:9 | right |
| Pillar 09 | regeneration.jpg | 16:9 | centre |
| Pillar 10 | regeneration.jpg | 4:3 | top |
| Pillar 11 | regeneration.jpg | 3:2 | bottom |
| Pillar 12 | collaboration.jpg | 3:2 | centre |
| Pillar 13 | about.jpg | 3:2 | centre |

Pillar pages use a 16:9 frame below 1024px. **Pillar 13** uses the `about.jpg` crop rather than a second `collaboration.jpg` crop, so Pillars 12 and 13 do not show the same people.

## Export

- Astro image pipeline (`src/components/Plate.astro`), AVIF then WebP sources, WebP fallback `<img>` with explicit width and height.
- Width ladder 480 / 768 / 1200 / 1600, never upscaled: a master narrower than a rung ships its own largest crop instead (for example 1121w for the 1122px-wide 4:5 masters, 1448w for water-research).
- The hero image on each page is `loading="eager"` with `fetchpriority="high"`; every other image is lazy.
- **Budgets:** hero images at most 110 KB, plates at most 85 KB. AVIF q62 and WebP q78 are the quality ceilings. A variant over budget steps down in quality (floor AVIF q45, WebP q60); if it still does not fit, that width is left out of the srcset (`src/lib/plate-budget.ts`, results cached in `src/data/plate-budget.json`).
- Result: every one of the 250 srcset entries in the build is within budget.

## Exported sizes (largest file per master, role, format and width)

| Master | Role | Format | Widths and sizes |
|---|---|---|---|
| about | hero | avif | 480w 33 KB, 768w 71 KB, 1200w 93 KB |
| about | hero | webp | 480w 41 KB, 768w 89 KB |
| ananta-studio | hero | avif | 480w 23 KB, 768w 45 KB, 1200w 85 KB, 1600w 103 KB |
| ananta-studio | plate | avif | 480w 23 KB, 768w 45 KB, 1200w 70 KB, 1600w 83 KB |
| ananta-studio | hero | webp | 480w 29 KB, 768w 57 KB, 1200w 104 KB |
| ananta-studio | plate | webp | 480w 29 KB, 768w 57 KB, 1200w 77 KB |
| collaboration | hero | avif | 480w 26 KB, 768w 48 KB, 1200w 84 KB, 1411w 104 KB, 1600w 100 KB |
| collaboration | plate | avif | 480w 25 KB, 768w 47 KB, 1200w 70 KB, 1600w 82 KB |
| collaboration | hero | webp | 480w 33 KB, 768w 60 KB, 1200w 100 KB, 1411w 107 KB |
| collaboration | plate | webp | 480w 31 KB, 768w 60 KB, 1200w 79 KB |
| consciousness | hero | avif | 480w 19 KB, 768w 36 KB, 1200w 65 KB, 1411w 85 KB, 1600w 88 KB |
| consciousness | plate | avif | 480w 18 KB, 768w 33 KB, 1200w 61 KB, 1600w 73 KB |
| consciousness | hero | webp | 480w 22 KB, 768w 42 KB, 1200w 72 KB, 1411w 89 KB, 1600w 98 KB |
| consciousness | plate | webp | 480w 21 KB, 768w 39 KB, 1200w 69 KB, 1600w 78 KB |
| food-lab | hero | avif | 480w 31 KB, 768w 62 KB, 1200w 95 KB, 1411w 96 KB, 1600w 106 KB |
| food-lab | hero | webp | 480w 41 KB, 768w 81 KB |
| hero | hero | avif | 480w 25 KB, 768w 50 KB, 1200w 92 KB, 1411w 95 KB, 1600w 99 KB |
| hero | hero | webp | 480w 32 KB, 768w 63 KB, 1200w 99 KB, 1411w 106 KB |
| hero-16x10 | hero | avif | 480w 14 KB, 768w 28 KB, 1121w 49 KB |
| hero-16x10 | hero | webp | 480w 15 KB, 768w 30 KB, 1121w 52 KB |
| hero-4x5 | hero | avif | 480w 21 KB, 768w 40 KB, 1121w 68 KB |
| hero-4x5 | hero | webp | 480w 22 KB, 768w 43 KB, 1121w 72 KB |
| integrative-health | hero | avif | 480w 26 KB, 768w 50 KB, 1200w 89 KB, 1411w 101 KB, 1600w 97 KB |
| integrative-health | hero | webp | 480w 33 KB, 768w 62 KB, 1200w 97 KB, 1411w 102 KB, 1600w 104 KB |
| integrative-health-4x5 | plate | avif | 480w 44 KB, 768w 73 KB |
| integrative-health-4x5 | plate | webp | 480w 54 KB, 768w 80 KB |
| regeneration | hero | avif | 480w 45 KB, 768w 103 KB |
| regeneration | plate | avif | 480w 37 KB, 768w 71 KB |
| regeneration | hero | webp | 480w 58 KB, 768w 105 KB |
| regeneration | plate | webp | 480w 47 KB, 768w 82 KB |
| water-research | hero | avif | 480w 22 KB, 768w 43 KB, 1200w 78 KB, 1448w 101 KB |
| water-research | plate | avif | 480w 21 KB, 768w 41 KB, 1200w 62 KB, 1448w 81 KB |
| water-research | hero | webp | 480w 27 KB, 768w 52 KB, 1200w 94 KB, 1448w 104 KB |
| water-research | plate | webp | 480w 26 KB, 768w 51 KB, 1200w 75 KB, 1448w 83 KB |

## Known limits

- `regeneration.jpg` is very detailed (foliage). No variant wider than 768w fits the budget at the quality floor, so on wide desktop screens the Home V panoramic and the five regeneration pillar plates are upscaled from 768w. Raising the plate budget for this master, or supplying a calmer master, would restore the 1200w and 1600w rungs.
- `integrative-health-4x5.jpg` tops out at 768w for the same reason; it is displayed at about 560px wide, so this is only visible on high-density desktop screens.
- The 4:5 hero masters are 1122px wide, so there is no 1200w or 1600w rung for the Home hero.
