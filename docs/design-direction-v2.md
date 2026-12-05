# Udasina Foundation — Design Direction v2 (Gemini, Principal Web Designer Gem)

- **Purpose:** Redesign v2 design direction after Anurag rejected v1's sterile feel (brief: `redesign-v2-brief-2026-12-05.md`). Supersedes `design-direction-gemini.md` (v1) on theme, layout, imagery and motion; v1's logo governance, 19-page structure, SEO/security posture and honesty standard carry over. Companion inputs: ChatGPT images-v2 (9 generated images, QC-passed, in `images-v2/`), Grok trends pack, ChatGPT content pack.
- **Produced by:** Gemini (Deeper analysis — 4 Neon, thinking High), signed in as si.anuragtyagi@gmail.com (Pro), 5 Dec 2026, run inside the newly registered **Principal Web Designer** Gem; benchmark addendum by the **Design Researcher & Trend Analyst** Gem. Conversations: Principal Web Designer https://gemini.google.com/app/00f8555571e96dac · Design Researcher https://gemini.google.com/app/569afa62d82ce009. Logo attached to Part 1; logo used exactly as provided throughout.
- **Skills registration (same session):** all 8 skills from `~/workspace/ai-skills/` registered natively in Gemini via Customise → Skills (the Gems successor; gemini.google.com/gems now 404s): Design Researcher & Trend Analyst, Senior Backend Engineer, Senior Frontend Designer-Developer, Principal Web Designer, Security Researcher & Tester, DevOps Engineer, Graphics Designer, Digital Marketing Strategist — manager shows Installed (8), exact instruction texts, descriptions from each skill's Mission line.

## Verification (buildbold, 5 Dec 2026)

- **Contrast ratios recomputed:** 28 of 32 exact; 4 corrected (all still pass their claimed WCAG grade): science-300 #7FA9E0 on navy-950 is **7.15:1** (not 7.84, still AAA); gold-750 on gold-100 is **5.36:1** (not 5.15, AA); ink-primary on nature-50 is **15.92:1** (not 15.80, AAA); ink-secondary on nature-50 is **8.25:1** (not 8.19, AAA). Raw gold #E69D0F on ivory = 2.13:1 confirmed (never small text on light — the v2 rule holds).
- **Icons verified real (Lucide):** Compass, Orbit, BookOpenText, Microscope, LayoutGrid, FlaskConical, HeartPulse, Sprout, BellRing, Layers, Handshake, Users, Mail, Waves, Droplets, Flower2, ScrollText, Wheat, Recycle, Globe, Wind, BookOpen, BrainCircuit.
- **Grid maths verified:** 13 pillars = 15 cells over 5 flush desktop rows (01 and 13 span 2), 14 cells / 7 rows on tablet — zero orphans; filter counts Science 4 / Wisdom 4 / Nature 5 match the pillar matrix.
- **Benchmarks:** all 4 URLs are official domains (nd.edu, templeton.org, nobelprize.org, metmuseum.org), opened live in-session. Notre Dame palette claims verified against ND's official branding page (ND Blue #0C2340, Metallic Gold #AE9142, Bright Gold #D39F10, Dark Gold #8C7535, Green #0A843D). Templeton/Nobel font and audit details are Gemini-reported from brand guidelines — treat the "November 2026 DOM audit" and asset-size figures as indicative, not independently measured.
- **Fonts:** Newsreader and Plus Jakarta Sans both ship as Fontsource variable packages (`@fontsource-variable/newsreader`, `@fontsource-variable/plus-jakarta-sans`) — self-hosting plan is sound. v2 switches the sans from v1's IBM Plex Sans to Plus Jakarta Sans (warmer terminals; Grok's pack also leaned this way) — v2 supersedes.
- **Colour-role system supersedes v1's 4-cluster taxonomy for card design:** Science (blue) / Wisdom (gold) / Nature (green) with a filter bar, matching Sarika's docx identity (Deep blue = Science, Gold = Wisdom, Green = Nature). V1's clusters may still inform pillar-page groupings if Devin finds them useful, but cards follow v2.

## Reconciliation with the landed images-v2 set (read before implementing)

ChatGPT's 9 images are all 16:9 (1672×941) except water-research (4:3). Gemini's briefs ask for specific plates; mapping and gaps:

| Gemini brief | Landed image | Fit |
|---|---|---|
| (a) Hero 4:5 portrait + 16:10 mobile variant | hero.jpg 16:9 | **Gap:** cropping 16:9 → 4:5 loses ~55% width. Regenerate hero in 4:5 per brief (keep current hero as Section I / About plate candidate), or Devin adapts the hero to a 16:9 plate — Anurag's call at Stage 2. |
| (b) Water lab 21:9 (16:9 safe crop) | water-research.jpg 4:3 | 16:9 crop acceptable; true 21:9 panoramic needs regeneration. |
| (c) Consciousness 16:9 | consciousness.jpg 16:9 | Exact fit. |
| (d) Integrative health 4:5 portrait | integrative-health.jpg 16:9 | **Gap:** Section IV wants a tall portrait plate. Regenerate 4:5 or adapt Section IV to a landscape plate. |
| (e) Food lab 3:2 | food-lab.jpg 16:9 | Close enough — 16:9 crop with object-position care. |
| (f) Regeneration 16:7 | regeneration.jpg 16:9 | Crop fine. |
| (g) ANANTA studio 16:9 | ananta-studio.jpg 16:9 | Exact fit (also serves as the 18%-opacity Section VI backdrop). |
| (h) Collaboration 16:9 | collaboration.jpg 16:9 | Exact fit. |
| — | about.jpg 16:9 | Extra asset: Section I inset plate or About page. |

All 9 already passed the 8-gate QC (see `images-v2/QC-notes.md`); any regenerated hero/health plates must pass the same gates in §3.4 before replacing.

---

## Part 1 — Theme v2 & Layout System (Principal Web Designer Gem)

Udasina Foundation — Website Redesign v2
Part 1 of 2: Theme v2 & Layout System

Design Benchmark: Institutional credibility and typographic rigour of the Broad Institute, HHMI, and the Allen Institute, elevated with archival paper warmth, deep celestial navy, and luminous gold drawn directly from the Udasina Foundation seal.

Technical Target: Astro + Tailwind CSS static architecture (19 pages), mobile-first, Lighthouse Performance / Accessibility / Best Practices / SEO ≥ 95, CLS 0.00.

Integrity Standard: Institutional honesty is communicated through measured, scholarly prose (defining research scope, open inquiry, and stage of work within About and programme pages) — never through disclaimer strips, warning banners, or stock-photo attribution footers.

1. THEME V2
#### 1.1 Logo Stewardship & Identity Extraction

The attached official mark (udasina-foundation-logo.jpg) is treated as an immutable institutional crest. It is never regenerated, redrawn, recoloured, cropped, or stripped of its lower italic tagline ("For a Healthier Planet").

Observed Chromatic & Structural Anchors from the Seal:

Deep Navy (#021841): Outer institutional lettering (UDASINA FOUNDATION™, ANCIENT WISDOM, MODERN SCIENCE), inner ring, and "For a Healthier Planet" italic serif.

Metallic Warm Gold (#E69D0F core, #F5C242 specular, #B87606 shadow): Double outer concentric rings, Om (ॐ), Lotus petal base, central luminous sphere (bindu), and vertical orbital loop.

Luminous Teal-Green (#0293A1 core, #00B2A9 highlight): Intertwined diagonal orbital rings and the vertical infinity (∞) emblem.

Pure White Field (#FFFFFF): Integral raster background of the supplied JPEG.

Container & Surface Rules (Zero-Alteration Integration):

On Light Surfaces (Header): The top navigation bar uses a pure warm-white bed (#FFFFFF) transitioning cleanly via a 1px warm hairline border (#E3DAC9) into the #FAF7F0 ivory page canvas. The untouched logo sits flush on #FFFFFF with zero rectangular seam and zero colour shift.

On Dark Navy Surfaces (Footer & Institutional Colophon): Never apply mix-blend-mode on dark surfaces and never cut out the JPEG manually. Mount the untouched logo inside a dedicated Institutional Seal Medallion: a crisp #FFFFFF rounded container (border-radius: 12px, padding: 14px, border: 1px solid rgba(240, 184, 64, 0.40), box-shadow: 0 8px 24px rgba(2, 24, 65, 0.35)). This honours the seal like a framed monograph crest.

Minimum Display Sizes: Desktop header 64px × 64px (scales to 52px × 52px on sticky scroll); Mobile header 48px × 48px; Footer / About colophon 132px × 132px (ensuring "For a Healthier Planet" remains crisp and readable). Always render with object-contain and explicit width/height attributes.

#### 1.2 Colour Architecture & Semantic Roles

The three chromatic pillars derive strictly from the client identity:

Deep Blue = Science (Structure, Rigour, Depth): Carries architectural weight — primary dark canvases (Hero, ANANTA, Footer), institutional ink, structural borders on dark views, and the Science domain accent for bioinformation, molecular, and computational pillars.

Gold = Wisdom (Light, Illumination, Precision): Used strictly as light, never as heavy ornament. Gold enters as 1px architectural hairlines, luminous serif numerals (01–13, 104), fine hover underline sweeps, active focus rings, and a restrained primary CTA fill on dark navy. Never flood large backgrounds with gold, never apply gold gradients to body text, and never use raw #E69D0F for small text on light paper (it fails WCAG AA at 2.13:1; use calibrated Burnished Gold #8C5800 at 5.59:1 instead).

Green / Teal-Green = Nature (Living Systems, Ecology, Regeneration): Anchored in the logo's #0293A1 teal-green orbital and calibrated to botanical depth (#0B6B6E for AA text, #EEF5F3 pale mineral-sage for ecological surfaces).

Where Green Appears: Section V (Planetary Regeneration) tinted canvas (#EEF5F3), Pillar role accents for ecological/botanical pillars (Pillars 05, 08, 09, 10, 11), subtle icon vessels and category filter chips for Nature domains, and botanical data/diagram nodes.

Where Green Must NOT Appear: Never on primary navigation bars, never as global CTA button fills, never on Hero backgrounds or ANANTA surfaces, never as body text across non-ecological sections, and never as saturated "eco-startup" lime/mint gradients.

Complete Design Token & WCAG 2.1 Contrast Table

All contrast ratios below are calculated from exact sRGB relative luminance (L). Minimum compliance threshold: WCAG AA ≥ 4.5:1 for body/small text, ≥ 3.0:1 for large display text (≥ 24px / 18.67px bold) and non-text UI components.

| Token (--uf-* / Tailwind) | Hex / Value | Semantic Role | Strict Usage Rules | Verified Text Pairings & WCAG Ratios |
|---|---|---|---|---|
| --uf-navy-950 (navy-950) | #021841 | Primary Science Canvas (Logo Anchor) | Hero base, ANANTA canvas, Footer, high-authority dark bands, text on Gold CTA. | On #FAF7F0: 16.22:1 (AAA); On #E69D0F: 7.60:1 (AAA); On #FFFFFF: 17.35:1 (AAA) |
| --uf-navy-900 (navy-900) | #08214F | Elevated Dark Surface | Cards, metric ledgers, and modal surfaces resting on --uf-navy-950. | #FAF7F0 on #08214F: 14.65:1 (AAA); #C6D1E2 on #08214F: 10.16:1 (AAA) |
| --uf-navy-800 (navy-800) | #102E66 | Interactive Dark Surface | Hover states for dark cards, secondary dark buttons, subtle dark borders. | #FAF7F0 on #102E66: 12.24:1 (AAA) |
| --uf-science-700 (science-700) | #1B4B8A | Science Accent (Light UI) | Pillar accent bar, icon stroke, and eyebrow label for Science-role pillars on ivory/white. | On #FAF7F0: 8.11:1 (AAA); On #FFFFFF: 8.68:1 (AAA) |
| --uf-science-300 (science-300) | #7FA9E0 | Science Accent (Dark UI) | Science-role icons, micro-labels, and diagram strokes on #021841 / #08214F. | On #021841: 7.84:1 (AAA) |
| --uf-gold-500 (gold-500) | #E69D0F | Primary Wisdom Gold (Logo Anchor) | Primary CTA fill on dark navy, hover underline sweeps, active hairlines, light rays. Never small text on light paper. | #021841 text on #E69D0F: 7.60:1 (AAA); UI graphic on #021841: 7.60:1 (Pass) |
| --uf-gold-400 (gold-400) | #F0B840 | Luminous Gold (Dark UI) | Eyebrow labels, ANANTA numerals, motto divider dot, focus rings, and text links on dark navy. | On #021841: 9.62:1 (AAA); On #08214F: 8.68:1 (AAA) |
| --uf-gold-750 (gold-750) | #8C5800 | Burnished Gold (Light UI) | Eyebrow labels, pillar numerals (01–13), Wisdom-role icons, and inline gold links on ivory/parchment/white. | On #FAF7F0: 5.59:1 (AA); On #F2ECE0: 5.08:1 (AA); On #FFFFFF: 5.98:1 (AA) |
| --uf-gold-100 (gold-100) | #FBF2DC | Warm Gold Tint | Subtle icon badge fill for Wisdom-role pillar icons and soft hover highlights on light cards. | #8C5800 icon on #FBF2DC: 5.15:1 (AA) |
| --uf-nature-500 (nature-500) | #0293A1 | Primary Nature Teal (Logo Anchor) | Graphical strokes, Nature pillar top/left accent rules, diagram paths, large non-text glyphs. Never small text on ivory (3.45:1). | UI graphic on #FAF7F0: 3.45:1 (AA Non-Text); On #021841: 4.70:1 (AA) |
| --uf-nature-700 (nature-700) | #0B6B6E | Botanical Teal (Light UI) | Nature-role eyebrows, links, pillar icons, and labels on ivory, white, or mineral-sage surfaces. | On #FAF7F0: 5.87:1 (AA); On #EEF5F3: 5.63:1 (AA); On #FFFFFF: 6.28:1 (AA) |
| --uf-nature-300 (nature-300) | #4CC5C9 | Bio-Teal (Dark UI) | Nature-role icons and subtle highlights on dark navy surfaces. | On #021841: 8.38:1 (AAA) |
| --uf-nature-50 (nature-50) | #EEF5F3 | Mineral-Sage Surface | Dedicated tinted canvas for Section V (Planetary Regeneration) and ecological feature callouts. | #0B192E ink on #EEF5F3: 15.80:1 (AAA); #3B495E ink on #EEF5F3: 8.19:1 (AAA) |
| --uf-paper-pure (paper-pure) | #FFFFFF | Pure Architectural Surface | Top header (seamless logo bed), elevated interactive cards on ivory, footer seal medallion. | Base for ink tokens (see below) |
| --uf-paper-ivory (paper-ivory) | #FAF7F0 | Warm Ivory Canvas | Primary light page background across sections I, II, IV, and long-form research pages. | Eliminates clinical glare while preserving scientific clarity |
| --uf-paper-parchment (paper-parchment) | #F2ECE0 | Warm Parchment Band | Secondary light tonal band (Section III, editorial callout wells, subtle blockquote surfaces). | Distinct tonal rhythm without requiring heavy card drop shadows |
| --uf-ink-primary (ink-primary) | #0B192E | Primary Editorial Ink | Headings, card titles, primary prose on all light surfaces. Tuned to logo navy with softer warmth. | On #FAF7F0: 16.46:1 (AAA); On #F2ECE0: 14.97:1 (AAA); On #FFFFFF: 17.61:1 (AAA) |
| --uf-ink-secondary (ink-secondary) | #3B495E | Secondary Body Ink | Lead paragraphs, card one-line descriptors, subheads on light surfaces. | On #FAF7F0: 8.53:1 (AAA); On #F2ECE0: 7.76:1 (AAA) |
| --uf-ink-muted (ink-muted) | #5B6779 | Metadata / Caption Ink | Timestamps, secondary nav descriptors, subtle figure captions on light surfaces. | On #FAF7F0: 5.36:1 (AA); On #FFFFFF: 5.74:1 (AA) |
| --uf-ink-dark-primary (ink-dark-1) | #FAF7F0 | Primary Ink on Dark | Headlines, titles, and emphasized copy on #021841 and #08214F. | On #021841: 16.22:1 (AAA) |
| --uf-ink-dark-secondary (ink-dark-2) | #C6D1E2 | Body Ink on Dark | Sublines, body paragraphs, and footer links on #021841 and #08214F. | On #021841: 11.26:1 (AAA); On #08214F: 10.16:1 (AAA) |
| --uf-border-light (border-light) | #E3DAC9 | Warm Limestone Hairline | 1px structural dividers, card borders on ivory/white. | Non-text subtle structural framing |
| --uf-border-gold-dark (border-gold-d) | rgba(240, 184, 64, 0.24) | Gilded Dark Hairline | 1px section separators, ANANTA ledger gridlines, and card frames on deep navy. | Evokes gold leaf light line without harsh glare |

#### 1.3 Brand Copy & Motto Hierarchy

To correct v1's buried identity, the core institutional language is elevated into fixed structural slots:

Header Institutional Lockup: Official logo (64px) paired with vertical hairline divider (1px × 36px, #E3DAC9) + stacked wordmark UDASINA FOUNDATION (Plus Jakarta Sans, 14px, 700, tracking: 0.12em, #021841) directly above the prominent motto Ancient Wisdom • Modern Sciences (Newsreader, 13.5px, italic, 500, #8C5800 — visible at first glance on every page).

Hero Motto Lockup: Centered/aligned above the H1, flanked by 32px × 1px Luminous Gold (#F0B840) light rules: ANCIENT WISDOM  •  MODERN SCIENCES (Plus Jakarta Sans, 12px, 600, tracking: 0.22em, #F0B840).

Hero Headline (H1): "Awaken Within. Transform the World." (Set as two poised lines on desktop: "Awaken Within." in upright Newsreader, "Transform the World." with "Transform" or the second clause optionally highlighted in crisp italic Newsreader for contemplative gravitas).

Hero Subline: "Exploring the interconnected dimensions of life, consciousness, health and nature through ancient wisdom and modern scientific inquiry."

Hero Primary & Secondary CTAs: Compass + Explore Our Research (Primary Gold on Navy) and Orbit + Discover ANANTA (Secondary Luminous Gold Outline on Navy).

Hero Footer Tagline Strip: Full-width architectural band closing the hero viewport (background: rgba(8, 33, 79, 0.85), top & bottom 1px solid rgba(240, 184, 64, 0.24)): SCIENCE  •  CONSCIOUSNESS  •  LIFE  •  NATURE (Plus Jakarta Sans, 11.5px, 600, tracking: 0.28em, #FAF7F0 text with #F0B840 interpunct bullets).

#### 1.4 Typography System

Font Pairing (2 Self-Hosted Variable WOFF2 Families — Zero External Font Latency):

Display & Editorial Serif — Newsreader (@fontsource-variable/newsreader, optical size opsz axis 6–72, weights 300–600, upright + true italic). Chosen for its classical scholarly authority, crisp wedge serifs at display scales, and natural optical contrast that echoes the italic serif in the logo's "For a Healthier Planet".

Fallback stack with metric overrides (size-adjust): 'Newsreader', 'Georgia', 'Times New Roman', serif.

UI, Navigation & Scientific Body Sans — Plus Jakarta Sans (@fontsource-variable/plus-jakarta-sans, weights 400–700). Geometric clarity with warm humanist terminals; clean uppercase tracking for institutional eyebrows and effortless legibility at 16px–18px for long-form scientific prose.

Fallback stack: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif.

Performance Budget: Subset to Latin (~68 KB total compressed WOFF2 across both variable files), preloaded in <head>, font-display: swap.

Type Scale Specification

| Token | Element / Use | Font Family | Desktop Size (≥1024px) | Mobile Size (360–639px) | Line-Height | Weight | Letter-Spacing | Special CSS Properties |
|---|---|---|---|---|---|---|---|---|
| type-display-hero | Homepage Hero H1 | Newsreader | 64px (4rem) | 38px (2.375rem) | 1.08 | 400 | -0.025em | font-optical-sizing: auto; font-variation-settings: "opsz" 72 |
| type-display-page | Interior Page H1 / ANANTA Title | Newsreader | 52px (3.25rem) | 34px (2.125rem) | 1.12 | 400 | -0.02em | "opsz" 60 |
| type-h2 | Section Headings (I–VII) | Newsreader | 40px (2.5rem) | 28px (1.75rem) | 1.18 | 400 | -0.015em | "opsz" 48 |
| type-h3 | Subsection / Feature Heading | Newsreader | 28px (1.75rem) | 22px (1.375rem) | 1.25 | 500 | -0.01em | "opsz" 32 |
| type-card-title | Pillar & Pathway Card Titles | Newsreader | 21px (1.3125rem) | 19px (1.1875rem) | 1.30 | 500 | -0.005em | "opsz" 24 |
| type-lead | Hero Subline & Section Intros | Plus Jakarta Sans | 19px (1.1875rem) | 16.5px (1.031rem) | 1.62 | 400 | -0.005em | max-width: 62ch |
| type-body | Standard Reading Copy | Plus Jakarta Sans | 16.5px (1.031rem) | 16px (1rem) | 1.68 | 400 | 0em | max-width: 65ch |
| type-body-sm | Card Descriptors & Captions | Plus Jakarta Sans | 14.5px (0.906rem) | 14.5px (0.906rem) | 1.58 | 400 | 0.005em | — |
| type-eyebrow | Section & Domain Eyebrows | Plus Jakarta Sans | 12px (0.75rem) | 11.5px (0.719rem) | 1.30 | 600 | 0.18em | text-transform: uppercase |
| type-tagline | Hero Tagline Strip | Plus Jakarta Sans | 12px (0.75rem) | 10.5px (0.656rem) | 1.40 | 600 | 0.26em | text-transform: uppercase |
| type-button | All Interactive Buttons | Plus Jakarta Sans | 15px (0.9375rem) | 15px (0.9375rem) | 1.0 | 600 | 0.02em | white-space: nowrap |
| type-numeral-lg | ANANTA Ledger (104 / 05 / 12) | Newsreader | 56px (3.5rem) | 40px (2.5rem) | 1.0 | 300 | -0.02em | font-variant-numeric: tabular-nums lining-nums |
| type-numeral-card | Pillar Index (01–13) | Newsreader | 24px (1.5rem) | 20px (1.25rem) | 1.0 | 400 | 0.04em | font-variant-numeric: tabular-nums lining-nums |

Numeral Treatment Rules:

Every structural numeral (01 through 13, Roman section markers I–VII, and ANANTA's 104 / 05 / 12) is rendered in Newsreader with font-variant-numeric: tabular-nums lining-nums.

Single-digit indices always carry a leading zero (01–09, 05) to establish archival monograph rhythm.

Numerals are styled in Burnished Gold (#8C5800) on light surfaces and Luminous Gold (#F0B840) on deep navy surfaces — never plain black or muted gray — turning numerical indexing into visual light anchors.

#### 1.5 Button System (Semantic Icons + Labels Only)

Iron Rule: Never use bare directional arrows (→, ArrowRight, ChevronRight) as standalone button graphics. Every button pairs a meaningful Lucide icon (stroke-width: 1.75, 18px on md/lg, 16px on sm) positioned leading (gap: 10px) with a clear action verb label.

Variant Matrix

| Variant | Surface Context | Default State | Hover State (220ms cubic-bezier(0.22, 1, 0.36, 1)) | Focus-Visible State | Disabled State |
|---|---|---|---|---|---|
| Primary (Gold Light) | On Dark Navy (#021841 / #08214F) | Fill #E69D0F, Ink #021841, Border 1px solid #F0B840 | Fill #F0B840, translateY(-1px), Glow 0 8px 24px rgba(230, 157, 15, 0.28) | 2px solid #FAF7F0, outline-offset: 3px | opacity: 0.45, cursor: not-allowed |
| Primary (Deep Navy) | On Light Ivory / Paper / Sage | Fill #021841, Ink #FAF7F0, Border 1px solid #021841, Icon #F0B840 | Fill #08214F, Border 1px solid #E69D0F, translateY(-1px), Shadow 0 8px 20px rgba(2, 24, 65, 0.18) | 2px solid #8C5800, outline-offset: 3px | opacity: 0.45 |
| Secondary (Gilded Outline) | On Dark Navy | Fill rgba(240, 184, 64, 0.06), Ink #FAF7F0, Icon #F0B840, Border 1px solid rgba(240, 184, 64, 0.55) | Fill rgba(240, 184, 64, 0.14), Border #F0B840, translateY(-1px) | 2px solid #F0B840, outline-offset: 3px | opacity: 0.45 |
| Secondary (Architectural) | On Light Ivory / Paper | Fill #FFFFFF, Ink #021841, Icon #8C5800, Border 1px solid #CBBFA8 | Fill #FAF7F0, Border #8C5800, Shadow 0 4px 12px rgba(11, 25, 46, 0.07) | 2px solid #8C5800, outline-offset: 3px | opacity: 0.45 |
| Ghost / Editorial Action | On Light or Dark | Fill transparent, Ink #021841 (light) / #FAF7F0 (dark), Icon #8C5800 (light) / #F0B840 (dark), padding-inline: 4px | Animated 1.5px gold bottom rule (scaleX(0) → scaleX(1) from left in 260ms), subtle icon scale(1.06) | 2px solid #8C5800 / #F0B840, border-radius: 4px, outline-offset: 4px | opacity: 0.4 |

Size Tokens & Canonical Icon–Label Pairs

| Size Token | Height | Horizontal Padding | Font Size | Icon Size | Radius | Usage |
|---|---|---|---|---|---|---|
| btn-lg | 52px | 26px | 15.5px | 18px | 6px | Hero primary/secondary CTAs, ANANTA launch CTA |
| btn-md | 48px | 22px | 15px | 18px | 6px | Standard section CTAs, form submits, mobile minimum touch target |
| btn-sm | 40px (44px mobile) | 16px | 14px | 16px | 6px | Header utility CTA, filter actions, secondary card actions |

Canonical Lucide Icon + Label Pairings Across the Site:

Hero Primary: Compass + Explore Our Research

Hero Secondary: Orbit + Discover ANANTA

Section I (About/Vision): BookOpenText + Read Our Founding Vision

Section II (All Pillars / Pillar Detail): Microscope + Examine This Pillar / LayoutGrid + View All 13 Programmes

Section III (Research → Innovation): FlaskConical + Explore Translational Pathways

Section IV (Health & Conscious Living): HeartPulse + Explore Health & Living

Section V (Planetary Regeneration): Sprout + Explore Ecological Initiatives

Section VI (ANANTA Primary / Secondary): BellRing + Receive Launch Updates / Layers + Preview the Curriculum

Section VII (Collaborate / Get Involved): Handshake + Partner With Us / Users + Join as a Fellow or Researcher / Mail + Initiate a Dialogue

#### 1.6 Spacing Scale & Section Padding Rhythm

Built on an 8px architectural baseline (with 4px micro-steps for hairlines and inline gaps). Generous vertical breathing room is a primary credibility signal shared by Broad, HHMI, and Allen Institute.

| Token | Value | Primary Application |
|---|---|---|
| space-1 / space-2 | 4px / 8px | Micro-gaps (icon-to-label 10px, hairline offsets, tag padding) |
| space-4 / space-6 | 16px / 24px | Mobile card padding (20px–24px), paragraph spacing (16px), grid gutter (24px) |
| space-8 / space-10 | 32px / 40px | Desktop card padding (28px–32px), section header-to-content gap (40px–48px) |
| space-16 | 64px | Mobile section vertical padding (64px top/bottom) |
| space-24 | 96px | Tablet section vertical padding (88px–96px), major subsection split |
| space-28 / space-32 | 112px / 128px | Desktop section vertical padding (112px standard, 128px flagship bands like ANANTA) |

Container & Measure Geometry:

Outer Shell Max-Width: 1280px (max-w-7xl) with horizontal gutters: 20px (<640px), 32px (640–1023px), 48px (≥1024px).

Editorial Prose Measure: 680px (~65ch) for narrative sections to maintain monograph legibility.

Motion Tokens (GPU-Composited Only):

Fast micro-interaction (button hover, focus): 200ms cubic-bezier(0.22, 1, 0.36, 1)

Gold light underline sweep & card elevation: 280ms cubic-bezier(0.22, 1, 0.36, 1)

Scroll reveal (subtle 12px translateY + opacity fade, triggered once via IntersectionObserver): 520ms cubic-bezier(0.16, 1, 0.3, 1)

Strict @media (prefers-reduced-motion: reduce) rule disables all translations and pulsing animations instantly.

### 2. LAYOUT SYSTEM
#### 2.1 Header Architecture & Navigation Bar

To keep the motto unmistakably present and the untouched logo seamlessly integrated:

Surface & Dimensions: Full-width #FFFFFF bar, height: 88px desktop (68px when scrolled past 120px, adding box-shadow: 0 4px 20px rgba(2, 24, 65, 0.06)), bottom hairline 1px solid #E3DAC9 with a subtle centered gold progress accent (2px #E69D0F bar) on long reading pages.

Left Zone — Official Lockup:

Untouched udasina-foundation-logo.jpg (64px × 64px desktop, 48px × 48px mobile).

Vertical hairline (1px × 38px, #E3DAC9).

Stacked identity text:

Line 1: UDASINA FOUNDATION (14px, 700, tracking: 0.12em, #021841)

Line 2: Ancient Wisdom • Modern Sciences (13.5px, Newsreader italic 500, #8C5800) — kept visible on mobile as well (11.5px italic directly beneath UDASINA FOUNDATION).

Center Zone — Primary Navigation (5 Top-Level Links covering the 19-page IA):

Research (dropdown/mega-menu indexing the 13 Pillars + Methodology)

Initiatives (Innovation, Health & Conscious Living, Planetary Regeneration)

ANANTA (paired with a 5px #E69D0F warm gold dot indicating flagship platform)

About (Vision, Institutional Integrity, Leadership/Governance)

Collaborate (Get Involved, Inquiries)

Right Zone — Utility CTA: Compact btn-sm Primary Deep Navy button: Mail + Get Involved (hidden below 1024px where a 48px × 48px accessible menu trigger opens the mobile navigation drawer).

#### 2.2 Hero Composition (Desktop & Mobile)

The Hero establishes institutional authority in the first 2 seconds while letting gold act as directional light rather than surface clutter.

How Gold Enters the Hero:

Top Optical Horizon: A razor-thin 1px gold gradient line (transparent → rgba(240, 184, 64, 0.45) → transparent) softly separates the pure white header from the #021841 celestial navy field.

Motto Flanking Rules: Two 32px × 1px #F0B840 light hairlines frame ANCIENT WISDOM • MODERN SCIENCES.

Atmospheric Focal Radiance: Behind the right-hand AI-art-directed Hero visual, a single restrained radial luminance bloom (radial-gradient(circle, rgba(230, 157, 15, 0.16) 0%, rgba(2, 147, 161, 0.08) 42%, transparent 70%)) suggests dawn light rising through deep water and cosmos — echoing the golden nucleus inside the logo without reproducing the logo.

Action Focal Point: The primary CTA (Compass + Explore Our Research) carries the only solid #E69D0F fill in the viewport, immediately drawing the eye.

Desktop Composition (1280px–1440px, Target Height min(84vh, 780px)):

Grid: 12-column asymmetric split inside 1280px container on #021841 base.

Columns 1–7 (Editorial Authority Block, vertically centered, padding-block: 64px):

Motto Lockup (ANCIENT WISDOM • MODERN SCIENCES, flanked by gold hairlines) — margin-bottom: 20px

H1 (Newsreader, 64px / 1.08, #FAF7F0):

Line 1: Awaken Within.

Line 2: Transform the World. ("Transform" in refined italic) — margin-bottom: 24px

Subline (Plus Jakarta Sans, 19px / 1.62, #C6D1E2, max-width: 56ch): "Exploring the interconnected dimensions of life, consciousness, health and nature through ancient wisdom and modern scientific inquiry." — margin-bottom: 36px

CTA Row (flex, gap: 16px): Primary Gold btn-lg (Compass + Explore Our Research) + Secondary Gilded Outline btn-lg (Orbit + Discover ANANTA).

Columns 8–12 (Art-Directed Hero Visual Frame):

Vertical portrait/editorial plate (aspect-ratio: 4/5, max-height: 560px, border-radius: 12px, border: 1px solid rgba(240, 184, 64, 0.25)) depicting an AI-art-directed luminous macroscopic/cosmological synthesis (e.g., golden-lit water cymatics and botanical cellular resonance suspended in deep indigo space). Subtle inner vignette blends edges naturally into #021841.

Anchored Bottom Band (Full-Bleed inside Hero bottom):

Tagline Strip (height: 52px, background: rgba(8, 33, 79, 0.88), border-top & border-bottom: 1px solid rgba(240, 184, 64, 0.24)): centered SCIENCE  •  CONSCIOUSNESS  •  LIFE  •  NATURE with #F0B840 bullet points.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [SEAL] │ UDASINA FOUNDATION / Ancient Wisdom • Modern Sciences   Nav CTA │  #FFFFFF (88px)
├═════════════════════════════ 1px Gold Hairline ══════════════════════════┤
│  #021841 Deep Science Navy                                               │
│                                                                          │
│   ─── ANCIENT WISDOM • MODERN SCIENCES ───        ┌───────────────────┐  │
│                                                   │                   │  │
│   Awaken Within.                                  │  Art-Directed     │  │
│   Transform the World.                            │  Hero Plate (4:5) │  │
│                                                   │  with subtle gold │  │
│   Exploring the interconnected dimensions of      │  luminance halo   │  │
│   life, consciousness, health and nature...       │  & 1px gold frame │  │
│                                                   │                   │  │
│   [Compass Explore Our Research] [Orbit Discover] └───────────────────┘  │
├──────────────────────────────────────────────────────────────────────────┤
│              SCIENCE  •  CONSCIOUSNESS  •  LIFE  •  NATURE               │  #08214F (52px)
└──────────────────────────────────────────────────────────────────────────┘
```

Mobile Composition (375px–390px × 844px):

Single-column stack on #021841, padding: 36px 20px 32px.

Above-the-Fold Priority: Motto lockup (11px, gold rules 16px) → H1 (38px / 1.10) → Subline (16.5px / 1.58) → Full-width stacked CTAs (Explore Our Research primary 52px high, Discover ANANTA secondary 48px high, gap: 12px) all fit completely inside the initial 844px viewport without scrolling.

Visual Placement on Mobile: Positioned cleanly below the CTA stack as a crisp 16:10 horizontal art plate (border-radius: 10px, border: 1px solid rgba(240, 184, 64, 0.24)) rather than pushing the headline below the fold or obscuring text behind a busy mobile background.

Tagline Strip on Mobile: Compact 2×2 or cleanly wrapped centered strip (padding: 14px 16px, 10.5px, tracking: 0.22em) so it never overflows horizontally at 360px.

#### 2.3 Homepage 7-Section Architectural Rhythm

The homepage alternates surfaces across a deliberate Light-to-Deep tonal arc (Ivory → Parchment → Ivory → Mineral-Sage → Deep Navy → Warm Ivory), giving every section distinct atmospheric memory without visual noise.

| # | Section | Background Cadence | Layout Pattern | Imagery Placement | One Signature Architectural Detail |
|---|---|---|---|---|---|
| I | Understanding Life in Its Totality | Warm Ivory (#FAF7F0) | 12-col editorial split: Left (5 cols) sticky Roman numeral I, eyebrow, H2 & thesis pull-statement; Right (7 cols) 2 concise institutional prose paragraphs + 3-column horizontal triadic principle strip (Science · Wisdom · Nature with 1px gold top rules) + Ghost CTA (BookOpenText + Read Our Founding Vision). | Inset horizontal editorial plate (16:9, border-radius: 8px) positioned beneath the right-column prose, showing an organic light-and-geometry study bridging laboratory precision and contemplative stillness. | Triadic Colour-Role Rule Bar: Three equal hairline segments (#1B4B8A Science, #E69D0F Wisdom, #0293A1 Nature) joined seamlessly across a 1px horizontal line dividing the thesis from the founding narrative. |
| II | The 13 Research Pillars | Warm Parchment (#F2ECE0) | Centered/left-aligned institutional header (Roman II + H2 + domain filter pills: All 13 / Science / Wisdom / Nature) above the flush 15-unit responsive interactive card grid (01–13 on #FFFFFF elevated cards). | Icon-led architectural cards (no photographic clutter on 13 cards — keeps cognitive load clean and Lighthouse near 100); optional subtle SVG harmonic watermark (3% opacity) inside featured wide cards 01 and 13. | Gold Light Underline Sweep & Flush Bookended Grid: Zero orphan cards across desktop and tablet (01 and 13 span 2 columns on desktop) with a 2px #E69D0F underline drawing smoothly left-to-right on hover/focus. |
| III | Research → Innovation | Warm Ivory (#FAF7F0) | Top header row (Roman III + H2 + lead on how foundational inquiry translates into real-world frameworks) above a 3-Stage Horizontal Translational Spine (Foundational Inquiry → Interdisciplinary Synthesis → Applied Solutions) in a 3-column architectural layout, followed by a subtle institutional integrity note framed naturally inside the closing lead (no disclaimer box). | Full-bleed-within-container panoramic plate (21:9 desktop, 16:10 mobile) positioned above the 3-stage spine, depicting precision optical instrumentation bathed in warm golden light. | Continuous Gilded Progression Line: A single 1px gold line runs horizontally through three circular numbered nodes (01, 02, 03 in Newsreader inside #FFFFFF rings with #8C5800 borders), visually encoding translation from inquiry to impact. |
| IV | Health & Conscious Living | Pure White Cards on Warm Parchment (#F2ECE0) | Asymmetric 50/50 split (6 cols narrative + 3 clean domain focus rows: Bioinformational Wellbeing, Mindful Nourishment, Integrative Systems; 6 cols tall vertical photographic composition). Reversed visually from Section I to keep scrolling cadence dynamic. | Tall portrait art plate (4:5, border-radius: 10px) anchored right, lit with warm golden morning light (botanicals, clean water, quiet human mindfulness — calm, scholarly, never spa-cliché). | Gold-Ruled Focus Ledger: Each of the 3 focus rows uses a left vertical 2px #8C5800 accent bar and generous 20px padding, reading like an academic programme prospectus rather than marketing feature tiles. |
| V | Planetary Regeneration | Mineral-Sage Tint (#EEF5F3) (The singular light green-tinted band on the homepage) | 12-col editorial showcase: Top split (7 cols H2 + ecological thesis in #0B192E with #0B6B6E Botanical Teal eyebrow; 5 cols Sprout + Explore Ecological Initiatives CTA anchored bottom-right) above a 2-column diptych of large editorial focus cards (Bio-Circularity & Remediation / Ecosystem & Floral Intelligence) on #FFFFFF cards with #0293A1 top hairline. | Wide landscape art plate (16:9) inside each diptych card (or a single 16:7 panoramic ecological plate above two clean typographic columns — single wide plate keeps visual weight calm and avoids card heaviness). | Botanical Horizon Border: Top and bottom section edges are bounded by 1px solid rgba(2, 147, 161, 0.25), subtly signalling entry into and exit from the Nature domain without garish colour blocks. |
| VI | ANANTA | Deep Science Navy (#021841) (Dark flagship climax matching the Hero) | Centered monumental masthead (Roman VI + gold status badge + ANANTA 52px display title + "Ancient Wisdom. Modern Science. Infinite Possibilities.") above a 3-column Gold-Ruled Curriculum Ledger (104 / 05 / 12) on #08214F elevated panels, paired with split Launch Notification & Curriculum Preview CTAs. | Atmospheric full-width background radial resonance artwork at 18–22% opacity (subtle concentric golden-teal wave interference in deep indigo space) so typography remains ≥12:1 contrast. | Luminous Observatory Ledger: Monumental 56px Newsreader light-weight numerals in #F0B840 framed by 1px rgba(240, 184, 64, 0.24) hairlines and a softly breathing gold launch beacon dot. |
| VII | Collaborate / Get Involved | Warm Ivory (#FAF7F0) | Compact top header (Roman VII + H2 + single crisp lead sentence, margin-bottom: 32px) immediately introducing a 3-Column Pathway Card Grid (Researchers & Scholars, Institutional Partners, Supporters & Fellows) on #FFFFFF cards with clear semantic CTAs (Handshake, Users, Mail). | Clean typographic cards (zero stock handshakes or smiling-office clichés); subtle geometric corner rule in gold (16px × 16px L-bracket) inside each card. | Early-Visibility Compact Entry: Tight top spacing (64px mobile / 96px desktop) ensures the first engagement card sits prominently inside the initial viewport on both mobile and desktop screens. |

#### 2.4 Interactive Pillar Cards (Section II) — Anatomy, Grid & All 13 Pillars
Card Anatomy (<a href="/research/[slug]" class="pillar-card">)

Every card is a single semantic anchor (<a>) — full-card clickable, keyboard-focusable, zero nested interactive conflicts:

Container: #FFFFFF surface, border: 1px solid #E3DAC9, border-radius: 8px, padding: 28px desktop (22px mobile), position: relative, overflow: hidden.

Top Accent Bar: 3px tall full-width top edge coded to the pillar's colour role (#1B4B8A Science, #E69D0F Wisdom, #0293A1 Nature) at 65% resting opacity, rising to 100% on hover/focus.

Header Row (flex, justify-between, items-center, margin-bottom: 18px):

Left: Icon Vessel (40px × 40px, border-radius: 8px, tinted fill: #EDF3FA Science / #FBF2DC Wisdom / #EAF5F5 Nature; 20px Lucide icon at stroke-width: 1.65 in #1B4B8A / #8C5800 / #0B6B6E).

Right: Pillar Numeral (01–13 in Newsreader 24px, tabular-nums, #8C5800 Burnished Gold) + micro colour-role dot (6px).

Body:

Title: Newsreader, 21px, 500, #0B192E, line-height: 1.30, margin-bottom: 10px.

One-Line Descriptor: Plus Jakarta Sans, 14.5px, 400, #3B495E, line-height: 1.55 (strictly 1–2 concise lines framing the open scope of inquiry; no fabricated outcomes).

Footer Affordance (margin-top: 20px, padding-top: 14px, border-top: 1px solid #F2ECE0):

Left: Domain Tag (SCIENCE / WISDOM / NATURE, 10.5px, 600, tracking: 0.16em, role-calibrated AA text colour).

Right: BookOpen (14px) + Explore Pillar (13px, 600, #021841 — transitions to #8C5800 on hover).

Hover & Focus-Visible State (Signature Micro-Interaction):

Card lifts smoothly (transform: translateY(-3px), box-shadow: 0 12px 28px rgba(2, 24, 65, 0.08), border-color: rgba(140, 88, 0, 0.35)).

Gold Light Underline Sweep: A 2px #E69D0F bar anchored along the bottom edge (transform: scaleX(0); transform-origin: left; transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1)) sweeps seamlessly to scaleX(1).

Keyboard :focus-visible triggers both the Gold Underline Sweep and a 2px solid #8C5800 outer ring (outline-offset: 3px).

Grid Behaviour & Prime-Number Symmetry (Zero Orphans)

Thirteen is a prime number that normally leaves an awkward orphan card in a 3-column grid. We resolve this cleanly while keeping strict numerical sequence (01 → 13):

Interactive Domain Filter Bar (Lightweight Vanilla JS, <1 KB, zero layout jump):

4 accessible pill buttons (role="tablist" / filter buttons, min-height: 44px): All Pillars (13) | Science (4) | Wisdom (4) | Nature (5).

Default All Pillars (13) Grid Geometry:

Desktop (≥1024px, 3-column grid, gap: 24px):

Row 1: Pillar 01 (col-span-2, horizontal split layout featuring philosophical keystone prominence) + Pillar 02 (col-span-1) = 3 cols.

Rows 2–4: Pillars 03–05, 06–08, 09–11 (1 col each) = 3 cols × 3 rows.

Row 5: Pillar 12 (col-span-1) + Pillar 13 (col-span-2, forward-looking frontier capstone) = 3 cols.

Total = 15 grid cells across 5 perfectly flush rows — zero orphans, strict 01–13 order.

Tablet (768px–1023px, 2-column grid, gap: 20px):

Row 1: Pillar 01 (col-span-2) = 2 cols.

Rows 2–7: Pillars 02–13 (1 col each) = 2 cols × 6 rows — 14 grid cells, 7 flush rows, zero orphans.

Mobile (<768px, 1-column stack, gap: 16px): All cards uniform single-column cards; domain filter bar scrolls cleanly or wraps into a neat 2×2 pill row so visitors can filter 13 items down to 4–5 immediately.

Filtered View (Science / Wisdom / Nature): Removes col-span-2 dynamically so all filtered cards render at uniform width.

The 13 Research Pillars — Icon, Colour-Role & Descriptor Matrix

Balanced distribution: 4 Science (Blue) · 4 Wisdom (Gold) · 5 Nature (Green). Every Lucide icon is unique across all 13 cards.

| # | Pillar Title | Lucide Icon | Colour Role | Role Token (Light Text/Icon) | Reasoning for Colour Role | Honest One-Line Card Descriptor |
|---|---|---|---|---|---|---|
| 01 | Consciousness, Resonance & Bioinformation | Waves | Gold (Wisdom) | #8C5800 / #E69D0F | Foundational inquiry into awareness and subtle resonance bridging contemplative wisdom and biophysics. | Investigating how consciousness, harmonic resonance, and bioinformational fields interact within living systems. |
| 02 | Multilayer Human Bioinformation | Layers | Blue (Science) | #1B4B8A | Structured physiological and biophysical study of multi-scale signalling across human biology. | Mapping interconnected informational layers across cellular, neural, and systemic human physiology. |
| 03 | Water–Consciousness–Genome Axis | Droplets | Blue (Science) | #1B4B8A | Anchored in molecular water physics, biophysical structure, and genomic responsiveness. | Examining the biophysical interface linking structured water, biological responsiveness, and genetic expression. |
| 04 | Bioinformation & Multiscale Healing | HeartPulse | Gold (Wisdom) | #8C5800 / #E69D0F | Integrates holistic inner-awareness traditions with multi-level physiological recovery frameworks. | Exploring integrative pathways through which informational coherence supports multiscale health and restoration. |
| 05 | Floral Bioinformation | Flower2 | Green (Nature) | #0B6B6E / #0293A1 | Rooted in botanical intelligence, plant signalling networks, and living ecological responsiveness. | Studying subtle signalling, resilience, and bioinformational dynamics within plant and floral ecosystems. |
| 06 | Traditional Systems Biology | ScrollText | Gold (Wisdom) | #8C5800 / #E69D0F | Directly bridges classical Indian knowledge lineages with rigorous contemporary systems biology. | Translating classical holistic frameworks into structured, testable models of modern systems biology. |
| 07 | Food & Conscious Living | Wheat | Gold (Wisdom) | #8C5800 / #E69D0F | Centres on mindful nourishment (Ahara) and conscious daily rhythms uniting ancient lifestyle wisdom with nutrition science. | Investigating how food quality, preparation, and conscious living patterns shape long-term vitality. |
| 08 | Bio-Circularity | Recycle | Green (Nature) | #0B6B6E / #0293A1 | Ecological resource loops modelled directly on nature's zero-waste regenerative metabolism. | Designing closed-loop biological cycles that transform organic streams into regenerative resources. |
| 09 | Planetary Regeneration | Globe | Green (Nature) | #0B6B6E / #0293A1 | Biosphere-scale stewardship addressing soil, water, climate, and living Earth systems. | Advancing interdisciplinary frameworks to restore ecological balance across interconnected planetary systems. |
| 10 | Pollution Control | Wind | Green (Nature) | #0B6B6E / #0293A1 | Environmental remediation protecting air, water, and ecological habitats from anthropogenic stress. | Researching clean, biologically aligned strategies for environmental remediation and pollution mitigation. |
| 11 | Nature-Based Regeneration | Sprout | Green (Nature) | #0B6B6E / #0293A1 | Grounded in ecological self-renewal, biodiversity restoration, and living landscape design. | Partnering with natural ecological processes to rebuild resilient habitats, soils, and biodiversity. |
| 12 | Knowledge & Scientific Communication | BookOpen | Blue (Science) | #1B4B8A | Upholds open scholarly methodology, rigorous discourse, and clear cross-disciplinary translation. | Articulating complex interdisciplinary inquiry with clarity, rigour, and accessibility for global dialogue. |
| 13 | Conscious & Ethical AI | BrainCircuit | Blue (Science) | #1B4B8A | Computational science anchored in human agency, scientific ethics, and contemplative responsibility. | Shaping computational intelligence frameworks guided by human consciousness, transparency, and ethical stewardship. |

#### 2.5 ANANTA Flagship Section Treatment (Section VI)

ANANTA must feel like the inaugural premiere of a landmark knowledge institution (comparable to an HHMI BioInteractive flagship launch or a major university lecture archive) — never an apologetic "coming soon" placeholder.

Canvas & Atmosphere: Deepest Science Navy (#021841) with subtle full-bleed radial concentric orbital wave artwork (opacity: 0.18, SVG/WebP) radiating behind the title, invoking infinity (ANANTA) and the logo's golden-teal geometry without altering or repeating the logo.

Top Status Indicator (Confident Exhibition Framing):

Inline pill (background: rgba(240, 184, 64, 0.10), border: 1px solid rgba(240, 184, 64, 0.40), padding: 6px 14px, border-radius: 999px):

6px Luminous Gold (#F0B840) softly breathing dot (opacity: 0.45 → 1, 2400ms ease-in-out, disabled under reduced motion) + INAUGURAL SERIES  ·  COMING SOON (11px, 600, tracking: 0.20em, #F0B840).

Flagship Title Lockup:

ANANTA set in Newsreader (56px desktop / 38px mobile, tracking: 0.14em, 400, #FAF7F0), underscored by a centered 64px × 1px #E69D0F gold hairline.

Sub-headline: Ancient Wisdom. Modern Science. Infinite Possibilities. (Newsreader italic, 26px desktop / 20px mobile, #F0B840, margin-top: 16px).

Concise institutional narrative (Plus Jakarta Sans, 17px, #C6D1E2, max-width: 60ch, centered): introduces ANANTA as Udasina Foundation's structured multimedia curriculum and dialogue platform currently in production — framed with quiet anticipation, zero invented release dates or guest lists.

Architectural Curriculum Ledger (3-Column Grid on #08214F, border: 1px solid rgba(240, 184, 64, 0.24), border-radius: 10px, internal 1px gold hairlines):

Column 1: 104 (Newsreader, 56px, 300, #F0B840) — Episodes — "A structured, long-form journey unfolding across foundational science and contemplative insight."

Column 2: 05 (Newsreader, 56px, 300, #F0B840) — Progressive Levels — "Curated tiers moving from core principles to deep interdisciplinary synthesis."

Column 3: 12 (Newsreader, 56px, 300, #F0B840) — Dialogues — "Extended cross-disciplinary conversations bridging scientists, scholars, and practitioners."

Action Row (Centered beneath Ledger, margin-top: 40px, gap: 16px):

Primary Gold btn-lg: BellRing + Receive Launch Updates (links to ANANTA release interest section/form on /ananta).

Secondary Gilded Outline btn-lg: Layers + Explore the Curriculum Architecture (links to /ananta).

#### 2.6 Institutional Footer Design

The Footer closes every page with the quiet permanence of a research institute colophon.

Background & Top Boundary: #021841 Deep Navy, crowned with a 1px horizontal gradient hairline (transparent → rgba(240, 184, 64, 0.55) → transparent).

Main Grid (padding: 72px 0 48px desktop, 48px 0 36px mobile; 12-column desktop layout):

Columns 1–4 (Institutional Identity & Untouched Seal):

Official udasina-foundation-logo.jpg mounted inside the Institutional Seal Medallion (#FFFFFF rounded plate, 132px × 132px, padding: 12px, border-radius: 12px, border: 1px solid rgba(240, 184, 64, 0.35)).

Below seal: UDASINA FOUNDATION (14px, 700, tracking: 0.14em, #FAF7F0) + Ancient Wisdom • Modern Sciences (Newsreader italic, 15px, #F0B840).

Calm institutional integrity note (13.5px, #C6D1E2, line-height: 1.6, max-width: 34ch): "An independent interdisciplinary research initiative exploring life, consciousness, health, and planetary regeneration through open scientific inquiry." (Honest, dignified, zero disclaimer boxes.)

Columns 5–7 (Research & Programmes): Column header in 11.5px uppercase #F0B840 (tracking: 0.18em); links (14.5px, #C6D1E2, hover #FAF7F0 with gold underline): Research Overview, The 13 Research Pillars, Research → Innovation, Health & Conscious Living, Planetary Regeneration.

Columns 8–10 (Platform & Institution): ANANTA Platform, About the Foundation, Founding Vision & Integrity, Collaborate / Get Involved.

Columns 11–12 (Correspondence): Contact & Inquiries, Research Collaboration, Privacy & Terms (using only real, verified routes from the 19-page IA; zero fabricated street addresses or phone numbers).

Colophon Bottom Bar (border-top: 1px solid rgba(240, 184, 64, 0.18), padding: 20px 0):

Left: © Udasina Foundation. All rights reserved. (13px, #C6D1E2).

Right: SCIENCE • CONSCIOUSNESS • LIFE • NATURE (11px, 600, tracking: 0.22em, #F0B840).

#### 2.7 Mobile-First Architecture Rules

All CSS is authored mobile-first (360px baseline up to 1440px+), guaranteeing zero horizontal overflow and Lighthouse Mobile ≥ 95.

| Dimension | Breakpoint / Metric | Concrete Implementation Rule |
|---|---|---|
| Breakpoint Ladder | base: 360px · sm: 640px · md: 768px · lg: 1024px · xl: 1280px · 2xl: 1440px | Single-column flow at base–sm; 2-column grids unlock at md; 3-column and 12-column editorial splits unlock at lg. |
| Type Scaling | Fluid clamp() between 375px and 1280px | Hero H1: clamp(2.375rem, 4.5vw + 1.1rem, 4rem) (38px → 64px); Section H2: clamp(1.75rem, 2.2vw + 1.1rem, 2.5rem) (28px → 40px); Body stays ≥ 16px (1rem) everywhere to prevent mobile zoom friction. |
| Touch Targets | Minimum 48px × 48px interactive area | All buttons (btn-md 48px, btn-lg 52px), mobile menu toggle (48px × 48px), pillar filter pills (min-height: 44px, padding: 10px 16px), and footer links (min-height: 44px tap box) maintain at least 12px spacing between adjacent interactive elements. |
| Hero on Small Screens (375–390px) | Viewport height budget ≤ 740px before fold | Compact header (68px) + top padding (32px) places Motto Lockup, 38px H1, concise subline, and both CTAs (Explore Our Research + Discover ANANTA) completely above the fold. Hero art plate (16:10) renders cleanly below the CTAs so text contrast never competes with imagery. |
| 13 Pillars Card Stacking | Single column (gap: 16px), filter-first | Domain filter pills (All 13, Science, Wisdom, Nature) sit sticky or prominently pinned above card 01 so mobile visitors never face an unguided 13-card marathon; cards drop desktop col-span-2 and tighten padding to 20px so 1.5–2 cards are visible per screen height. |
| ANANTA on Small Screens | Compact vertical ledger | The 3-column ledger (104 / 05 / 12) converts into a clean horizontal-row stacked ledger (numeral left 72px fixed column, label + descriptor right) separated by 1px gold hairlines — preserving architectural gravitas in half the vertical scroll height of stacked tall boxes. |
| Get Involved (Section VII) Early First-Card Visibility | First pathway card visible within first 55% of mobile viewport upon entry | Section VII uses restrained top padding (56px mobile vs 64px standard), a compact 2-line H2 (28px), a single-sentence intro (max-width: 38ch, margin-bottom: 24px), and zero decorative spacer banners — guaranteeing that Card 1 (Researchers & Scholars, including its icon, title, summary, and Handshake CTA button) appears immediately in full above the mobile fold as soon as Section VII enters the screen. |
| Performance & Zero-CLS Media | aspect-ratio + loading="lazy" | Hero image uses loading="eager" + fetchpriority="high" + responsive AVIF/WebP srcset (480w, 768w, 1200w); all below-the-fold imagery uses loading="lazy", decoding="async", and explicit width/height dimensions. |

End of Part 1 (Theme v2 + Layout System). Ready for Part 2.

## Part 2 — Art Direction, Motion, Tokens & v1 Removals (Principal Web Designer Gem)

Udasina Foundation — Website Redesign v2
Part 2 of 2: Art Direction, Motion Spec, Drop-In CSS Tokens & v1 Removals

Continuing directly from Part 1 (Theme v2 & Layout System). Every hex value, aspect ratio, motion curve, and token below binds directly to Part 1.

### 3. ART DIRECTION FOR GENERATED IMAGERY
#### 3.1 Unified Visual Language (The Institutional Look Bible)

Every photographic asset across the 19-page site is generated to a single cohesive editorial language so the site reads like an original commissioned monograph photographed over one week at a world-class research institute (benchmarked against HHMI, Broad Institute, and Nature feature photography) — never a patchwork of unrelated stock visuals and never spiritual-kitsch AI art.

Optical & Camera Grammar: Medium-format editorial documentary photography (emulating Hasselblad X2D / Leica SL2-S with 50mm or 85mm prime lenses at f/2.8–f/4). Shallow, disciplined depth of field with crisp micro-contrast on primary glass, water, botanical, or timber subjects and natural optical falloff — zero synthetic tilt-shift blur or hyper-sharpened HDR sheen.

Master Colour Grade (Locked Across All 8 Core Assets):

Shadow Toe: Deep cool Prussian/Science Navy (#021841 → #08214F) in architectural recesses, lab backdrops, and forest understories.

Midtone Warmth: Archival warm stone, brushed brass, teak timber, and natural skin tones matching #FAF7F0 / #F2ECE0 daylight balance (5200K–5600K ambient).

Highlight Speculars: Directional golden-hour raking sunlight or calibrated 3200K tungsten optical illumination echoing Wisdom Gold (#E69D0F / #F0B840) — warm light hitting borosilicate glass, water menisci, or leaf veins, never artificial orange colour washes.

Botanical & Living Greens: Desaturated, mineral-rich natural greens and deep teal-greens (#0B6B6E, #1F5B54, #3C6E57) — never radioactive lime or oversaturated "eco-stock" emerald.

Human Presence Standard: Where researchers or practitioners appear, they are Indian and international scientists/scholars absorbed in genuine observation — looking at instruments, notebooks, samples, or one another. Zero camera-facing stock grins, zero theatrical lab-coat posing, zero sterile white-void backdrops.

Zero-Credit / Zero-Text Asset Pipeline:

All imagery is generated in-house to these briefs — zero stock agencies, zero photo credit captions, zero third-party watermarks.

Zero text baked into images: Never generate legible labels on bottles, screens, notebooks, whiteboards, or signage (all UI labels live in semantic HTML).

Astro Static Delivery Format: Export each approved master as AVIF (quality 62, primary <source>) and WebP (quality 78, fallback), generated at 480w, 768w, 1200w, and 1600w (sRGB IEC61966-2.1). Budget: Hero ≤ 110 KB, feature plates ≤ 85 KB.

#### 3.2 Global Negative Prompt Baseline (Mandatory on Every Generation)

Apply this baseline negative prompt to all 8 briefs before appending per-image exclusions:

Global Negative Prompt: text, typography, letters, numbers, watermark, signature, logo, brand label, chart text, distorted hands, extra fingers, fused fingers, asymmetrical eyes, uncanny skin smoothing, plastic texture, stock photo smile, looking at camera, fantasy glow, neon aura, glowing chakras, floating lotus hologram, sacred geometry overlay, purple galaxy mist, sci-fi HUD holograms, oversaturated cyan-orange teal-orange blockbuster LUT, harsh studio white backdrop, sterile hospital fluorescent glare, CGI 3D render look, bokeh orbs, lens flare artifacts, HDR halos

#### 3.3 Per-Image Generation Briefs (a through h)
(a) Hero — Science-Meets-Nature (Homepage Hero Plate)

Placement: Desktop Hero Columns 8–12 (4:5 portrait plate inside 1px gold frame on #021841); Mobile Hero (16:10 alternate crop below CTA stack).

Subject: An interdisciplinary optical biology table inside a quiet research sanctuary at dusk: an Indian female researcher's hands (framed cleanly from shoulder/side profile, partially in calm silhouette) adjusting a precision brass-and-anodized-navy optical microscope focusing a thin beam of warm golden light onto a shallow borosilicate glass petri dish holding living translucent aquatic flora and concentric water ripples.

Composition: Rule-of-thirds vertical editorial framing (4:5 master; compose with calm dark negative space across the upper-left 30% and lower 15% so the 16:10 mobile horizontal crop cleanly retains the lit glass vessel, botanical specimen, and optical barrel without cutting hands awkwardly).

Lighting: Key light from a single low-angle warm golden directional source (3400K) refracting through the water dish and illuminating microscopic surface ripples; deep celestial blue ambient laboratory twilight (#021841) wrapping the background glass shelving and stone bench.

Palette: Deep navy shadows (#021841, #08214F), golden refracted speculars (#E69D0F, #F0B840), subtle mineral teal-green living specimen (#0B6B6E).

Mood: Reverent scientific clarity — the exact threshold where empirical instrumentation meets living mystery.

Aspect Ratio & Master Size: 4:5 (1600 × 2000 px) + dedicated 16:10 mobile variant (1600 × 1000 px).

What to Avoid (Per-Asset Exclusions): No glowing magical particles rising off the dish, no cluttered plastic clutter or neon LED strips, no face looking at camera, no cluttered background monitors displaying readable text.

(b) Water Research Lab (Section III Panoramic Plate & Pillar 03 Detail)

Placement: Section III (Research → Innovation) panoramic plate above the 3-stage translational spine; Pillar 03 (Water–Consciousness–Genome Axis).

Subject: A quiet, architectural biophysics water-research bench: precision quartz cuvettes, a custom borosilicate cylindrical water resonator vessel resting on brushed dark slate, delicate acoustic transducer rings, and subtle standing capillary wave patterns (cymatic micro-ripples) caught across the pure water meniscus.

Composition: Wide cinematic 21:9 horizontal establishing frame (safe 16:9 center extraction for interior pages). Vessel anchored at the right-of-center golden section; long architectural shadow lines and softly blurred optical rail hardware leading the eye left-to-right to reinforce the Research → Innovation horizontal flow.

Lighting: Crisp directional warm-gold side-lighting raking horizontally across the water surface so concentric micro-ripples glint softly against deep navy-charcoal slate shadows.

Palette: Dark laboratory navy-slate (#08214F, #1B2A41), luminous warm gold caustic reflections (#E69D0F), cool crystalline mineral-teal water refractions (#0293A1).

Mood: Measured, tactile physical chemistry — understated precision reminiscent of a Max Planck or Allen Institute optics bench.

Aspect Ratio & Master Size: 21:9 (2100 × 900 px) with safe 16:9 inner crop (1600 × 900 px).

What to Avoid: No swirling glowing DNA helices floating in water, no fake blue food colouring in beakers, no messy tangled cables, no splash-photography commercial stock aesthetic.

(c) Consciousness / Meditation + Biofeedback Instrumentation (Section I Editorial Plate & Pillars 01–02)

Placement: Section I (Understanding Life in Its Totality) inset plate; Pillars 01 & 02 interior pages.

Subject: An Indian contemplative practitioner seated upright in natural stillness on a woven cotton mat inside a quiet, timber-and-plaster acoustic research room, wearing an understated, real-world clinical-grade matte charcoal dry-electrode EEG headband and subtle fingertip optical PPG sensor, while in soft foreground/midground blur a quiet bench holds an unlabelled acoustic/biosignal recorder casting a soft warm amber trace reflection.

Composition: 16:9 horizontal editorial portrait. Practitioner positioned in calm three-quarter profile on the right third; generous architectural wall space in warm muted plaster and deep window shadow on the left two-thirds for visual serenity.

Lighting: Soft late-afternoon golden sunlight filtering through vertical wooden louvers onto the wall and the practitioner's shoulder, leaving the studio depth in cool twilight blue shadow.

Palette: Warm plaster & cotton (#F2ECE0, #CBBFA8), golden louver light (#E69D0F), deep architectural navy shadow (#0B192E), matte charcoal hardware.

Mood: Quiet empirical dignity — contemplative stillness respected inside a rigorous observational protocol.

Aspect Ratio & Master Size: 16:9 (1920 × 1080 px).

What to Avoid: No glowing forehead "third-eye" light, no futuristic glowing white sci-fi helmet, no incense smoke clichés, no lotus-pose silhouette against a sunset, no clinical hospital bed or harsh overhead tube lights.

(d) Integrative Health / Ayurveda Science (Section IV Portrait Plate & Pillars 04 & 06)

Placement: Section IV (Health & Conscious Living) tall right-column art plate (4:5 on #F2ECE0 parchment band); Pillar 06 (Traditional Systems Biology).

Subject: A sunlit modern pharmacognosy bench bridging classical botanical preparation and analytical chemistry: a handcrafted heavy matte-brass khalbatta (mortar and pestle) holding freshly crushed Brahmi and Tulsi leaves beside clean borosilicate Soxhlet glassware, calibrated amber reagent flasks, and dried Ashwagandha roots arranged with archival precision on warm honed limestone.

Composition: 4:5 vertical editorial still life. Foreground botanical specimens and brass vessel sharply focused in lower-left/center; tall glass condenser column rising cleanly through the upper-right third against a deeply recessed navy-toned timber apothecary shelf.

Lighting: Pure directional morning sunlight entering from frame-left (4800K), casting long sculptural shadows across limestone while catching the burnished brass rim and translucent herbal infusion in warm gold.

Palette: Honed ivory limestone (#FAF7F0), burnished brass gold (#8C5800 / #E69D0F), natural botanical olive & deep teal-green (#0B6B6E, #355E4B), deep navy-indigo background recession (#08214F).

Mood: Scholarly botanical apothecary meets university natural-products laboratory — grounded, tactile, authoritative.

Aspect Ratio & Master Size: 4:5 (1600 × 2000 px).

What to Avoid: No spa pebbles, no scented candles, no rolled white massage towels, no flower petals scattered artificially in water bowls, no illegible pseudo-Sanskrit lettering on jars.

(e) Food & Nutrition Lab (Pillar 07 & Health Sub-page Feature)

Placement: Pillar 07 (Food & Conscious Living) hero/feature plate and Health & Conscious Living interior page.

Subject: An analytical food-science studio bench showing heirloom Indian grains and living foods under structured study: unglazed terracotta and matte ceramic sampling bowls holding foxtail millet, sprouted mung, turmeric rhizome cross-sections, and dark leafy greens alongside stainless analytical weighing trays, glass specimen slides, and a benchtop stereo microscope.

Composition: 3:2 elevated three-quarter editorial angle (35° overhead tilt — not a flat-lay Instagram food shot). Structured diagonal rhythm from raw heirloom whole foods on the left toward precision optical preparation on the right.

Lighting: Soft diffused north-window daylight balanced with a warm golden rim light highlighting raw turmeric tones and glass slide edges, keeping steel and stone shadows cool slate-navy.

Palette: Warm parchment stone (#F2ECE0), natural turmeric ochre-gold (#E69D0F, #8C5800), rich chlorophyll green (#2C5A4C), brushed stainless cool grey-blue (#3B495E).

Mood: Calm nutritional research — reverence for living food paired with laboratory analytical discipline.

Aspect Ratio & Master Size: 3:2 (1800 × 1200 px).

What to Avoid: No glossy cookbook food styling, no smoothie bowls or acai clichés, no chef plating tweezers, no plastic supermarket packaging, no garish yellow colour casts.

(f) Forest / Planetary Regeneration (Section V Panoramic Plate & Pillars 05, 08–11)

Placement: Section V (Planetary Regeneration) panoramic plate on #EEF5F3 mineral-sage canvas; Pillars 08, 09, 10, 11 interior pages.

Subject: A misty, regenerating native Indian mixed-canopy forest edge (Western Ghats / Himalayan foothill vernacular flora — ferns, moss-covered basalt, native understory saplings) at early dawn, with a field ecologist seen at medium-long scale in quiet profile crouching beside a forest stream to inspect dark living humus soil and root-mycelial structure in a clean stainless field tray.

Composition: Wide 16:7 panoramic vista (with safe 16:9 crop for interior pages). Low misty canopy opening across the upper frame with clean golden shafts breaking diagonally from upper-left onto the forest floor and field ecologist in the lower-right third.

Lighting: First-hour dawn raking sunlight (3800K) piercing cool blue-teal morning mist (#08214F canopy depths shifting through #0B6B6E atmospheric haze).

Palette: Deep forest navy-indigo shadows (#021841, #0B2938), natural mineral-teal & moss greens (#0B6B6E, #2E5D4E), warm dawn gold light shafts (#E69D0F, #F0B840).

Mood: Living biosphere resilience — awe grounded in active ecological stewardship.

Aspect Ratio & Master Size: 16:7 (2048 × 896 px) + 16:9 interior crop (1920 × 1080 px).

What to Avoid: No hands holding a cliché floating sapling globe, no cartoonish god-rays, no oversaturated neon-green tropical wallpaper look, no pristine untouched fantasy elves-forest aesthetic.

(g) ANANTA Knowledge Studio (Section VI Atmospheric Plate & /ananta Flagship Page)

Placement: /ananta flagship platform page hero visual (16:9) + darkened/vignetted atmospheric background variant (18% opacity) behind Section VI (ANANTA) on the homepage.

Subject: An intimate, architecturally distinguished institutional dialogue studio ready for recording: warm fluted Indian teak wall panels transitioning into deep matte-navy acoustic felt, a circular dark walnut dialogue table with two understated broadcast condenser microphones on matte-black low-profile arms, subtle recessed warm brass-gold linear grazing lights, and a quiet library shelf silhouette in deep depth-of-field behind. (No people — conveys poised anticipation for the "Coming Soon" inaugural series without fabricating unannounced speakers.)

Composition: 16:9 symmetrical architectural medium-wide shot with a calm focal center and generous dark navy negative space in the upper 35% so headlines or overlay lockups never collide with busy studio rigging.

Lighting: Sculptural warm tungsten pools (2900K–3200K) illuminating the walnut table grain and brass accents, falling off rapidly into velvety Science Navy shadows (#021841).

Palette: Deep acoustic navy (#021841, #08214F), warm teak and walnut (#5C3B1E), luminous gold practical light accents (#E69D0F, #F0B840).

Mood: Monumental stillness before the curtain rises — BBC In Our Time / Nobel Dialogues / HHMI lecture hall permanence.

Aspect Ratio & Master Size: 16:9 (1920 × 1080 px).

What to Avoid: No neon RGB podcast strips, no foam egg-crate walls, no glowing "ON AIR" text signs, no fake podcast host avatars, no cluttered laptop screens or ring-light reflections.

(h) Collaboration / University Researchers (Collaborate & About Interior Pages)

Placement: /collaborate and /about editorial feature plates (note: Section VII homepage cards remain cleanly typographic per Part 1 so Card 1 sits above the mobile fold; this asset anchors the full Collaboration and About narrative pages).

Subject: Four interdisciplinary researchers (diverse ages and genders, including senior Indian scholars and early-career scientists in smart, understated everyday academic attire) gathered around a long sunlit teak seminar table inside a modern stone-and-glass research pavilion. On the table: open clothbound field notebooks, dried botanical pressings, glass specimen vials, and a closed/angled laptop — engaged in earnest, quiet discussion over a physical notebook diagram.

Composition: 16:9 horizontal documentary wide shot captured through a subtle architectural doorway/column frame in the foreground edge, giving an authentic "invited observer" editorial cadence. Clean upper-third ceiling/clerestory headroom for flexible layout cropping.

Lighting: Natural warm late-morning daylight flooding from tall vertical windows on the left, balanced against deep cool navy architectural concrete/slate bookshelves on the back wall.

Palette: Warm ivory stone & daylight (#FAF7F0, #F2ECE0), golden sunbeams across teak (#E69D0F), cool navy wardrobe & shadow anchors (#021841, #1B4B8A), subtle potted courtyard greenery glimpsed outside (#0B6B6E).

Mood: Genuine intellectual fellowship — collegial, serious, unhurried, and deeply human.

Aspect Ratio & Master Size: 16:9 (1920 × 1080 px).

What to Avoid: No corporate boardroom glass walls with sticky notes, no staged pointing at a blank laptop screen, no fake laughter or camera eye contact, no overly uniform white lab coats worn awkwardly in a meeting room.

#### 3.4 The 8-Gate Imagery QC Checklist (Zero-Exception Production Gate)

Every generated image must pass all 8 gates at 100% zoom before entering src/assets/images/. A single failure triggers immediate regeneration or targeted inpainting — there are no "non-blocking" visual nits.

| Gate | Inspection Criterion | Quantitative / Observable PASS Standard | Immediate FAIL Trigger | Remediation Protocol |
|---|---|---|---|---|
| 1. Photorealism | Optical plausibility at 100% native pixel resolution | Natural film-like micro-grain, physically accurate glass caustics/reflections, authentic fabric weave and botanical pore detail; indistinguishable from medium-format editorial photography. | Waxy/airbrushed skin, melted background geometry, impossible glass refraction, plastic specular highlights, or "AI painterly sheen." | Reject master; regenerate with stricter camera/lens prompt and higher guidance fidelity. |
| 2. Anatomy & Physical Plausibility | Human bodies, hands, and laboratory apparatus mechanics | Accurate 5-finger hand geometry, natural joint articulation, symmetrical pupils, physically connected instrument tubes/stands resting cleanly on flat surfaces with contact shadows. | Extra/fused fingers, floating objects, glassware merging into hands, disconnected tubing, or warped eyewear/microscope eyepieces. | Reject immediately; re-roll with simplified hand posture or crop framing out of problem extremities. |
| 3. Lighting Consistency | Unified directional key light and shadow physics | Single coherent primary key direction (warm directional gold) with physically consistent cast shadows and cool navy ambient shadow fill matching the Look Bible. | Conflicting light directions, unmotivated glowing edges/rim lights, flat ambient flash look, or clipped blown-out highlights (> 8% pure #FFFFFF area). | Reject and adjust lighting prompt anchor; never try to rescue contradictory lighting in post-grade. |
| 4. Palette Match | Chromatic alignment with Theme v2 tokens (#021841, #E69D0F, #0B6B6E, #FAF7F0) | Histogram and eyedropper sample confirm deep navy-cool shadows, warm amber-gold highlights, and desaturated botanical greens; sits harmoniously on #021841, #FAF7F0, or #EEF5F3 without clashing. | Neon cyan/magenta casts, oversaturated lime foliage, harsh cold fluorescent green tint, or muddy sepia wash. | Apply subtle non-destructive LUT calibration (±5% hue/temp) if lighting is sound; regenerate if colour cast is baked into surfaces. |
| 5. No Text / Artifacts / Watermarks | Strict textual and compression cleanliness | Zero embedded letters, pseudo-glyphs, bottle labels, screen UI text, watermarks, or edge borders anywhere in the frame at 200% zoom. | Any garbled AI text on jars, notebooks, monitors, clothing badges, or corner watermark smudges. | Reject or cleanly retouch microscopic label artefacts only if optical texture remains 100% seamless; otherwise regenerate. |
| 6. Composition Headroom & Crop Safety | Responsive safe zones & overlay contrast readiness | Primary focal subject sits cleanly inside the central 70% safe zone across both desktop and mobile aspect ratios (4:5 ↔ 16:10, 21:9 ↔ 16:9); where text overlays apply (ANANTA ambient backdrop), dark area sustains ≥ 10:1 text contrast. | Subject clipped at mobile breakpoint, head/hands sliced by aspect ratio crop, or high-frequency visual clutter competing with adjacent headlines. | Regenerate with explicit focal placement and wider negative-space margin instructions. |
| 7. Cultural Authenticity | Grounded Indian + global institutional dignity | Authentic contemporary Indian scientific attire, real regional flora (Brahmi, Tulsi, Ashwagandha, Western Ghats canopy), realistic timber/stone architecture; reflects a living modern Indian research institution collaborating globally. | Orientalist clichés, costume-like robes in labs, generic Western-only stock casting, or New Age wellness-resort tropes (candles, incense, glowing mandalas). | Reject immediately; revise subject specificity toward authentic Indian academic & botanical references. |
| 8. Premium Editorial Feel | Side-by-side benchmark audit against Broad Institute, HHMI, and Allen Institute | Placed inside the live Astro layout mockup beside Newsreader typography, the image feels calm, sovereign, scholarly, and worthy of an institutional annual report. | Feels generic, overly dramatic/movie-poster-like, overly symmetrical AI-art, or visually loud enough to overpower the surrounding typography. | Final Design Director veto — regenerate until the plate feels quietly inevitable. |

### 4. MOTION SPEC
#### 4.1 Motion Philosophy: Optical Stillness & Directed Light

Motion across Udasina Foundation v2 behaves like light shifting across stone, water settling in a glass vessel, or an optical microscope focusing into clarity — never bouncy, playful, or attention-seeking.

Easing Curves (Zero Overshoot): Every cubic-bezier curve maintains y∈[0,1] — strictly zero spring bounce.

--uf-ease-out (cubic-bezier(0.22, 1, 0.36, 1)): Fast initial intent settling into quiet poise (UI interactions, hover states, gold sweeps).

--uf-ease-reveal (cubic-bezier(0.16, 1, 0.3, 1)): Longer, museum-grade deceleration for scroll reveals and gold rule draw-ins.

--uf-ease-ambient (cubic-bezier(0.45, 0, 0.55, 1)): Symmetric sinusoidal breathing for the single ANANTA launch beacon.

Compositor-Only Performance Rule: Animate exclusively transform and opacity (plus border-color / color / background-color on micro-hover interactions). Never animate height, width, top, left, margin, or box-shadow blur radii continuously during scroll — preserving 60/120fps and Lighthouse ≥ 95.

#### 4.2 Motion Choreographies & Concrete Timings

| Interaction / System | Trigger | Animated Properties & Distances | Duration | Easing Curve | Stagger / Constraints |
|---|---|---|---|---|---|
| Scroll Reveal — Text & Section Headers | IntersectionObserver (threshold: 0.12, rootMargin: '0px 0px -48px 0px', once: true) | opacity: 0 → 1, transform: translateY(12px) → translateY(0) | 520ms | --uf-ease-reveal | 80ms between Eyebrow → H2 → Lead (max 3-step sequence = 160ms delay cap). |
| Scroll Reveal — Cards (Pillars, Pathways, Ledger) | Same IntersectionObserver per grid container | opacity: 0 → 1, transform: translateY(14px) → translateY(0) | 480ms | --uf-ease-reveal | 55ms per sibling within the visible row only, hard-capped at 275ms max delay (prevents Pillar 13 from lagging). |
| Scroll Reveal — Editorial Art Plates | IntersectionObserver (threshold: 0.15, once: true) | opacity: 0 → 1, transform: translateY(16px) scale(0.985) → translateY(0) scale(1) | 680ms | --uf-ease-reveal | Single element; will-change: transform, opacity removed on transitionend. |
| Gentle Hero Parallax | Native scroll progress inside Hero viewport (≥ 1024px desktop pointer devices only) | Hero art plate inner image: translateY(-14px → +14px) (scaled 1.04 inside overflow: hidden frame so edges never expose gaps); radial gold bloom: translateY(-8px → +10px) | Scroll-scrubbed (1:1, zero lag/lerp drift) | Linear to scroll position | Strictly disabled on < 1024px, coarse pointers (pointer: coarse), and prefers-reduced-motion. Implemented via CSS animation-timeline: view() with tiny rAF-throttled fallback (< 350 bytes). |
| Pillar-Card Hover & Focus | :hover, :focus-visible on .pillar-card | 1. Card lift: translateY(0 → -3px); 2. Top role bar: opacity: 0.65 → 1; 3. Icon vessel: scale(1 → 1.04); 4. Bottom 2px #E69D0F gold sweep: scaleX(0 → 1) from origin: left; 5. Footer label: #021841 → #8C5800 | Card & Sweep: 280ms; Bar & Icon: 220ms; Label: 200ms | --uf-ease-out | Reverse transition on mouse-out uses 220ms so rapid cursor sweeps across 13 cards stay crisp, never sluggish. |
| Gold Rule Draw-Ins | IntersectionObserver (threshold: 0.2, once: true) | transform: scaleX(0) → scaleX(1) (transform-origin: left for section dividers & Section III progression line; transform-origin: center for Hero motto flanking rules & ANANTA title rule) | 720ms (560ms for short 32px–64px rules) | --uf-ease-reveal | Hero motto rules draw 180ms after initial paint (no scroll wait); Section III line draws sequentially across nodes 01 → 02 → 03. |
| Button Micro-Interactions | :hover, :active, :focus-visible | Hover: translateY(0 → -1px), colour/border shift; Ghost button bottom 1.5px gold rule scaleX(0 → 1); Active press: translateY(0) (80ms) | 200ms (260ms ghost underline) | --uf-ease-out | Never shift layout box; focus ring appears instantaneously (0ms delay) for keyboard clarity. |
| Sticky Header Compression | Scroll > 120px | Height transition via inner padding / logo scale (64px → 52px) + subtle hairline shadow fade-in | 240ms | --uf-ease-out | Zero layout jump (position: sticky; top: 0); top reading progress gold hairline (2px) tracks scaleX(scrollProgress). |
| ANANTA Ambient Motion | Only active while Section VI is intersecting viewport (IntersectionObserver toggles .is-in-view) | 1. Status beacon dot (6px, #F0B840): opacity: 0.40 → 1.0 → 0.40; 2. Background orbital resonance watermark: opacity: 0.14 → 0.21 → 0.14 | Beacon: 2800ms infinite; Resonance: 12000ms infinite | --uf-ease-ambient | Automatically paused (animation-play-state: paused) whenever Section VI leaves the viewport — zero idle GPU drain. |

4.3 prefers-reduced-motion Enforcement Contract

All motion degrades into calm, instantaneous state changes for users who prefer reduced motion. No element may ever remain trapped at opacity: 0.

CSS
```css
/* Progressive enhancement baseline: elements only hide if JS arms reveal AND motion is allowed */
@media (prefers-reduced-motion: no-preference) {
  [data-reveal] {
    opacity: 0;
    transform: translateY(12px);
    transition:
      opacity var(--uf-dur-reveal) var(--uf-ease-reveal),
      transform var(--uf-dur-reveal) var(--uf-ease-reveal);
    transition-delay: var(--uf-stagger, 0ms);
  }
  [data-reveal="visible"] {
    opacity: 1;
    transform: translateY(0);
  }
  [data-gold-rule] {
    transform: scaleX(0);
    transition: transform var(--uf-dur-draw) var(--uf-ease-reveal);
  }
  [data-gold-rule="visible"] {
    transform: scaleX(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  [data-reveal],
  [data-gold-rule] {
    opacity: 1 !important;
    transform: none !important;
  }
  .ananta-beacon {
    opacity: 0.9 !important;
  }
}
```

5. DROP-IN CSS TOKENS (ASTRO + TAILWIND V4)

Paste directly into src/styles/global.css in the Astro project. It pairs a complete framework-agnostic :root design token layer with Tailwind CSS v4's @theme inline directive so utility classes (bg-navy-950, text-gold-750, bg-nature-50, font-serif, ease-reveal, shadow-card-hover, etc.) compile cleanly without duplicating raw hex values.

CSS
```css
@import "tailwindcss";

/* ==========================================================================
   UDASINA FOUNDATION — DESIGN SYSTEM V2 TOKENS
   Benchmark: Broad Institute / HHMI / Allen Institute + Institutional Warmth
   Logo Anchors (Untouched): Navy #021841 · Gold #E69D0F · Teal #0293A1
   ========================================================================== */

:root {
  /* 1. COLOUR PALETTE — SCIENCE (DEEP BLUE) */
  --uf-navy-950: #021841;          /* Primary Science canvas, Logo navy anchor */
  --uf-navy-900: #08214F;          /* Elevated dark surface (ANANTA ledger, dark cards) */
  --uf-navy-800: #102E66;          /* Interactive dark surface hover */
  --uf-science-700: #1B4B8A;       /* Science accent text/icon on light (8.11:1 on ivory) */
  --uf-science-300: #7FA9E0;       /* Science accent icon/label on dark (7.84:1 on navy) */
  --uf-science-100: #EDF3FA;       /* Science icon vessel fill on light */

  /* 2. COLOUR PALETTE — WISDOM (GOLD AS LIGHT) */
  --uf-gold-500: #E69D0F;          /* Primary Wisdom Gold, Logo anchor, dark CTA fill, sweeps */
  --uf-gold-400: #F0B840;          /* Luminous Gold text/numerals on dark (9.62:1 on navy) */
  --uf-gold-750: #8C5800;          /* Burnished Gold text/numerals on light (5.59:1 on ivory) */
  --uf-gold-100: #FBF2DC;          /* Wisdom icon vessel fill on light */

  /* 3. COLOUR PALETTE — NATURE (BOTANICAL TEAL-GREEN) */
  --uf-nature-500: #0293A1;        /* Primary Nature Teal, Logo anchor, strokes/rules */
  --uf-nature-700: #0B6B6E;        /* Botanical Teal text/icon on light (5.87:1 on ivory) */
  --uf-nature-300: #4CC5C9;        /* Bio-Teal icon/highlight on dark (8.38:1 on navy) */
  --uf-nature-100: #EAF5F5;        /* Nature icon vessel fill on light */
  --uf-nature-50: #EEF5F3;         /* Mineral-Sage canvas (Section V Planetary Regeneration) */

  /* 4. SURFACES & ARCHIVAL PAPER */
  --uf-paper-pure: #FFFFFF;        /* Header logo bed, elevated cards, footer seal medallion */
  --uf-paper-ivory: #FAF7F0;       /* Primary warm ivory page canvas */
  --uf-paper-parchment: #F2ECE0;   /* Secondary warm parchment tonal band */

  /* 5. EDITORIAL INK */
  --uf-ink-primary: #0B192E;       /* Primary headings & body ink on light (16.46:1 on ivory) */
  --uf-ink-secondary: #3B495E;     /* Lead copy & card descriptors on light (8.53:1 on ivory) */
  --uf-ink-muted: #5B6779;         /* Metadata & captions on light (5.36:1 on ivory) */
  --uf-ink-dark-primary: #FAF7F0;  /* Primary ink on dark navy (16.22:1 on navy) */
  --uf-ink-dark-secondary: #C6D1E2;/* Body & footer ink on dark navy (11.26:1 on navy) */

  /* 6. STRUCTURAL BORDERS & HAIRLINES */
  --uf-border-light: #E3DAC9;                     /* 1px limestone hairline on light */
  --uf-border-strong: #CBBFA8;                    /* Architectural button border on light */
  --uf-border-gold-light: rgba(140, 88, 0, 0.35); /* Card hover gilded border on light */
  --uf-border-gold-dark: rgba(240, 184, 64, 0.24);/* 1px gilded divider on deep navy */
  --uf-border-gold-medallion: rgba(240, 184, 64, 0.40);
  --uf-border-nature-horizon: rgba(2, 147, 161, 0.25);

  /* 7. TYPOGRAPHY FAMILIES */
  --uf-font-serif: "Newsreader Variable", "Newsreader", Georgia, "Times New Roman", serif;
  --uf-font-sans: "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;

  /* 8. FLUID TYPE SCALE (375px → 1280px) */
  --uf-text-display-hero: clamp(2.375rem, 1.7rem + 2.88vw, 4rem);       /* 38px → 64px */
  --uf-text-display-page: clamp(2.125rem, 1.65rem + 2vw, 3.25rem);      /* 34px → 52px */
  --uf-text-h2: clamp(1.75rem, 1.42rem + 1.35vw, 2.5rem);               /* 28px → 40px */
  --uf-text-h3: clamp(1.375rem, 1.22rem + 0.66vw, 1.75rem);             /* 22px → 28px */
  --uf-text-card-title: clamp(1.1875rem, 1.13rem + 0.22vw, 1.3125rem);  /* 19px → 21px */
  --uf-text-lead: clamp(1.03125rem, 0.96rem + 0.28vw, 1.1875rem);       /* 16.5px → 19px */
  --uf-text-body: clamp(1rem, 0.985rem + 0.06vw, 1.03125rem);           /* 16px → 16.5px */
  --uf-text-body-sm: 0.90625rem;                                        /* 14.5px */
  --uf-text-eyebrow: clamp(0.71875rem, 0.705rem + 0.06vw, 0.75rem);     /* 11.5px → 12px */
  --uf-text-tagline: clamp(0.65625rem, 0.62rem + 0.16vw, 0.75rem);      /* 10.5px → 12px */
  --uf-text-button: 0.9375rem;                                          /* 15px */
  --uf-text-numeral-lg: clamp(2.5rem, 2.05rem + 1.8vw, 3.5rem);         /* 40px → 56px */
  --uf-text-numeral-card: clamp(1.25rem, 1.14rem + 0.44vw, 1.5rem);     /* 20px → 24px */

  /* 9. LINE HEIGHTS & TRACKING */
  --uf-leading-hero: 1.08;
  --uf-leading-display: 1.12;
  --uf-leading-h2: 1.18;
  --uf-leading-h3: 1.25;
  --uf-leading-card: 1.30;
  --uf-leading-lead: 1.62;
  --uf-leading-body: 1.68;
  --uf-tracking-display: -0.025em;
  --uf-tracking-heading: -0.015em;
  --uf-tracking-eyebrow: 0.18em;
  --uf-tracking-tagline: 0.26em;

  /* 10. SPACING & LAYOUT GEOMETRY (8px BASELINE) */
  --uf-space-1: 0.25rem;   /* 4px */
  --uf-space-2: 0.5rem;    /* 8px */
  --uf-space-3: 0.75rem;   /* 12px */
  --uf-space-4: 1rem;      /* 16px */
  --uf-space-5: 1.25rem;   /* 20px */
  --uf-space-6: 1.5rem;    /* 24px */
  --uf-space-8: 2rem;      /* 32px */
  --uf-space-10: 2.5rem;   /* 40px */
  --uf-space-12: 3rem;     /* 48px */
  --uf-space-16: 4rem;     /* 64px  — Mobile section padding */
  --uf-space-24: 6rem;     /* 96px  — Tablet section padding */
  --uf-space-28: 7rem;     /* 112px — Desktop standard section padding */
  --uf-space-32: 8rem;     /* 128px — Desktop flagship band (ANANTA) */

  --uf-container-max: 80rem;    /* 1280px */
  --uf-measure-prose: 42.5rem;  /* 680px (~65ch) */
  --uf-header-height: 5.5rem;   /* 88px desktop */
  --uf-header-scrolled: 4.25rem;/* 68px scrolled / mobile */

  /* 11. RADII */
  --uf-radius-sm: 4px;
  --uf-radius-btn: 6px;
  --uf-radius-card: 8px;
  --uf-radius-plate: 10px;
  --uf-radius-medallion: 12px;
  --uf-radius-pill: 9999px;

  /* 12. ELEVATION & SHADOWS (SUBTLE ARCHITECTURAL DEPTH) */
  --uf-shadow-header: 0 4px 20px rgba(2, 24, 65, 0.06);
  --uf-shadow-card-hover: 0 12px 28px rgba(2, 24, 65, 0.08);
  --uf-shadow-btn-navy: 0 8px 20px rgba(2, 24, 65, 0.18);
  --uf-shadow-btn-gold: 0 8px 24px rgba(230, 157, 15, 0.28);
  --uf-shadow-btn-arch: 0 4px 12px rgba(11, 25, 46, 0.07);
  --uf-shadow-medallion: 0 8px 24px rgba(2, 24, 65, 0.35);

  /* 13. MOTION TOKENS */
  --uf-dur-press: 80ms;
  --uf-dur-fast: 200ms;
  --uf-dur-micro: 220ms;
  --uf-dur-sweep: 280ms;
  --uf-dur-card-reveal: 480ms;
  --uf-dur-reveal: 520ms;
  --uf-dur-plate: 680ms;
  --uf-dur-draw: 720ms;
  --uf-dur-beacon: 2800ms;
  --uf-dur-resonance: 12000ms;

  --uf-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --uf-ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
  --uf-ease-ambient: cubic-bezier(0.45, 0, 0.55, 1);

  /* 14. Z-INDEX LAYERS */
  --uf-z-base: 0;
  --uf-z-sticky: 20;
  --uf-z-header: 40;
  --uf-z-drawer: 50;
  --uf-z-modal: 60;
}

/* ==========================================================================
   TAILWIND CSS V4 @theme MAPPING
   Using `@theme inline` binds Tailwind utilities directly to :root tokens
   ========================================================================== */
@theme inline {
  /* Colours */
  --color-navy-950: var(--uf-navy-950);
  --color-navy-900: var(--uf-navy-900);
  --color-navy-800: var(--uf-navy-800);
  --color-science-700: var(--uf-science-700);
  --color-science-300: var(--uf-science-300);
  --color-science-100: var(--uf-science-100);

  --color-gold-500: var(--uf-gold-500);
  --color-gold-400: var(--uf-gold-400);
  --color-gold-750: var(--uf-gold-750);
  --color-gold-100: var(--uf-gold-100);

  --color-nature-500: var(--uf-nature-500);
  --color-nature-700: var(--uf-nature-700);
  --color-nature-300: var(--uf-nature-300);
  --color-nature-100: var(--uf-nature-100);
  --color-nature-50: var(--uf-nature-50);

  --color-paper-pure: var(--uf-paper-pure);
  --color-paper-ivory: var(--uf-paper-ivory);
  --color-paper-parchment: var(--uf-paper-parchment);

  --color-ink-primary: var(--uf-ink-primary);
  --color-ink-secondary: var(--uf-ink-secondary);
  --color-ink-muted: var(--uf-ink-muted);
  --color-ink-dark-1: var(--uf-ink-dark-primary);
  --color-ink-dark-2: var(--uf-ink-dark-secondary);

  --color-border-light: var(--uf-border-light);
  --color-border-strong: var(--uf-border-strong);
  --color-border-gold-dark: var(--uf-border-gold-dark);

  /* Fonts */
  --font-serif: var(--uf-font-serif);
  --font-sans: var(--uf-font-sans);

  /* Type Scale */
  --text-display-hero: var(--uf-text-display-hero);
  --text-display-page: var(--uf-text-display-page);
  --text-section: var(--uf-text-h2);
  --text-subsection: var(--uf-text-h3);
  --text-card-title: var(--uf-text-card-title);
  --text-lead: var(--uf-text-lead);
  --text-body: var(--uf-text-body);
  --text-body-sm: var(--uf-text-body-sm);
  --text-eyebrow: var(--uf-text-eyebrow);
  --text-numeral-lg: var(--uf-text-numeral-lg);
  --text-numeral-card: var(--uf-text-numeral-card);

  /* Radii */
  --radius-btn: var(--uf-radius-btn);
  --radius-card: var(--uf-radius-card);
  --radius-plate: var(--uf-radius-plate);
  --radius-medallion: var(--uf-radius-medallion);

  /* Shadows */
  --shadow-header: var(--uf-shadow-header);
  --shadow-card-hover: var(--uf-shadow-card-hover);
  --shadow-btn-navy: var(--uf-shadow-btn-navy);
  --shadow-btn-gold: var(--uf-shadow-btn-gold);
  --shadow-medallion: var(--uf-shadow-medallion);

  /* Motion */
  --ease-institutional: var(--uf-ease-out);
  --ease-reveal: var(--uf-ease-reveal);
  --ease-ambient: var(--uf-ease-ambient);
}

/* ==========================================================================
   BASE EDITORIAL & SIGNATURE COMPONENT PRIMITIVES
   ========================================================================== */
@layer base {
  html {
    background-color: var(--uf-paper-ivory);
    color: var(--uf-ink-primary);
    font-family: var(--uf-font-sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  .numeral-editorial {
    font-family: var(--uf-font-serif);
    font-variant-numeric: tabular-nums lining-nums;
  }

  /* Untouched Official Logo Medallion for Dark Navy Surfaces */
  .seal-medallion {
    background-color: var(--uf-paper-pure);
    border: 1px solid var(--uf-border-gold-medallion);
    border-radius: var(--uf-radius-medallion);
    box-shadow: var(--uf-shadow-medallion);
    padding: 0.75rem;
  }
}

/* Signature Pillar Card Bottom Gold Light Sweep */
.pillar-card {
  position: relative;
  transition:
    transform var(--uf-dur-sweep) var(--uf-ease-out),
    box-shadow var(--uf-dur-sweep) var(--uf-ease-out),
    border-color var(--uf-dur-sweep) var(--uf-ease-out);
}

.pillar-card::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 2px;
  background-color: var(--uf-gold-500);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--uf-dur-sweep) var(--uf-ease-out);
}

.pillar-card:hover,
.pillar-card:focus-visible {
  transform: translateY(-3px);
  border-color: var(--uf-border-gold-light);
  box-shadow: var(--uf-shadow-card-hover);
}

.pillar-card:hover::after,
.pillar-card:focus-visible::after {
  transform: scaleX(1);
}

/* ANANTA Ambient Beacon (Active Only While Section VI Is Visible) */
@keyframes uf-beacon-breathe {
  0%, 100% { opacity: 0.40; }
  50% { opacity: 1; }
}

.ananta-beacon {
  animation: uf-beacon-breathe var(--uf-dur-beacon) var(--uf-ease-ambient) infinite;
  animation-play-state: paused;
}

.is-in-view .ananta-beacon {
  animation-play-state: running;
}
```

6. V1 REMOVALS & REPLACEMENTS
#### 6.1 Surgical Removals & Architectural Replacements

| v1 Element Rejected by Client | v2 Removal Action | v2 Replacement Architecture |
|---|---|---|
| Disclaimer strips, yellow/grey warning banners, and legalistic caveats across content pages | Deleted globally. Zero top/bottom disclaimer strips, zero bordered caveat callouts, zero apologetic "under construction" notes. | Replaced by dignified institutional integrity prose housed natively inside the /about editorial structure, a single quiet colophon sentence in the Footer, and calm scholarly "Scope of Inquiry" framing inside Research pages (exact wording specimens in §6.2). |
| Visible stock-photo credits & third-party photographer attributions | Deleted globally from DOM, <figcaption>, image overlays, and footer lists. All stock photos retired. | Replaced by 100% custom AI-generated editorial photography art-directed to Section 3's unified Look Bible and passed through the 8-gate QC rubric. Zero credits required anywhere. |
| Buried motto (relegated to footer or mid-page body text) | Removed from hidden/secondary-only treatment. | Elevated into three permanent institutional lockups: (1) Header Lockup directly beneath UDASINA FOUNDATION (Newsreader italic, #8C5800), (2) Hero Motto Lockup flanked by 32px #F0B840 light rules above H1, and (3) Footer Seal Lockup. |
| Sterile flat white/grey sections with clinical typography | Retired cold #F8FAFC / #E5E7EB SaaS-style flat bands and generic sans-only headings. | Replaced by Part 1's 7-section warm archival cadence (#021841 Hero → #FAF7F0 Ivory → #F2ECE0 Parchment → #FAF7F0 Ivory → #F2ECE0 Parchment → #EEF5F3 Mineral-Sage → #021841 ANANTA → #FAF7F0 Collaborate → #021841 Footer), anchored by Newsreader optical serif display and gold-as-light hairlines. |
| Bare arrow buttons (→) and generic flat pillar cards | Stripped all bare directional arrows and ungrouped 13-card orphan grids. | Replaced by meaningful Lucide icon + action-verb buttons (Part 1 §1.5) and flush zero-orphan interactive pillar cards with Science/Wisdom/Nature role accents, domain filtering, and 2px gold underline sweeps (Part 1 §2.4). |
| Apologetic "Coming Soon" ANANTA placeholder | Removed small muted badge/placeholder copy. | Replaced by Section VI's monumental Deep Navy Observatory Ledger (104 Episodes · 05 Levels · 12 Dialogues) with a restrained gold status beacon and launch-notification pathway (Part 1 §2.5). |

#### 6.2 Where Honesty Lives in v2 — Institutional Integrity Copy Architecture

Honesty is not weakened in v2 — it is elevated from a defensive disclaimer into an institutional ethic, matching how Broad Institute, HHMI, and Allen Institute state the boundaries of foundational research.

Primary Home — /about Page (Dedicated Subsection: "Scientific Rigour & Institutional Integrity"):

Styled identically to surrounding editorial prose (Newsreader H3 + Plus Jakarta Sans 16.5px on #FAF7F0 with a single calm 1px #E69D0F top rule — never a warning box or shaded alert panel).

Approved Tone Specimen:

Scientific Rigour & Institutional Integrity
Udasina Foundation is established as a long-horizon, independent research initiative. Our thirteen pillars articulate active domains of open inquiry — bridging classical Indian knowledge systems and contemporary scientific methodology through disciplined questioning, careful documentation, and transparent peer dialogue. All materials published on this platform are shared strictly for educational and scholarly discourse and do not represent clinical diagnoses, medical prescriptions, or validated therapeutic claims. Where programmes, dialogues, and research collaborations are in formative development, we state their stage plainly.

Research Programme Context — Section III (Research → Innovation) & Pillar Detail Pages (/research/[slug]):

Integrated naturally as the closing sentence of the introductory narrative or inside a clean Scope of Inquiry metadata column (no icons suggesting alerts/warnings).

Approved Tone Specimen:

Each research pillar reflects an ongoing framework of foundational inquiry and interdisciplinary dialogue; published notes document evolving methodologies and open questions rather than finalised clinical conclusions.

Sitewide Quiet Colophon — Institutional Footer (Columns 1–4, Part 1 §2.6):

Rendered in 13.5px #C6D1E2 directly beneath the untouched seal medallion and motto.

Approved Tone Specimen:

An independent interdisciplinary research initiative exploring life, consciousness, health, and planetary regeneration through open scientific inquiry and scholarly dialogue.

#### 6.3 What v2 Explicitly KEEPS From v1

The redesign rebuilds visual identity, warmth, imagery, and editorial hierarchy while strictly preserving v1's proven architectural and governance foundations:

19-Page Information Architecture & URL Continuity: All 19 static Astro routes (Home, About/Vision, Research Overview, 13 individual Research Pillar pages, Initiatives / Health / Planetary / Innovation, ANANTA, Collaborate / Contact) remain intact with preserved canonical slugs and internal link structure.

Technical, Performance & Security Posture: Pure static Astro + Tailwind compilation (zero unnecessary client frameworks, zero runtime third-party trackers, strict CSP / security headers, clean semantic HTML5 landmarks, OpenGraph & structured metadata, zero secrets in code/repo), now targeting Lighthouse ≥ 95 across all four categories on mobile and desktop.

Strict Logo Governance: udasina-foundation-logo.jpg remains 100% untouched — never redrawn, vector-traced, recoloured, or stripped of "For a Healthier Planet" — seamlessly housed on #FFFFFF in the header and inside the framed white Institutional Seal Medallion on #021841 dark navy surfaces.

Zero-Fabrication Honesty Standard: No invented statistics, no unverified institutional partnerships, no fabricated publications or research outcomes, no artificial speaker lists or launch dates for ANANTA — every numeral on the site (13 Research Pillars, 104 Episodes, 05 Levels, 12 Dialogues) is strictly client-verified.

End of Part 2 — Udasina Foundation Website Redesign v2 Design-Direction Document Complete.

## Benchmark Addendum (Design Researcher & Trend Analyst Gem)

Benchmark References

Verification note: URLs below are live-verified. Pattern notes draw from published institutional brand guidelines (Notre Dame, Templeton, The Met) and a November 2026 live DOM audit (Nobel Prize); real-time Lighthouse scores for these external sites were not directly measured.

| Reference | URL | Adopt | Avoid |
|---|---|---|---|
| University of Notre Dame | https://www.nd.edu/ | 1. Exact palette cadence & gold contrast split: Deep navy (#0C2340) paired with warm off-white paper (#F8F4EC / #EFE9D9), bright/metallic gold (#D39F10 / #AE9142), and restrained green accents (#0A843D), plus a dedicated darker gold (#8C7535) for accessible contrast. 2. Mobile header & favicon discipline: Replaces the full crest with a compact horizontal wordmark below 768px to preserve hero height; uses a gold monogram favicon legible in both light and dark browser chrome. 3. Institutional voice: Frames heritage and science as unified inquiry ("faith and inquiry are never at odds") with classic serif display (Adobe Garamond Premier) + neutral sans UI (Galaxie Polaris). | 1. All-gold marks or text on light grounds: ND's own standards ban all-gold marks for WCAG 2.1 AA failures. 2. Vanity stat ribbons & heavy assets: "By the numbers" ranking callouts and multi-megabyte PDFs (5.7MB) bloat mobile pages and invite unearned-metric clutter. |
| John Templeton Foundation | https://www.templeton.org/ | 1. Gold-as-light editorial framing: Uses light as a visual metaphor for discovery and inquiry alongside midnight blue, turquoise, and thin (1pt) geometric strokes with subtle gold fills. 2. Large-type serif inquiry moments: Short, high-impact serif headlines (Noe Display Bold) paired with introspective, non-generic high-resolution photography and clean sans metadata (Proxima Nova). 3. Domain tone: Bridges life sciences, consciousness, and philosophical/spiritual traditions with intellectual rigor and humility rather than mystical clichés. | 1. Autoplay hero video & blur-reveal JS: Homepage <video> hero and scripted blur-to-crisp effects hurt mobile LCP and Lighthouse ≥95. 2. Disclaimer strips & photo overlays: Inline editorial disclaimers ("has no relationship to grantmaking decisions") weaken institutional poise, and decorative light-burst graphics laid across photos cheapen editorial photography. 3. Three-font stack: Splitting display, UI, and body across three type families adds unnecessary font weight. |
| The Nobel Prize | https://www.nobelprize.org/ | 1. Editorial grid & restraint: Disciplined 4px spacing base, generous whitespace, and a tight serif/sans pair (Alfred Serif + Alfred Sans) that lets scholarly work carry credibility without marketing hype. 2. Heritage gold restraint: Warm gold tones (#CEA152 / #8E6518) act strictly as prestige accents and dividers against crisp light surfaces and dark ink—never as loud retail fills. 3. Documentary imagery framing: Calm, orderly editorial layouts where photography illustrates real inquiry rather than stock metaphors. | 1. Gold-on-light WCAG failures: A November 2026 live browser audit flagged 2 WCAG AA text/background contrast failures—a recurring risk with warm gold typography on light paper. 2. Caption clutter & gamified widgets: Heavy inline photo-credit lines (Photo: … ©) and homepage trivia/quiz modules break contemplative editorial flow. |
| The Metropolitan Museum of Art | https://www.metmuseum.org/ | 1. Editorial rule dividers: Pairs a two-font system (The Met Serif + The Met Sans) with subtle traditional printer's rules to separate distinct themes cleanly on long-form pages. 2. Classical-modern visual bridge: Unifies ancient artifact/heritage gravitas with modern typographic clarity so the site feels alive rather than archival-dusty. 3. Full-bleed curatorial photography: High-craft visual framing lets imagery establish warmth and stature without decorative chrome. | 1. Retail & ticketing nav overload: Multi-tier visitor utility chrome (tickets, hours, shop, date-night promos) crowds the top viewport. 2. High-arousal primary accent: Cochineal red fits an art museum's vitality, not Udasina's contemplative science-and-wisdom register—adopt the rule-and-type system, not the hue. |

Udasina Foundation v2: Priority Adopt / Avoid Playbook

Adopt (High Priority)

Enforce strict surface-to-gold contrast rules (from Notre Dame & Nobel): Use luminous gold (#E69D0F / #F0B840) only on deep navy (#021841) fields, hairline rules, and iconography; on warm ivory paper (#FAF7F0), keep all text in #021841 or deep ink and darken gold rules/accents to a WCAG AA-safe amber/ochre token so you avoid Nobel's contrast failures.

Anchor the hero with a static editorial frame + Newsreader motto (from Templeton & The Met): Pair one fast-loading, photorealistic AVIF/WebP hero image (zero <video>, zero decorative burst overlays) with the motto "Ancient Wisdom • Modern Sciences" set cleanly above or alongside a crisp Newsreader H1, separated by a thin 1px gold rule.

Alternate #021841 navy and #FAF7F0 ivory bands with teal-green domain cues (from Notre Dame & Templeton): Use #021841 for institutional anchoring (hero, flagship research statements, footer), #FAF7F0 for long-form editorial reading, and teal-green sparingly to code life-sciences/ecology pillars without competing with gold.

Lock a disciplined 2-font, mobile-first system (from The Met & Notre Dame): Restrict typography strictly to Newsreader (display headlines, pullquotes, motto) and Plus Jakarta Sans (nav, body, labels) on a 4px Tailwind spacing scale; compact the mobile header below 768px and ship a gold-accented favicon visible in both light and dark browser modes.

Avoid (Non-Negotiable)

No disclaimer strips or invented metrics (contra Templeton & Notre Dame): Never add legalistic caveat banners or fabricated "By the numbers" stat bars; build credibility through precise, unhurried Newsreader/Jakarta institutional prose and clear research pillars.

No Lighthouse killers (contra Templeton & Notre Dame): Zero autoplay hero video, zero JS blur-reveal scripts, zero third font family, and zero unoptimized multi-MB asset embeds—keep the Astro + Tailwind output static-first to clear Lighthouse ≥95 on mobile.

No photo credit clutter or decorative chrome (contra Nobel & Templeton): Omit inline photographer/stock attribution lines and artificial light-flare overlays so bespoke editorial imagery breathes cleanly inside 1px gold-ruled layouts.

---

## Build integration notes (buildbold)

- **Stage 2 sequence for Devin:** drop in the §5 token block (`src/styles/global.css`) → rebuild header lockup + hero per §2.1–2.2 → 7-section cadence per §2.3 → pillar cards + filter per §2.4 → ANANTA ledger per §2.5 → footer per §2.6 → motion per §4 (reduced-motion contract mandatory) → imagery per the reconciliation table above (regenerate hero 4:5 + integrative-health 4:5 first, 8-gate QC each) → Design QA re-check vs Broad/HHMI/Allen + the benchmark addendum's adopt/avoid list → preview to Anurag before Sarika sees anything.
- **Honesty copy:** use §6.2's specimens as the tone ceiling — About integrity subsection, Section III closing line, footer colophon. No disclaimer strips anywhere; the two Stage 1 open calls (ANANTA slate wording, top-bar "For a Healthier Planet") still await Anurag's confirm and should be settled inside Stage 2.
- **Keep from v1/Stage 1:** 19-page IA and slugs, SEO table implementation, security headers/CSP, Web3Forms honesty (enquiries closed until a key exists — §2.5's "Receive Launch Updates" CTA must not fake a working form; link it to the ANANTA page's honest state until the form is live), Lighthouse ≥95.
- **Watch items:** gold-on-light contrast discipline (burnished #8C5800 only for text on light; luminous golds on navy only); ANANTA naming collision in search (Grok pack: use "ANANTA by Udasina Foundation" for the channel); hero mobile fold budget (motto + H1 + subline + both CTAs above the fold at 844px).
