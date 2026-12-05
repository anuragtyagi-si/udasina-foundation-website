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
