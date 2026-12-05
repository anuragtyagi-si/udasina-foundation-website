# Final Gemini imagery QC

Authority: `docs/design-direction.md`, §6(b). Reviewed unique source assets at full
resolution; responsive/cropped instances and generated AVIF/WebP share the source
review. No AI-generated photography is present. Photo provenance/licences:
`docs/image-credits.md`. These are illustrations of inquiry, **not** Foundation
facilities, personnel, projects or results. Client-owned photography/approval
remains a launch input.

## Eight-gate matrix

**P** = passes the applicable gate. **—** = not applicable, not a photographic
claim: no person, no instrument/text, no natural subject, or intentionally
non-photographic approved identity/vector artwork. A dash is not a waived failure.

| Unique asset | 1 Optical | 2 Anatomy | 3 Science/text | 4 Light | 5 Colour | 6 Nature | 7 Authenticity | 8 Cropping |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `src/assets/laboratory.jpg` — Louis Reed | P | — | P | P | P | — | P | P |
| `src/assets/forest.jpg` — Łukasz Szmigiel | P | — | — | P | P | P | P | P |

| `public/logo.jpg` — original client artwork | — | — | P | — | P | — | P | P |
| `public/og-image.png` — 1200×630 brand composite | — | — | P | — | P | — | P | P |
| `public/favicon-32.png` — framed seal | — | — | P | — | P | — | P | P |
| `public/favicon.ico` — 16/32/48px framed seal | — | — | P | — | P | — | P | P |
| `public/apple-touch-icon.png` — complete artwork | — | — | P | — | P | — | P | P |
| ANANTA orbital reticle — decorative SVG | — | — | — | — | P | — | P | P |
| Repeated Lucide UI icons — licensed SVG family | — | — | P | — | P | — | P | P |

### Per-photo observations

**Laboratory.** Natural sensor texture and optical depth-of-field falloff; real
pipette, clear wells and plausible reflected highlights; no person/hand to
misrepresent. The pipette tip remains the focal point in the 4:5, 4:3 and card
crops. Cropped peripheral wells are a repeated background, not clipped key
specimens. The purple is the actual photographed pipette, not an atmospheric
magenta tint or synthetic colour grade. Neutral steel/glass and navy shadows
dominate; no duotone or CSS saturation filter is applied. The image does not
establish any experimental finding or imply an operational Foundation laboratory.

**Forest.** Genuine fine foliage/bark texture and coherent side-lit tree shadows;
no people, signage or equipment. Recognisable woodland structure, natural greens
and earth tones, with no apparent melted/cloned canopy or neon treatment. The
central trail and trunks remain readable in portrait/landscape crops. Narrow
research cards use their own 50% 90% focal point so the trail is not lost below
the frame (editorial images remain 50% 50%). No claim
of a Foundation-owned/restored forest is made.

**Water.** Real rock texture and optically plausible long-exposure stream flow,
coherent daylight through the canopy, mineral-blue water/natural green foliage.
No people, scientific instruments or text. The central channel remains intact
in 4:5, 4:3 and wider crops; no water-quality, location or restoration claim is
inferred from the photograph.

### Identity/vector observations

The source logo has no filter, blend mode, background removal, redraw or animation.
SHA-256: `9ff04c3799190647d1fc651d95e1fdb42b2c32d761bc5977991016784d18d858`.
Its literal artwork colours are intentionally exempt from UI token recolouring.
The complete seal and tagline are visible on the footer Archival Seal Plate,
Apple icon and social composition. Favicons use the expressly permitted tight
outer-ring framing rather than pretending the small tagline remains readable.
The social composite uses exact final brand grounds and licensed Newsreader/IBM
Plex Sans typography; the original logo is only proportionally sized/positioned.
Orbital geometry is explicitly decorative, never a research chart or fake data.
Lucide control icons have accompanying labels/accessibility names, not fabricated
institutional marks or bare-arrow actions.

## Delivery checks

- Astro `Picture` emits local AVIF/WebP sources and dimensioned fallbacks. Hero is
  eager/high-priority; below-fold imagery is lazy/async. No runtime hotlinks.
- Photo focal points are explicit in `src/data/photos.ts`, consumed through data
  attributes/static CSS (not inline styles, preserving strict CSP).
- Source-size caps prevent upscaling: laboratory 1800×1200, forest 1400×932,
  water 1200×800. Editorial srcsets: 480/768/1024 plus the available capped
  maximum; the hero is capped at 1280. Cards use 400/700 variants.
- Maximum generated editorial bytes, rounded to KiB: laboratory 121.3 AVIF /
  69.2 WebP (1440px), forest 88.2 / 149.6 (1400px), water 70.6 / 80.8 (1200px).
  These fit their hero/biosphere/health placement budgets. Quality is tuned per
  source (68/40/50 respectively), rather than applying one encoder number to
  structurally different image content. The OG PNG is 124,338 bytes, 1200×630.
- All original photos and client artwork remain unchanged. Optimisation and
  framing are derivatives only; captions are on solid adjacent surfaces.

Responsive verification covers the production output at 360, 768 and 1440px.
[Final browser verification](https://app.devin.ai/sessions/f0b6accbd71f483b97acfe27372f05ce?testRecording=1292f4c0-bbe9-4276-a53f-f5375daa6a85) confirms the final forest-card crop and required self-hosted fonts. The final
rendered-layout regression also covers captions, overflow, keyboard, reduced
motion and dark-surface contrast; see `verification.md`.

## Design-review revision

- `src/assets/water.jpg` (kazuend) was removed from the site and repository: the review found it read as wellness stock beside the health feature. It is no longer a shipped asset.
- Pillar cards are now typographic (discipline icon, number, title, question); no photograph is repeated per card.
- The laboratory photograph appears on the Home hero and once as the Cluster A header; the forest photograph appears on Home section V and once as the Cluster C header. Clusters B and D carry no photograph because no licensed image directly depicts those topics.
- The About page photograph placement was removed (the 768px source was upscaled on desktop).
- Every remaining placement carries an adjacent credit and an illustrative-use disclosure.
