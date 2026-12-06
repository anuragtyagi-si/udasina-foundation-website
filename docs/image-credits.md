# Image provenance

All photography on the site is the **generated v2 image set** supplied for Redesign v2 Stage 2 (5 December 2026). It replaces every earlier stock photograph; no Unsplash or other third-party imagery remains in the repository or the build.

- **Origin:** generated with the ChatGPT image tool for this project and quality-checked before hand-off (photorealism, anatomy, lighting, composition, artefacts, colour consistency, relevance, premium feel). The supplied QC notes record a pass for all 12 files with no regenerations.
- **Credits:** none are required and none are shown on any page.
- **Nature of the images:** they are illustrative. They do not depict Udasina Foundation premises, staff, equipment, experiments or results, and alt text describes only what is visible.
- **Masters:** `src/assets/v2/`, used exactly as supplied (JPEG). Web variants are produced at build time by Astro; see [imagery QC](imagery-qc.md).

| Master | Pixels | Notes from the supplied QC |
|---|---|---|
| hero-wide.jpg | 3344×1882 (2x super-resolution of the 1672×941 original) | Laboratory corridor with living green wall |
| hero-4x5.jpg | 1122×1402 | Hands at a brass microscope over a lit dish |
| hero-16x10.jpg | 1122×701 | Crop of hero-4x5.jpg |
| water-research-wide.jpg | 2896×2172 (2x super-resolution of the 1448×1086 original) | Clay vessel beside laboratory glassware |
| integrative-health.jpg | 1672×941 | Researcher at microscope with herbs and mortar |
| integrative-health-4x5.jpg | 1122×1402 | Brass mortar, roots and extraction glassware |
| food-lab.jpg | 1672×941 | Produce and grains beside an analytical balance |
| pillar05-floral.jpg | 1672×941 | Researcher with a hand lens among flowering plants in a glasshouse |
| pillar10-remediation.jpg | 1672×941 | Field researcher sampling water at a green riverbank |
| regeneration.jpg | 1672×941 | Young forest path in morning light |
| regeneration-wide.jpg | 2172×724 | Misty forest edge at dawn with a field worker by a stream |
| pillar02-bioinfo.jpg | 1672×941 | Researcher studying anatomical charts beside a torso model |
| ananta-studio.jpg | 1672×941 | Two armchairs, bookshelves and a camera |
| collaboration.jpg | 1672×941 | Researchers around a table |
| about-archive.jpg | 1672×941 | Hands turning an atlas page in a library |
| section1-study.jpg | 1672×941 | Woman reading at a desk by a window |
| pillar13-ai.jpg | 1672×941 | Researcher studying printed charts at a desk |
| get-involved.jpg | 1672×941 | Two colleagues talking in a stone colonnade |

## Other artwork

- `public/logo.jpg` is the client's seal, used byte-for-byte as supplied (SHA-256 `9ff04c3799190647d1fc651d95e1fdb42b2c32d761bc5977991016784d18d858`). Icons and the social preview derived from it are documented in the repository history.
- Interface icons are from Lucide (ISC licence), bundled at build time.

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
