# Udasina Foundation — Design Direction (Gemini)

- **Purpose:** Complete visual design direction for udasinafoundation.org (Phase 1: Home, About, Research Pillars index + 13 pillar pages, ANANTA coming-soon, Get Involved, Contact). This document is the design source of truth for the Devin build; content copy lives in `content-pack-chatgpt.md`, market/benchmark research in `trends-pack-grok.md`, scope in `udasina-build-plan-2026-12-05.md`.
- **Produced by:** Gemini (Deeper analysis — 4 Neon, thinking High — the highest settings offered), signed in as si.anuragtyagi@gmail.com (Pro), 5 Dec 2026, with the foundation logo attached as the visual reference. Conversation: https://gemini.google.com/u/1/app/b8fd38295a924190 — Gemini errored on the single-shot brief, so the document was recovered in 4 parts at the same settings, each part carrying the full brief and premium clauses.
- **Logo rule (absolute):** the client logo (`udasina-foundation-logo.jpg`) is used exactly as provided — never regenerated, redrawn, recoloured, inverted, or background-stripped. Dark-background placement only via the Archival Seal Plate defined in Section 1.

## Logo colour anchors (sampled from the artwork)

Pixel sampling of the logo file (hue-family medians) gives the seal's literal colours: **navy #021841** (range #000E2D–#00568F), **gold #E69D0F** (range #CF8C09–#FDD17A), **teal #0293A1** (range #08647B–#0AC8D6). Gemini's UI tokens below are contrast-calibrated derivatives of these families, not raw samples — necessarily so: the literal teal #0293A1 reaches only 3.69:1 on white (fails WCAG AA for text), while the calibrated Biosphere Teal #0B727B reaches 5.66:1. Institutional Navy #0D2847 is a slightly lifted working navy derived from the seal's blue range; Abyssal Navy #07172B anchors dark bands.

## Verification (buildbold, 5 Dec 2026)

- **Contrast:** all 20 ratios in Gemini's WCAG matrix were recomputed independently — every value matches exactly, including Heritage Gold's 2.47:1 failure on white (hence the Antique Ochre text token).
- **References:** Royal Institution (rigb.org) and Max Planck Society (mpg.de) spot-checked live; the remaining five (Santa Fe Institute, Wellcome, IAS, ETH Zurich, Allen Institute) are the institutions' official domains.
- **Fonts & icons:** Newsreader (variable optical-size) and IBM Plex Sans are real Google Fonts families with the stated weights; `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans` exist for self-hosting. All named Lucide icons (AudioWaveform, Flower2, FlaskConical, HeartPulse, RefreshCcw, CircleAlert, CircleCheck, etc.) exist in current Lucide.
- **Convergence with the Grok trends pack:** independent agreement on Newsreader as display serif, navy/gold/teal colour roles, a 4-cluster pillar taxonomy, and honest ANANTA coming-soon treatment. One divergence: Grok suggested Inter as the sans; this direction uses IBM Plex Sans — its native tabular numerals and research-institution character make it the stronger choice for data-bearing institutional UI. Build follows this document.
- **Premium bar:** imagery must be premium photorealistic editorial-grade; any AI-generated visual must pass all 8 QC gates in Section 6(b) or be regenerated/replaced. No exceptions for launch pressure.

---

## 1. Colour Palette & Logo Governance

### Institutional Colour System

Every colour token is sampled directly from the Udasina Foundation seal and calibrated to maintain strict WCAG 2.1 AA contrast across light archival layouts and deep dark editorial bands.

| Token Name | Hex | Role | Usage Rules & Surface Proportions | Logo-Derived Rationale |
|---|---|---|---|---|
| Institutional Navy | #0D2847 | Primary Brand / Headings / Primary CTAs | 15–20% of layout. Primary headings (Hero–H4), primary button fills, active navigation states, and key data callouts. May not be used as full-bleed dark-section backgrounds when adjacent to Deep Navy without a hairline divider. | Sampled directly from the seal's arched "UDASINA FOUNDATION™" wordmark, lower inner ring, and "For a Healthier Planet" serif tagline—signalling academic rigour and institutional authority. |
| Abyssal Navy | #07172B | Deep Navy / Dark Sections & Footer | 10–15% of layout. Full-bleed dark editorial bands (mission statements, flagship research spotlights, global footer). Never used for long-form body text on light pages or as pure #000000 black. | Pulled from the deepest indigo shadow troughs of the logo's outer orbital underside; anchors dark sections with maritime depth rather than flat consumer black. |
| Heritage Gold | #D49B27 | Primary Gold Accent (Dark Surfaces & Rules) | 3–5% of layout. Horizontal 1px–2px accent rules, active tab indicators, pull-quote borders, and eyebrows/icons on #07172B or #0D2847 surfaces. Never used for body or small text on white/light backgrounds (fails WCAG AA at 2.47:1). | Sampled from the luminous mid-tone of the double outer seal rings, vertical orbital band, Om glyph, and lotus petals—representing classical inquiry and enduring heritage. |
| Antique Ochre | #8A5E08 | Accessible Gold Text (Light Surfaces) | 1–3% of layout. Gold-toned eyebrows, italic serif display highlights, and metadata tags on #FFFFFF and #F7F8FA. Never used as a large background fill or button fill. | Derived from the burnished bronze shadow at the base of the logo's central nucleus sphere and lotus petals; delivers heritage warmth at full WCAG AA legibility on white. |
| Biosphere Teal | #0B727B | Primary Teal Accent (Light Surfaces & Links) | 3–5% of layout. Inline hyperlinks, secondary CTA fills (with #FFFFFF text), research-domain badges, data-visualisation series, and focus rings on light backgrounds. Never used for text on #0D2847 or #07172B. | Extracted from the saturated mid-body of the seal's upper inner ring and intersecting orbital ribbon—anchoring life sciences and ecology without drifting into neon wellness cyan. |
| Luminous Teal | #2FB6BF | Dark-Surface Teal Accent | 1–2% of layout. Hyperlinks, eyebrows, active icons, and chart highlights strictly on #07172B and #0D2847 dark sections. Never used for text on white or #F7F8FA surfaces. | Sampled from the illuminated cyan-teal outer curve of the upper-left orbital loop and infinity glyph; preserves the seal's living-systems chromatic note on dark navy. |
| Alabaster Ground | #F7F8FA | Page Background (Primary Neutral) | 50–60% of layout. Default `<body>` canvas and alternating research-section bands. Avoids clinical starkness while keeping cold navy tint harmony. | A whisper-cool neutral calibrated against the pure white ground of the seal so white cards and header bars separate cleanly without yellow parchment clichés. |
| Pure White | #FFFFFF | Elevated Surface & Header Ground | 15–20% of layout. Primary navigation bar (allowing seamless seal integration), publication cards, modals, data tables, and primary text on dark navy sections. | Directly matches the native #FFFFFF substrate of the original logo artwork, preventing boxed edges in mastheads and institutional lockups. |
| Slate Hairline | #D8E0E8 | Structural Borders & Dividers | <2% of layout. 1px card outlines, table gridlines, section dividers, and input borders on light surfaces. On dark navy sections, pair exclusively with #1E3A5A (rgba(255, 255, 255, 0.14)). | A navy-desaturated architectural grey that introduces Swiss editorial grid discipline without visual clutter. |
| Ink Slate | #1B2A3B | Primary Body Copy | Core reading ink. All body paragraphs, publication abstracts, list items, and form input text on light backgrounds. Never used for large Hero headlines (reserve #0D2847). | Softens contrast fatigue compared to #000000 while maintaining exact chromatic kinship with the seal's navy lettering. |
| Archive Slate | #526375 | Muted Text (Light Surfaces) | Secondary metadata. Dates, author affiliations, figure captions, breadcrumbs, and footnotes on #FFFFFF and #F7F8FA. On dark navy sections, substitute Silver Mist (#B6C4D4). | Echoes the desaturated mid-navy value of fine printed journal captions, establishing quiet typographic hierarchy. |
| Silver Mist | #B6C4D4 | Muted Text (Dark Surfaces) | Dark-surface counterpart to Archive Slate: secondary copy, captions, and footnotes on #07172B and #0D2847. Never used as text on light surfaces. | Derived from the pale silver-blue highlight along the seal's upper orbital edge; keeps dark-band metadata legible at AAA contrast. |

#### Gradient Rules (Atom-Spectrum Restraint)

The logo's centrepiece features a continuous orbital transition from deep blue through luminous teal to burnished gold. On the web, overuse of multi-stop gradients immediately degrades institutional credibility into tech-startup or wellness aesthetics.

**Approved Gradient Specification (`--grad-orbital`):** `linear-gradient(90deg, #0D2847 0%, #0B727B 42%, #2FB6BF 62%, #D49B27 100%)`

**Where `--grad-orbital` May Appear (Maximum 1 instance per viewport):**
- **Architectural Hairline Accent:** A 2px top-edge institutional accent bar above the footer or crowning a flagship report card.
- **Section Rule / Progress Indicator:** A 2px reading-progress bar on long-form research essays or a 3px short divider (64px wide) beneath a Hero eyebrow.
- **Data Visualisation / Scientific Diagram Strokes:** Continuous spectrum scales or SVG orbital pathway graphics (stroke width 1px–2px only, never filled blobs).

**Where Flat Colour Is Mandatory:**
- All page and section backgrounds (zero radial glows, zero mesh gradients, zero translucent purple/teal hero washes).
- All buttons, form inputs, navigation bars, cards, and modal surfaces.
- All typography (no gradient-clipped headline text).
- All iconography (flat single-token strokes only).

#### Verified WCAG 2.1 AA Contrast Matrix

All primary text-on-surface combinations exceed WCAG 2.1 AA (4.5:1 minimum for normal text, 3.0:1 for large text/UI components), with core reading pairs achieving AAA (≥7.0:1).

| Foreground Token | Background Token | Contrast Ratio | WCAG 2.1 Rating | Approved Application |
|---|---|---|---|---|
| Pure White (#FFFFFF) | Abyssal Navy (#07172B) | 18.00:1 | AAA | Dark-section Hero/H1–H3, body copy, footer links |
| Institutional Navy (#0D2847) | Pure White (#FFFFFF) | 14.88:1 | AAA | Primary headings, card titles, active nav links |
| Ink Slate (#1B2A3B) | Pure White (#FFFFFF) | 14.57:1 | AAA | Publication abstracts, card copy, table cells |
| Institutional Navy (#0D2847) | Alabaster Ground (#F7F8FA) | 14.00:1 | AAA | Page titles and section headers on default canvas |
| Ink Slate (#1B2A3B) | Alabaster Ground (#F7F8FA) | 13.71:1 | AAA | Long-form body prose on page canvas |
| Pure White (#FFFFFF) | Institutional Navy (#0D2847) | 14.88:1 | AAA | Primary CTA buttons, dark feature cards |
| Silver Mist (#B6C4D4) | Abyssal Navy (#07172B) | 10.15:1 | AAA | Muted captions, footnotes, and secondary copy on dark |
| Silver Mist (#B6C4D4) | Institutional Navy (#0D2847) | 8.38:1 | AAA | Secondary metadata inside navy feature panels |
| Luminous Teal (#2FB6BF) | Abyssal Navy (#07172B) | 7.34:1 | AAA | Eyebrows, links, and active indicators on dark bands |
| Heritage Gold (#D49B27) | Abyssal Navy (#07172B) | 7.30:1 | AAA | Eyebrows, italic display accents, and citations on dark |
| Archive Slate (#526375) | Pure White (#FFFFFF) | 6.18:1 | AA | Card metadata, author affiliations, timestamps |
| Luminous Teal (#2FB6BF) | Institutional Navy (#0D2847) | 6.07:1 | AA | Interactive links and highlights inside navy cards |
| Heritage Gold (#D49B27) | Institutional Navy (#0D2847) | 6.03:1 | AA | Accent eyebrows and icons on primary navy surfaces |
| Archive Slate (#526375) | Alabaster Ground (#F7F8FA) | 5.81:1 | AA | Breadcrumbs, captions, and muted labels on canvas |
| Antique Ochre (#8A5E08) | Pure White (#FFFFFF) | 5.70:1 | AA | Gold-toned eyebrows and italic serif emphasis on cards |
| Biosphere Teal (#0B727B) | Pure White (#FFFFFF) | 5.66:1 | AA | Inline links, secondary CTA fills (with #FFFFFF text) |
| Antique Ochre (#8A5E08) | Alabaster Ground (#F7F8FA) | 5.36:1 | AA | Section kickers and discipline labels on page canvas |
| Biosphere Teal (#0B727B) | Alabaster Ground (#F7F8FA) | 5.33:1 | AA | Inline links and interactive text links on page canvas |

#### Logo Governance & Asset Protection Rules

The provided Udasina Foundation seal (double gold ring, navy curved typography, orbital atom centre, Om, infinity, lotus, and italic "For a Healthier Planet" tagline on white) is a protected institutional mark. It must never be regenerated, redrawn, recoloured, inverted, outlined, skewed, or altered via CSS filters or automatic background-removal tools.

**Clear Space:** Maintain an unobstructed exclusion zone equal to 0.25 × D on all four sides (where D = diameter of the outer gold ring), with a strict digital floor of 16px on mobile and 24px on desktop. No text, navigation items, dividing lines, or container edges may enter this buffer.

**Minimum Display Sizes:**
- **Standalone Full Lockup (seal + tagline read directly):** minimum 104px height on desktop and 88px height on mobile (28mm width in print/PDF exports). Below 88px, the curved "ANCIENT WISDOM • MODERN SCIENCE" arc and bottom italic serif lose optical clarity.
- **Compact Navigation Bar Lockup:** In the fixed top bar (76px desktop / 64px mobile height on a #FFFFFF surface), render the unmodified logo at 60px desktop / 52px mobile height only when paired immediately to its right (12px gap + 1px #D8E0E8 vertical divider) with the HTML institutional wordmark (UDASINA FOUNDATION in IBM Plex Sans 600), ensuring both visual legibility and semantic accessibility without altering the artwork. Never render below 52px height in UI.

**Placement on Navy / Dark Backgrounds (#07172B, #0D2847):**
- Never apply `mix-blend-mode`, `filter: invert()`, soft outer glows, or raw clipping masks to force transparency.
- Place the unmodified logo inside an **Archival Seal Plate**: a pure #FFFFFF rectangular plaque (border-radius: 12px, internal padding 16px mobile / 20px desktop) framed by a 1px solid rgba(212, 155, 39, 0.40) Heritage Gold hairline border and a subtle 0 8px 24px rgba(0, 0, 0, 0.22) elevation shadow. This presents the mark with the formality of a university crest plate on dark linen rather than an unintegrated white cutout.
- In the main site header, keep the navigation bar #FFFFFF so the logo sits flush with zero bounding container.

**Favicon & App-Icon Direction (Non-Destructive Framing Only):**
- **High-Resolution App Icons (180×180 Apple Touch Icon, 192×192 & 512×512 PWA):** Frame the complete unmodified circular seal centred on a #FFFFFF square canvas with 8% outer margin (border-radius: 0 in the source PNG so iOS/Android apply native squircle masking cleanly).
- **Browser Tab Favicons (32×32, 48×48, and 16×16 .ico / .png):** Because the full lockup including the bottom tagline becomes unreadable at 16px, generate the favicon purely by framing/cropping tightly to the outer circular gold seal boundary (leaving out only the whitespace and tagline below the ring via viewport framing—zero pixel redrawing or recolouring) centred inside a #FFFFFF circular mask (border-radius: 50% via an SVG wrapper embedding the original raster crop). At 16px–32px, the double gold ring encircling the teal-and-gold orbital centre remains a distinct, uncorrupted colour signature in crowded browser tabs.

## 2. Typography & Iconography System

### Google Fonts Pairing & Loaded Weights

To echo the logo's dialogue between classical scholarship ("For a Healthier Planet" in high-contrast italic serif) and modern scientific precision ("UDASINA FOUNDATION" in wide-set geometric sans), the site pairs a contemporary editorial optical serif with an institutional technical sans-serif:

**Display & Editorial Serif — Newsreader (Google Fonts variable optical family `opsz,wght`)**
- **Loaded Weights:** 400 (Regular), 500 (Medium), 600 (SemiBold), 400 Italic, 500 Italic.
- **Rationale:** Designed specifically for serious international publications and long-form research, Newsreader shares the refined wedge serifs, crisp contrast, and classical italic cadence of the logo's tagline while keeping optical sharpness from 60px hero statements down to 20px pull-quotes.

**Body, UI & Metadata Sans — IBM Plex Sans (Google Fonts)**
- **Loaded Weights:** 400 (Regular), 500 (Medium), 600 (SemiBold), 400 Italic.
- **Rationale:** Engineered for research, science, and engineering institutions. Its open counters and balanced proportions directly mirror the uppercase sans lettering inside the seal, and its native tabular-nums (`font-variant-numeric: tabular-nums`) keep annual metrics, grant figures, and publication years rigorously aligned.

**Astro / Tailwind Loading Rule:** Self-host via `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans` (or load via Google Fonts `display=swap` with `<link rel="preconnect">`) to guarantee zero layout shift (CLS < 0.02) on static builds.

### Responsive Type Scale

Desktop breakpoints apply at ≥1024px (`lg:`); mobile values apply from 375px–767px (with smooth linear `clamp()` interpolation across 768px–1023px for Hero–H2). Body copy is strictly constrained to `max-width: 65ch` (~680px) for optimal scholarly reading rhythm.

| Style Token | Font Family & Weight | Desktop Size (≥1024px) | Desktop Line-Height | Mobile Size (<768px) | Mobile Line-Height | Letter-Spacing | Case & Styling |
|---|---|---|---|---|---|---|---|
| Hero Display | Newsreader 400 | 60px (3.75rem) | 1.08 (65px) | 38px (2.375rem) | 1.12 (43px) | -0.025em (D) / -0.02em (M) | Sentence case; optional 1–3 word italic accent |
| H1 (Page Title) | Newsreader 400 | 48px (3rem) | 1.12 (54px) | 32px (2rem) | 1.16 (37px) | -0.02em (D) / -0.015em (M) | Sentence case; #0D2847 (light) / #FFFFFF (dark) |
| H2 (Section Heading) | Newsreader 500 | 36px (2.25rem) | 1.18 (42px) | 26px (1.625rem) | 1.22 (32px) | -0.015em (D) / -0.01em (M) | Sentence case |
| H3 (Card / Sub-section) | Newsreader 500 | 24px (1.5rem) | 1.28 (31px) | 20px (1.25rem) | 1.30 (26px) | -0.01em (D) / -0.005em (M) | Sentence case |
| H4 (Pillar / UI Group) | IBM Plex Sans 600 | 18px (1.125rem) | 1.35 (24px) | 16px (1rem) | 1.38 (22px) | -0.005em (D) / 0em (M) | Sentence case; distinguishes structured labels from prose |
| Body (Primary Prose) | IBM Plex Sans 400 | 17px (1.0625rem) | 1.65 (28px) | 16px (1rem) | 1.62 (26px) | 0em | Sentence case; #1B2A3B (light) / #F7F8FA (dark) |
| Small (Meta / Caption) | IBM Plex Sans 400 / 500 | 14px (0.875rem) | 1.50 (21px) | 13px (0.8125rem) | 1.48 (19px) | +0.005em | tabular-nums enabled for dates, DOIs, and citations |
| Eyebrow / Label | IBM Plex Sans 600 | 12px (0.75rem) | 1.33 (16px) | 11px (0.6875rem) | 1.36 (15px) | +0.14em (D) / +0.12em (M) | UPPERCASE; e.g., SCIENCE • CONSCIOUSNESS • LIFE • NATURE |

### Italic Serif Accent Rules

Echoing the seal's "For a Healthier Planet" signature, Newsreader 400 Italic is treated as an intentional editorial flourish—never as generic emphasis.

**Permitted Applications (Strictly 4 Contexts):**
1. **Headline Counterpoint:** Highlighting 1 to 3 key words inside a Hero or H1/H2 display line to create intellectual tension (e.g., Awaken *Within.* Transform the *World.* or Ancient *Wisdom,* Modern *Science*), optionally tinted #8A5E08 on light surfaces or #D49B27 on dark navy.
2. **Institutional Tagline Signature:** Setting "For a Healthier Planet" standalone at 20px–22px in the footer colophon, symposium headers, and downloadable report covers.
3. **Pull-Quotes & Keynote Epigraphs:** Short statements (≤35 words) from principal investigators or foundational texts set at 22px (1.45 line-height) with a 2px #D49B27 left border and 20px left padding.
4. **Scholarly Inline Convention:** Book/journal titles, Latin biological taxonomy, and classical Sanskrit philosophical terms inside research abstracts (matched to body x-height).

**Prohibited Applications:** Never apply italic serif to buttons, navigation links, eyebrows, form controls, numeric statistics, or multi-sentence body paragraphs (>3 lines).

### Button Iconography & Interaction Standard

**Icon System:** Lucide Icons (`lucide-astro` / inline SVGs)—clean, geometric monoline icons with `stroke-linecap="round"` and `stroke-linejoin="round"`, matching the architectural precision of IBM Plex Sans.

**Exact Dimensions & Stroke Weights:**
- **Primary & Secondary Buttons** (15px IBM Plex Sans 500, 44px minimum tap height, 20px horizontal padding, 6px border-radius): **18px × 18px icon at 1.75px stroke weight** (`stroke-width="1.75"`), positioned leading (left) of the text label with an 8px gap.
- **Compact / Utility Buttons** (14px IBM Plex Sans 500, 36px height, 14px horizontal padding): **16px × 16px icon at 1.75px stroke weight**, 6px gap.
- **Feature / Pillar Icons** (non-button editorial markers on cards): **24px × 24px at 1.5px stroke weight** for refined scientific hairline precision.

**Mandatory Icon + Label Governance:** Every interactive button must pair a meaningful semantic icon with a concise text label—for example: BookOpen + "Read Publications", Download + "Download Report (PDF)", Compass + "Explore Programmes", Calendar + "Upcoming Symposia", Users + "Meet the Fellows", Mail + "Contact Secretariat".

**Strictly Forbidden:** Bare directional arrows (→, ↗, ArrowRight, ArrowUpRight, ChevronRight) used as the button icon or trailing decoration, and icon-only buttons anywhere on the site (navigation drawers, search controls, modal close buttons, and share actions must always display a visible text label alongside their semantic icon, e.g., Search + "Search", Menu + "Menu", X + "Close").


## 3. Homepage Layout Architecture

### Global Grid, Spacing Rhythm & Light/Dark Cadence

**Container & Grid:** `max-width: 1320px` centred container; horizontal page margins 40px desktop (≥1280px), 32px tablet (768px–1279px), 20px mobile (<768px).
- **Desktop (≥1024px):** 12-column CSS Grid, 32px column gap (`gap-x-8`), 32px default row gap.
- **Tablet (768px–1023px):** 8-column CSS Grid, 24px column gap (`gap-x-6`).
- **Mobile (<768px):** 4-column CSS Grid, 16px column gap (`gap-x-4`), single-column stacking for editorial modules.

**Vertical Section Rhythm:**
- **Standard Editorial Sections (I, II, IV, V, VII):** 112px top/bottom padding desktop, 80px tablet, 60px mobile.
- **Monumental Dark Feature Bands (III, VI):** 128px top/bottom padding desktop, 88px tablet, 64px mobile.
- **Hero:** 72px top / 96px bottom desktop (40px top / 56px bottom mobile) below the sticky header so the primary headline, thesis, and CTAs sit cleanly above the fold on 1440×900 and 1280×800 viewports.

**Motion Standard (Astro + Tailwind):** Pure CSS transitions (200ms cubic-bezier(0.22, 1, 0.36, 1)) for hover elevation, border tinting, and hairline reveals; one lightweight IntersectionObserver script (<1.5 KB) for subtle 12px upward opacity fade-ins (450ms) on section entry, fully disabled under `@media (prefers-reduced-motion: reduce)`.

| Page Band | Background Token | Hex | Hairline / Boundary Treatment | Visual Role in Page Cadence |
|---|---|---|---|---|
| Header Frame | Pure White (+ 32px Abyssal utility strip) | #FFFFFF / #07172B | 1px #D8E0E8 bottom border | Seamless flush seal integration |
| Hero | Alabaster Ground | #F7F8FA | 1px #D8E0E8 bottom rule | High-clarity architectural opening |
| Section I — Understanding Life | Pure White | #FFFFFF | 1px #D8E0E8 bottom rule | Archival manifesto & guiding philosophy |
| Section II — 13 Research Pillars | Alabaster Ground | #F7F8FA | Seamless transition into Dark Band 1 | Structured #FFFFFF card catalogue |
| Section III — Research to Innovation | Abyssal Navy (Dark Band 1) | #07172B | Top 2px --grad-orbital hairline rule | Monumental shift for translational impact |
| Section IV — Human Health | Pure White | #FFFFFF | 1px #D8E0E8 bottom rule | Calm clinical-humanistic editorial reset |
| Section V — Planetary Regeneration | Alabaster Ground (+ #0D2847 panel) | #F7F8FA | Clean flush seam into Dark Band 2 | Grounded ecological field showcase |
| Section VI — ANANTA | Abyssal Navy (Dark Band 2) | #07172B | 1px #1E3A5A internal dividers | Broadcast-grade dark studio showcase |
| Section VII — Collaborate With Us | Pure White | #FFFFFF | Top/bottom clean architectural margins | Frictionless institutional pathways |
| Footer Frame | Abyssal Navy | #07172B | Top 2px --grad-orbital hairline rule | Formal colophon + Archival Seal Plate |

### Header & Navigation Frame

A two-tier institutional masthead keeps all 8 navigation items uncrowded across desktop viewports while protecting the unmodified white-ground seal.

- **Top Institutional Strip (32px height desktop, hidden on <1024px):** #07172B Abyssal Navy background. Left: ANCIENT WISDOM • MODERN SCIENCE in IBM Plex Sans 600, 11px, +0.14em tracking, #B6C4D4. Right: "For a Healthier Planet" in Newsreader 400 Italic, 13px, #D49B27.
- **Primary Navigation Bar (76px desktop / 64px mobile, `position: sticky; top: 0; z-index: 40`):** #FFFFFF Pure White surface with a 1px solid #D8E0E8 bottom border (gains 0 4px 16px rgba(7, 23, 43, 0.06) shadow on scroll).
- **Left Lockup:** Unmodified Udasina Foundation seal at 60px height desktop (52px mobile) sitting flush on #FFFFFF, 12px gap, 1px × 28px #D8E0E8 vertical divider, 12px gap, "UDASINA FOUNDATION" in IBM Plex Sans 600, 14px, +0.08em tracking, #0D2847 (links to Home).
- **Centre Navigation Links (Desktop ≥1180px):** Home, About Us, Research Pillars, Research & Innovation, Global Missions, ANANTA, Publications set in IBM Plex Sans 500, 14px, #1B2A3B, 20px gap (16px at 1024px–1179px). Active state displays a 2px #0D2847 bottom underline aligned flush with the header floor; hover shifts text to #0B727B.
- **Right Primary Action:** Get Involved rendered as an Institutional Navy (#0D2847) compact button (38px height, 16px horizontal padding, 6px radius, #FFFFFF text) pairing Handshake (16px, 1.75px stroke) + "Get Involved".
- **Mobile & Compact Tablet (<1024px):** Logo lockup on left; right displays a bordered #FFFFFF button (1px solid #D8E0E8, 40px height, #0D2847 text) pairing Menu (18px, 1.75px stroke) + "Menu". Opens a full-height #FFFFFF slide-over drawer featuring all 8 destinations (48px tap targets, 1px #D8E0E8 dividers), a full-width "Get Involved" button, and a top-right X + "Close" button.

### Hero Section — Institutional Opening

**Layout & Grid:** 12-column asymmetric editorial split (`align-items: center`).
- **Desktop:** Left 7 cols (narrative lockup, padding-right: 32px), Right 5 cols (framed editorial photograph anchored over an architectural orbital reticle). Beneath the split (margin-top: 64px): a full 12-col Institutional Baseline Strip divided into 3 equal 4-col columns separated by 1px #D8E0E8 vertical hairlines.
- **Mobile:** Single-column stack; headline, lead, and CTAs appear first (order-1), editorial photograph beneath (order-2, 4:3 ratio), followed by the 3 baseline pillars stacked vertically.

**Background Treatment:** #F7F8FA Alabaster Ground. Zero background washes, glows, or mesh gradients.

**Seal / Orbital Geometry Echo (Non-Altered Motif):** Behind the right-hand 5-col photographic plate sits an inline SVG **Orbital Coordinate Diagram** (520px × 520px desktop, cropped cleanly at the container edge, hidden on mobile <640px to preserve uncluttered rhythm). It renders three precision-drafted intersecting ellipses rotated at 0°, 60°, and 120° (1px stroke in #D8E0E8 Slate Hairline) with four quiet typographic perimeter tick-labels (SCIENCE, CONSCIOUSNESS, LIFE, NATURE in IBM Plex Sans 600 10px +0.16em #526375) and a single static 1.5px arc segment in #0B727B (35% opacity) tracing the upper curve. It operates like an astronomical astrolabe or scientific chart grid—echoing the seal's mathematical structure while leaving the logo artwork completely untouched.

**Content Hierarchy:**
- **Eyebrow:** SCIENCE • CONSCIOUSNESS • LIFE • NATURE (IBM Plex Sans 600, 12px D / 11px M, +0.14em tracking, #0B727B Biosphere Teal), underscored 12px below by a 64px × 2px horizontal rule in `--grad-orbital` (sole viewport gradient instance).
- **Hero Headline (Newsreader 400, 60px/1.08 D, 38px/1.12 M, -0.025em):**
  - Line 1: Awaken *Within.* (Awaken in #0D2847 Roman; *Within.* in Newsreader 400 Italic, #8A5E08 Antique Ochre).
  - Line 2: Transform the *World.* (Transform the in #0D2847 Roman; *World.* in Newsreader 400 Italic, #8A5E08 Antique Ochre).
  - (2 accented words total; #8A5E08 on #F7F8FA achieves 5.36:1 WCAG AA contrast and establishes the inner/outer philosophical dialectic visually.)
- **Lead Paragraph:** 2–3 sentences (IBM Plex Sans 400, 18px/1.6 D / 16px/1.6 M, #1B2A3B, max-width: 54ch) articulating the foundation's global mandate at the convergence of Ancient Wisdom • Modern Science.
- **Institutional Baseline Strip (12-col, padding-top: 28px, border-top: 1px solid #D8E0E8):** Three 4-col proof anchors (13 Global Research Pillars · 104 Annual ANANTA Knowledge Episodes · Global Open-Access Interdisciplinary Mandate), using Newsreader 500 28px #0D2847 tabular-nums paired with 14px #526375 descriptions.

**Imagery:**
- **Subject:** A vertical 4:5 (100% width of 5-col track, border-radius: 8px, 1px solid #D8E0E8) documentary-grade architectural study showing a sunlit botanical research conservatory or modern interdisciplinary library-laboratory table—glass microscopy instruments beside archival palm-leaf or linen-bound manuscripts in crisp morning light.
- **Photographic Treatment:** Medium-format realism (50mm equivalent, subtle depth of field), natural raking daylight, matte neutral contrast curve, subtly cooled navy shadow roll-off (#0D2847 undertones in blacks), desaturated greens/teals; zero HDR, zero golden-hour lens flare, zero staged stock smiles. Captioned cleanly below right in 13px #526375: "Interdisciplinary inquiry bridging empirical science and classical knowledge systems."

**CTA Treatment:** Horizontal flex group (16px gap desktop, 12px stacked mobile, margin-top: 32px).
- **Primary:** #0D2847 fill, #FFFFFF text, 48px height, 24px horizontal padding, 6px radius — Compass (18px, 1.75px stroke) + "Explore Research Pillars".
- **Secondary:** #FFFFFF fill, 1px solid #0D2847, #0D2847 text — BookOpen (18px, 1.75px stroke) + "Read Founding Mandate".

**Transition to Section I:** Full-bleed 1px solid #D8E0E8 hairline separating #F7F8FA Alabaster Ground from the crisp #FFFFFF Pure White archival plane of Section I.

### Section I — Understanding Life in Its Totality

**Layout & Grid:** 12-column editorial manifesto split.
- **Left 5 cols:** Sticky section header (`position: sticky; top: 120px` on desktop) holding the eyebrow, H2 headline, institutional thesis paragraph, "For a Healthier Planet" italic signature, and primary link button.
- **Right 7 cols:** The Guiding Philosophy Ledger — the verbatim 5-sentence creed formatted as a formal five-row institutional charter (border-top: 1px solid #D8E0E8 above Row 1, 1px #D8E0E8 between rows, 24px top/bottom row padding), followed 40px below by a wide 16:9 editorial photograph.
- **Mobile:** Unsticks cleanly; header stacks above the 5-row charter, photograph anchors the bottom.

**Background Treatment:** #FFFFFF Pure White throughout. Subtle 2px #D49B27 Heritage Gold left accent bar (32px height) beside the ledger intro label.

**Content Hierarchy:**
- **Eyebrow:** 01 · FOUNDATIONAL PHILOSOPHY (IBM Plex Sans 600, 12px, +0.14em, #8A5E08 Antique Ochre).
- **Headline (H2, Newsreader 500, 36px/1.18 D / 26px/1.22 M, #0D2847):** Understanding Life in Its *Totality* (*Totality* in Newsreader 400 Italic).
- **Body:** Two concise paragraphs (17px/1.65, #1B2A3B, max-width: 48ch) explaining why fragmented reductionism alone cannot address consciousness, human flourishing, and ecological collapse.
- **Verbatim Guiding Philosophy Ledger:** Labelled GUIDING PRINCIPLES (11px, +0.14em, #526375), each of the five verbatim statements occupies one structured row with a tabular-nums index (01–05 in IBM Plex Sans 600 13px #0B727B) on the left (48px fixed width) and the verbatim sentence in Newsreader 400 22px/1.4 D (19px/1.4 M, #0D2847) on the right:
  1. "Explore without prejudice."
  2. "Measure without assumption."
  3. "Validate without bias."
  4. "Integrate without losing scientific rigor."
  5. "Serve humanity with compassion and responsibility."

**Imagery:**
- **Subject:** Wide 16:9 (border-radius: 6px) quiet overhead or eye-level editorial photograph of an interdisciplinary research roundtable—scholars reviewing printed neurological scans, ecological maps, and classical texts on a pale timber table in natural northern daylight.
- **Photographic Treatment:** High-craft documentary photojournalism (Magnum / Nature editorial aesthetic), crisp natural skin tones, soft shadow latitude, neutral whites matching #F7F8FA, zero artificial colour casts.

**CTA Treatment:** Left column beneath the thesis — Secondary outline button (#FFFFFF ground, 1px solid #0D2847, #0D2847 text): Library (18px, 1.75px stroke) + "About the Foundation".

**Transition to Section II:** 1px solid #D8E0E8 hairline drops cleanly into #F7F8FA Alabaster Ground, signalling the shift from institutional philosophy to structured research taxonomy.

### Section II — 13 Global Research Pillars

**Layout & Grid (Mathematically Closed 13-Pillar Architecture):** Because 13 is prime, naive 3- or 4-column grids leave an awkward orphan card. To give all 13 pillars identical visual weight with zero orphan gaps:
- **Desktop (≥1024px):** A unified 3-column grid (`grid-template-columns: repeat(3, 1fr)`, 24px gap) comprising 15 equal grid units (5 complete rows × 3 columns):
  - Row 1, Columns 1–2 (col-span-2): Integrated Section Introduction Block (transparent on #F7F8FA, padding: 8px 32px 24px 0, flex column justifying heading/thesis top and index CTA bottom).
  - Row 1, Column 3 (col-span-1): Pillar 01 (#FFFFFF card).
  - Rows 2–5 (4 rows × 3 cols): Pillars 02–13 (12 identical #FFFFFF cards). Total: 2 + 13 = 15 exact grid units.
- **Tablet (768px–1023px):** Intro spans full width (col-span-2), followed by Pillars 01–13 in a 2-column grid plus Slot 14 occupied by a #0D2847 Institutional Navy "Complete Research Index" summary card (13 + 1 = 14 exact units = 7 closed rows).
- **Mobile (<768px):** Single-column vertical stack (16px gap); compact horizontal card padding (20px) with an optional progressive disclosure filter bar (All 13, Consciousness & Mind, Life & Health, Earth & Systems) powered by minimal vanilla JS (<1 KB) to prevent scroll fatigue.

**Background Treatment:** #F7F8FA Alabaster Ground canvas; individual pillar cards sit on #FFFFFF Pure White (border: 1px solid #D8E0E8, border-radius: 8px, padding: 28px D / 20px M). Hover state: border transitions (200ms) to #0B727B Biosphere Teal with a 2px #0B727B top-edge accent reveal and subtle 0 8px 24px rgba(13, 40, 71, 0.06) lift.

**Content Hierarchy:**
- **Intro Block:** Eyebrow 02 · RESEARCH ARCHITECTURE (12px, +0.14em, #0B727B), H2 Thirteen Pillars of *Global Inquiry* (36px D / 26px M, #0D2847), concise 2-sentence overview (17px, #1B2A3B, max-width: 56ch).
- **Each Pillar Card (Identical Modular Anatomy):**
  - Top row (flex space-between): 01–13 numeral (IBM Plex Sans 600, 13px, tabular-nums, #8A5E08 Antique Ochre) on left + 24px × 24px semantic Lucide feature icon (1.5px stroke, #0D2847) on right.
  - Title: H3 compact (Newsreader 500, 21px/1.28 D / 19px/1.3 M, #0D2847, margin-top: 20px).
  - Scope summary: 2 lines (IBM Plex Sans 400, 14px/1.55, #526375, margin-top: 8px).
  - Footer cue (margin-top: 20px, padding-top: 14px, border-top: 1px solid #D8E0E8): subtle text link (BookOpen 15px 1.75px stroke + "Explore Pillar", 13px, IBM Plex Sans 500, #0B727B).

**Imagery:** Intentionally typography- and icon-led (zero thumbnail clutter across 13 cards) to maintain scholarly catalogue discipline, echoing academic department directories at leading research institutes.

**CTA Treatment:** Inside the Intro Block (desktop) and Slot 14 card (tablet) — Primary #0D2847 button: Layers (18px, 1.75px stroke) + "View Full Research Framework".

**Transition to Section III:** A crisp, full-bleed 2px `--grad-orbital` architectural hairline crowns the transition from #F7F8FA into #07172B Abyssal Navy—marking the homepage's first monumental tonal shift.

### Section III — Research to Real-World Innovation

**Layout & Grid:** Monumental Dark Band 1 (128px vertical padding desktop / 64px mobile). Two-tier 12-column composition:
- **Tier 1 (Header Row):** Left 6 cols eyebrow + H2 headline; Right 6 cols editorial lead paragraph + primary/secondary CTAs aligned to baseline.
- **Tier 2 (4-Stage Translational Pipeline, margin-top: 56px):** 4 equal 3-col architectural cards desktop (2×2 on tablet, 1-col stack on mobile, 24px gap) illustrating the institutional pathway: Stage 01: Inquiry → Stage 02: Empirical Validation → Stage 03: Applied Prototyping → Stage 04: Open Global Stewardship. A thin 1px #1E3A5A horizontal connector line links the stage nodes across desktop (hidden on mobile).
- **Tier 3 (Flagship Case Panel, margin-top: 32px):** 12-column unified #0D2847 container (border: 1px solid #1E3A5A, border-radius: 10px, overflow hidden): Left 5 cols full-bleed 4:3 photographic study; Right 7 cols (padding: 40px D / 24px M) translational case narrative + 3 horizontal metric callouts.

**Background Treatment:** #07172B Abyssal Navy primary band; pipeline cards and case panel use #0D2847 Institutional Navy (border: 1px solid #1E3A5A).

**Content Hierarchy:**
- **Eyebrow:** 03 · TRANSLATIONAL SCIENCE (12px, +0.14em, #2FB6BF Luminous Teal — 7.34:1 contrast on #07172B).
- **Headline (H2, Newsreader 400, 38px/1.16 D / 28px/1.2 M, #FFFFFF):** From Fundamental Inquiry to *Measurable Impact* (*Measurable Impact* in Newsreader 400 Italic, #D49B27 Heritage Gold — 7.30:1 contrast on #07172B).
- **Body:** 17px/1.65, #B6C4D4 Silver Mist (10.15:1 on #07172B), max-width: 56ch.
- **Stage Cards:** Stage numeral (01–04, IBM Plex Sans 600, 12px, #D49B27), 24px Lucide 1.5px-stroke icon (#2FB6BF), H4 (18px, #FFFFFF), 2-line methodological specification (14px, #B6C4D4).
- **Case Panel Stats:** 3 columns of Newsreader 400 32px #FFFFFF tabular-nums paired with 13px #B6C4D4 descriptors (e.g., Peer-Reviewed Protocols, Open-Data Repositories, Field Validation Partners).

**Imagery:**
- **Subject:** High-precision scientific instrument or field-validation lab in action—e.g., spectroscopy glassware, soil-microbiome assay plates, or wearable biometric research sensors calibrated in a serene dark-accented laboratory environment.
- **Photographic Treatment:** Controlled directional studio/lab lighting with deep clean shadows that integrate naturally beside #0D2847, cool steel and subtle natural teal highlights, crisp micro-detail, zero sci-fi neon overlays or blue hologram clichés.

**CTA Treatment:**
- **Primary (on dark):** #FFFFFF Pure White fill, #0D2847 text — Microscope (18px, 1.75px stroke) + "Explore Innovation Pathways".
- **Secondary (on dark):** Transparent fill, 1px solid #2FB6BF, #FFFFFF text — FileText (18px, 1.75px stroke) + "Read Methodology Brief".

**Transition to Section IV:** Clean, unornamented full-bleed horizon break from #07172B Abyssal Navy back into #FFFFFF Pure White, delivering visual breathing room and restoring daylight clarity.

### Section IV — Human Health & Conscious Living

**Layout & Grid:** 12-column balanced 50/50 editorial spread (`align-items: center`).
- **Left 6 cols:** Vertical 4:5 editorial photograph framed cleanly (border-radius: 8px) with a 1px solid #D8E0E8 caption strip beneath.
- **Right 6 cols (padding-left: 32px desktop):** Eyebrow, H2 headline, lead narrative, a 3-Item Structured Focus List (separated by 1px #D8E0E8 horizontal hairlines: Integrative Physiology, Contemplative Neuroscience, Preventive Community Health), and CTA row.
- **Mobile:** Narrative and focus list stack cleanly above or below the 4:3 cropped photograph (photo-first on mobile creates natural rhythm after the text-rich Dark Band 1).

**Background Treatment:** #FFFFFF Pure White canvas. Focus list icons sit inside 40px × 40px #F7F8FA Alabaster rounded-square frames (border: 1px solid #D8E0E8, border-radius: 6px).

**Content Hierarchy:**
- **Eyebrow:** 04 · GLOBAL MISSION I (12px, +0.14em, #0B727B Biosphere Teal).
- **Headline (H2, Newsreader 500, 36px/1.18 D / 26px/1.22 M, #0D2847):** Human Health & *Conscious Living* (*Conscious Living* in Newsreader 400 Italic, #8A5E08 Antique Ochre).
- **Body:** 17px/1.65, #1B2A3B, framing consciousness and longevity through empirical physiology, circadian biology, and evidence-based contemplative protocols—deliberately grounded and clinical-humanistic.
- **Focus List Rows (padding: 18px 0):** 24px 1.5px-stroke icon (Brain, Activity, ShieldCheck in #0B727B) + H4 (17px IBM Plex Sans 600 #0D2847) + 1–2 line summary (14px #526375).

**Imagery:**
- **Subject:** Editorial documentary portrait of a quiet neuroscience or physiological study—a calm participant or researcher in an architectural timber-and-daylight clinical lab beside precision EEG/biometric monitoring equipment, OR high-craft botanical pharmacology preparation. Strictly zero lotus-pose silhouettes, incense smoke, or spa clichés.
- **Photographic Treatment:** Soft diffused window daylight, understated editorial warmth, clinical cleanliness, sharp ocular focus, neutral pale stone and linen palette harmonising with #FFFFFF and #F7F8FA.

**CTA Treatment:** Primary #0D2847 button (#FFFFFF text) — HeartPulse (18px, 1.75px stroke) + "Explore Human Health Mission".

**Transition to Section V:** 1px solid #D8E0E8 full-bleed hairline stepping into #F7F8FA Alabaster Ground, shifting the narrative lens outward from human biology to planetary ecosystems.

### Section V — Planetary Regeneration

**Layout & Grid:** Two-tier 12-column editorial + architectural split module.
- **Top Row (12 cols):** Left 5 cols Eyebrow + H2 headline; Right 7 cols narrative lead (max-width: 58ch) explaining the foundation's ecological science mandate ("For a Healthier Planet").
- **Main Feature Block (margin-top: 48px, border-radius: 10px, overflow: hidden, border: 1px solid #D8E0E8):** Flush 12-column split with zero floating overlays over unpredictable photo zones:
  - Left 8 cols: Full-bleed 16:10 desktop (4:3 mobile) photorealistic biosphere field plate.
  - Right 4 cols: Solid #0D2847 Institutional Navy Ecological Field Brief Panel (padding: 36px D / 24px M, flex-column space-between), guaranteeing 14.88:1 white-on-navy text contrast.
- **Bottom Row (margin-top: 32px):** 3 equal 4-col #FFFFFF domain cards (border: 1px solid #D8E0E8, padding: 24px, border-radius: 8px) covering Soil & Watershed Restoration, Biodiversity Intelligence, and Regenerative Agro-Ecology.

**Background Treatment:** #F7F8FA Alabaster Ground section canvas; #0D2847 Institutional Navy feature panel; #FFFFFF lower domain cards.

**Content Hierarchy:**
- **Eyebrow:** 05 · GLOBAL MISSION II (12px, +0.14em, #0B727B).
- **Headline (H2, Newsreader 500, 36px/1.18 D / 26px/1.22 M, #0D2847):** Planetary *Regeneration* (*Regeneration* in Newsreader 400 Italic, #0B727B Biosphere Teal).
- **Field Brief Panel (#0D2847):**
  - Kicker: FIELD MANDATE (11px, +0.14em, #D49B27 Heritage Gold).
  - Statement: "For a Healthier Planet" set as a standalone institutional epigraph (Newsreader 400 Italic, 26px/1.3, #FFFFFF).
  - 2 stacked ecological telemetry metrics separated by 1px #1E3A5A rules (tabular-nums in Newsreader 400 32px #2FB6BF Luminous Teal + 13px #B6C4D4 descriptors).
  - Anchored panel CTA at bottom.

**Imagery:**
- **Subject:** Expansive aerial or wide-angle environmental field study—a mist-laced watershed valley, restored native forest canopy, or coastal mangrove-estuary research transect with subtle ecological field-survey presence (scientists sampling soil or water clarity).
- **Photographic Treatment:** National Geographic / Financial Times Weekend landscape documentary standard—deep natural conifer and mineral-teal tonal richness, atmospheric clarity without oversaturated neon greens, natural overcast/morning light, crisp geological texture.

**CTA Treatment:** Inside the #0D2847 Field Brief Panel — #FFFFFF fill, #0D2847 text button: Globe (18px, 1.75px stroke) + "Explore Planetary Missions".

**Transition to Section VI:** Crisp full-bleed transition from #F7F8FA directly into #07172B Abyssal Navy—preparing the eye for the dark studio broadcast environment of ANANTA.

### Section VI — ANANTA (YouTube Knowledge Channel — Homepage Presence)

**Layout & Grid:** Monumental Dark Band 2 (128px vertical padding desktop / 64px mobile). 12-column broadcast editorial showcase (`align-items: center`):
- **Left 6 cols (padding-right: 24px desktop):** Status pill + Eyebrow, H2 display lockup, concise channel premise, a 2×2 Architectural Metric Matrix (1px #1E3A5A grid hairlines separating 4 equal cells), and dual CTA row.
- **Right 6 cols:** A 16:9 high-production Broadcast Preview Frame (border-radius: 10px, border: 1px solid #1E3A5A, #0D2847 housing) pairing a documentary studio still with a clean architectural footer bar displaying channel series taxonomy (LEVEL I–V CURRICULUM · OPEN PUBLIC ACCESS, 12px IBM Plex Sans 500 #B6C4D4) and a subtle 2px #D49B27 top accent hairline inside the frame.
- **Mobile:** Text header and 2×2 metric grid stack above the 16:9 preview frame, followed by full-width CTAs.

**Background Treatment:** #07172B Abyssal Navy. Metric grid cells sit flush on #07172B bounded by #1E3A5A interior rules (no heavy boxes). Subtle geometric broadcast reticle corner marks (12px 1px-stroke #D49B27 brackets at 50% opacity) frame the 16:9 preview panel.

**Content Hierarchy:**
- **Status Eyebrow Row:** Inline badge (COMING SOON in IBM Plex Sans 600 11px +0.12em #07172B on #D49B27 Heritage Gold pill, padding: 3px 10px, border-radius: 4px) + 06 · PUBLIC KNOWLEDGE CHANNEL (12px, +0.14em, #2FB6BF Luminous Teal).
- **Headline (H2, Newsreader 400, 44px/1.12 D / 30px/1.18 M, #FFFFFF):** ANANTA — Open Science for a *Curious World* (*Curious World* in Newsreader 400 Italic, #D49B27).
- **Body:** 2 sentences (17px/1.65, #B6C4D4, max-width: 52ch) positioning ANANTA as an institutional documentary and lecture broadcast translating rigorous research into structured public scholarship.
- **2×2 Architectural Metric Matrix (margin-top: 32px):**
  - 104 (Newsreader 400 40px #FFFFFF tabular-nums) — Episodes Per Year (13px #2FB6BF label + 13px #B6C4D4 micro-note "Two weekly broadcasts")
  - 5 — Learning Levels ("Foundational to specialist")
  - 12 — Expert Dialogues ("Annual long-form symposia")
  - 13 — Curated Playlists ("Aligned to all 13 pillars")
  - (Detailed series architecture, episode guide, and full curriculum layout are deferred to Part 3.)

**Imagery:**
- **Subject:** 16:9 cinema-still frame of an architectural broadcast studio dialogue—two scholars in conversation across a matte walnut desk against dark acoustic panelling with soft practical rim lighting, or a clean documentary lecture stage. Zero loud YouTube thumbnail text overlays, zero red play-button stamps.
- **Photographic Treatment:** Anamorphic documentary cinematography (24fps filmic contrast curve), deep clean shadows tuned toward #07172B, warm key lighting on speakers echoing #D49B27, crisp studio depth of field.

**CTA Treatment:**
- **Primary:** #D49B27 Heritage Gold fill, #07172B Abyssal Navy text (7.30:1 WCAG AAA contrast) — Bell (18px, 1.75px stroke) + "Notify Me at Launch".
- **Secondary:** Transparent fill, 1px solid #B6C4D4, #FFFFFF text — Tv (18px, 1.75px stroke) + "Explore ANANTA".

**Transition to Section VII:** Clean full-bleed elevation from #07172B Abyssal Navy into #FFFFFF Pure White, focusing user attention on clear institutional participation pathways.

### Section VII — Collaborate With Us

**Layout & Grid:** Structured institutional engagement matrix (112px desktop / 60px mobile).
- **Top Row (12 cols):** Left 8 cols Eyebrow, H2 headline, and concise institutional invitation (max-width: 60ch); Right 4 cols aligned institutional secretariat note ("Peer-reviewed grants, visiting fellowships, and international co-investigations." in 14px #526375 with a 2px #D49B27 left border).
- **Pathway Grid (margin-top: 48px):** 4 equal 3-col cards desktop (2×2 on tablet, 1-col stack on mobile, 24px gap) representing the four institutional entry points:
  1. Research Institutions & Universities
  2. Scholars & Visiting Fellows
  3. Philanthropy & Impact Partners
  4. Symposia, Press & Public Inquiries

**Background Treatment:** #FFFFFF Pure White canvas; pathway cards sit on #F7F8FA Alabaster Ground (border: 1px solid #D8E0E8, border-radius: 8px, padding: 28px, flex-column space-between so all 4 buttons align along an exact horizontal baseline). Hover shifts card ground to #FFFFFF with #0D2847 border.

**Content Hierarchy:**
- **Eyebrow:** 07 · GLOBAL COLLABORATION (12px, +0.14em, #8A5E08 Antique Ochre).
- **Headline (H2, Newsreader 500, 36px/1.18 D / 26px/1.22 M, #0D2847):** Build Enduring Knowledge *With Us* (*With Us* in Newsreader 400 Italic).
- **Pathway Cards:** 24px × 24px Lucide 1.5px-stroke icon (#0B727B) → H4 (18px IBM Plex Sans 600 #0D2847, margin-top: 20px) → 2–3 line scope (14px/1.55 #526375, margin-top: 10px) → full-width bottom button (margin-top: 28px).

**Imagery:** Intentionally photography-free so the closing engagement pathways remain crisp, scannable, and high-conversion before the visual authority of the Footer Seal Plate.

**CTA Treatment:** Each card terminates in a dedicated semantic-icon button (42px height, #FFFFFF fill, 1px solid #0D2847, #0D2847 text; hover fills #0D2847 with #FFFFFF text):
- Card 1: FlaskConical (18px, 1.75px stroke) + "Propose Research"
- Card 2: GraduationCap (18px, 1.75px stroke) + "Apply as Fellow"
- Card 3: Landmark (18px, 1.75px stroke) + "Partner With Us"
- Card 4: Mail (18px, 1.75px stroke) + "Contact Secretariat"

**Transition to Footer:** Full-bleed 2px `--grad-orbital` architectural top rule crowns the Abyssal Navy footer—bookending the page with the subtle chromatic signature of the seal.

### Footer Frame

**Layout & Grid:** #07172B Abyssal Navy (padding: 80px 0 40px desktop, 56px 0 32px mobile), topped by the 2px `--grad-orbital` hairline.

**Upper 12-Column Grid:**
- **Columns 1–4:** Archival Seal Plate (#FFFFFF rectangular plaque, border-radius: 12px, 20px D / 16px M padding, 1px solid rgba(212, 155, 39, 0.40) border, 0 8px 24px rgba(0, 0, 0, 0.22) shadow) housing the unmodified Udasina Foundation seal at 112px height desktop (96px mobile). Directly beneath (margin-top: 20px): "For a Healthier Planet" in Newsreader 400 Italic 20px #D49B27, followed by ANCIENT WISDOM • MODERN SCIENCE (11px +0.14em #B6C4D4) and a 2-line institutional colophon (14px #B6C4D4).
- **Columns 5–6 (Research):** Research Pillars, Research & Innovation, Publications, Open Data.
- **Columns 7–8 (Institution):** Home, About Us, Global Missions, ANANTA, Get Involved.
- **Columns 9–12 (Institutional Dispatch):** Brief scholarly bulletin signup (14px #B6C4D4), #0D2847 email input (44px height, 1px solid #1E3A5A, #FFFFFF text, accessible `<label>`), paired with a #D49B27 fill / #07172B text button: Send (18px, 1.75px stroke) + "Subscribe".

**Lower Legal Bar (margin-top: 64px, padding-top: 24px, border-top: 1px solid #1E3A5A):** Flex space-between (13px IBM Plex Sans 400 #B6C4D4) carrying © 2026 Udasina Foundation™. All rights reserved. on the left and Privacy Policy · Terms of Use · Accessibility Statement on the right.


## 4. Pillar Pattern & Thematic Taxonomy

### 4(a). Thematic Clustering & Index Architecture

Thirteen interdisciplinary pillars cannot be navigated as a flat alphabetical list without inducing cognitive fatigue. The taxonomy organises the 13 pillars into 4 rigorous thematic clusters. Each cluster carries a dedicated chromatic identifier derived from Part 1 tokens, applied as a 2px top-edge rail on cards, a 6px cluster dot in metadata, and the active state in the index filter.

| Cluster | Pillars Included | Cluster Accent Token | Institutional Domain |
|---|---|---|---|
| Cluster I — Consciousness & Fundamental Fields | 01 Consciousness, Resonance & Bioinformation; 02 Multilayer Human Bioinformation; 03 Water–Consciousness–Genome Axis | #8A5E08 Antique Ochre (text) / #D49B27 Heritage Gold (rail) | Fundamental physics of information, resonant fields, and consciousness research |
| Cluster II — Life, Health & Living Systems | 04 Bioinformation & Multiscale Healing; 05 Floral Bioinformation; 06 Traditional Systems Biology; 07 Food & Conscious Living | #0B727B Biosphere Teal | Human physiology, botanical information, systems medicine, and nutrition science |
| Cluster III — Planet, Ecology & Regeneration | 08 Bio-Circularity; 09 Planetary Regeneration; 10 Pollution Control; 11 Nature-Based Regeneration | #0B727B Biosphere Teal (deep field variant; distinguished from Cluster II by iconography and domain tags) | Biosphere stewardship, circular material cycles, and ecological restoration |
| Cluster IV — Knowledge, Communication & Ethics | 12 Knowledge & Scientific Communication (ANANTA); 13 Conscious & Ethical AI | #0D2847 Institutional Navy | Public scholarship, open science communication, and machine ethics |

Cluster colour rules: the 2px card top rail and the 6px metadata dot use the cluster accent; all other card chrome (borders, titles, body text) stays in the neutral Part 1 tokens so the catalogue never turns into a rainbow. Cluster colour is an index aid, never a background fill.

#### Research Pillars Index Page

- **Index Hero:** #F7F8FA Alabaster Ground; eyebrow RESEARCH PILLARS · THIRTEEN PILLARS OF INQUIRY (12px, +0.14em, #0B727B); H1 (Newsreader 400, 48px D / 32px M, #0D2847): "Thirteen Pillars of *Global Inquiry*"; lead paragraph (17px/1.65, #1B2A3B, max-width 58ch) stating the cluster logic in two sentences.
- **Cluster Filter Bar (sticky under header, #FFFFFF, 1px #D8E0E8 bottom border, 56px height desktop):** Five filter controls — All 13 Pillars · Cluster I · Cluster II · Cluster III · Cluster IV — each a text-labelled button (Layers/Grid icon 16px 1.75px stroke + label, 36px height, 6px radius). Active filter: #0D2847 fill, #FFFFFF text. Inactive: #FFFFFF fill, 1px #D8E0E8 border, #1B2A3B text. Filtering is client-side vanilla JS (<1.2 KB), instant, with `aria-pressed` states and a live-region count ("Showing 4 of 13 pillars").
- **Cluster Bands:** Below the filter, pillars render in four cluster bands, each introduced by a cluster header row (cluster numeral + name in H2 Newsreader 500 28px #0D2847, cluster domain line in 14px #526375, 2px cluster-accent rule 64px wide). Band grids: Cluster I 3 cards (3-col), Cluster II 4 cards (4-col desktop / 2-col tablet), Cluster III 4 cards, Cluster IV 2 cards + 1 wide "ANANTA Knowledge Channel" feature tile (col-span-2, #07172B) closing the row — every band mathematically closed, zero orphan cards.
- **Mobile:** Filter bar becomes a horizontally scrollable chip row (40px chips, 8px gap); bands stack single-column with cluster headers sticky at 112px offset.

### 4(b). Pillar Card Anatomy (Refined)

Building directly on Part 2's homepage card, the production card anatomy is:

- **Card Shell:** #FFFFFF Pure White, border 1px solid #D8E0E8, border-radius 8px, padding 28px desktop / 20px mobile, min-height 232px desktop so all 13 cards align in grid rows. Resting shadow: 0 1px 2px rgba(7, 23, 43, 0.03).
- **Cluster Rail:** 2px top-edge rail in the cluster accent token, scaleX(0) → scaleX(1) on hover/focus (220ms cubic-bezier(0.22, 1, 0.36, 1), transform-origin left).
- **Top Row (flex, space-between, align-start):** Left — pillar numeral "01"–"13" (IBM Plex Sans 600, 13px, tabular-nums, #8A5E08 Antique Ochre) stacked above a 6px cluster dot + cluster label (IBM Plex Sans 500, 11px, +0.08em, #526375, e.g., "CLUSTER II"). Right — 24px × 24px Lucide feature icon (1.5px stroke, #0D2847) inside a 40px × 40px #F7F8FA rounded-square housing (1px #D8E0E8 border, 6px radius).
- **Title:** Newsreader 500, 21px/1.28 desktop / 19px/1.3 mobile, #0D2847, margin-top 20px, max 2 lines.
- **Descriptor:** One line, IBM Plex Sans 400, 14px/1.55, #526375, margin-top 8px, max 90 characters, written as a research proposition (not marketing copy). Examples:
  - Pillar 01: "Measuring how resonant fields encode and transmit biological information."
  - Pillar 03: "Testing the coupled behaviour of water structure, consciousness, and gene expression."
  - Pillar 09: "Field-validated methods for restoring degraded soils, watersheds, and forests."
- **Metadata Row (margin-top 14px):** Up to two domain tags (IBM Plex Sans 500, 11px, #0B727B text on #F7F8FA pill, 1px #D8E0E8 border, padding 3px 8px, radius 4px), e.g., "FIELD RESEARCH", "OPEN DATA".
- **Footer Cue (margin-top 20px, padding-top 14px, border-top 1px solid #D8E0E8):** BookOpen (15px, 1.75px stroke) + "Explore Pillar" (IBM Plex Sans 500, 13px, #0B727B). The entire card is one link; the footer cue is the visible affordance.
- **Hover State:** translateY(-2px), border-color #0B727B, shadow 0 10px 24px rgba(13, 40, 71, 0.08), cluster rail reveals, icon housing background shifts to #FFFFFF with #0B727B border — all 200ms cubic-bezier(0.22, 1, 0.36, 1).
- **Focus State:** 2px solid #0B727B outline, 3px offset, identical lift to hover (keyboard parity).
- **Mobile Behaviour:** Padding 20px, min-height auto; top row compresses (numeral + cluster label inline left, icon housing 36px right); descriptor clamps to 2 lines; tap target is the full card (≥48px effective height).

#### The 13 Pillar Icons (Lucide, 24px, 1.5px stroke)

| # | Pillar | Lucide Icon | Rationale |
|---|---|---|---|
| 01 | Consciousness, Resonance & Bioinformation | AudioWaveform | Resonant signal structure — a measured waveform, not a mystic symbol |
| 02 | Multilayer Human Bioinformation | Layers | Stratified informational layers of the human system |
| 03 | Water–Consciousness–Genome Axis | Droplets | Aqueous medium as the coupling substrate of the axis |
| 04 | Bioinformation & Multiscale Healing | HeartPulse | Physiological signal and restorative function |
| 05 | Floral Bioinformation | Flower2 | Botanical signalling and floral information systems |
| 06 | Traditional Systems Biology | Network | Interconnected traditional knowledge modelled as a systems network |
| 07 | Food & Conscious Living | Wheat | Nutrition, agriculture, and daily sustenance |
| 08 | Bio-Circularity | RefreshCcw | Closed material and nutrient cycles |
| 09 | Planetary Regeneration | Globe | Planetary-scale restoration mandate |
| 10 | Pollution Control | ShieldCheck | Protection, remediation, and verified environmental safety |
| 11 | Nature-Based Regeneration | Sprout | Living regeneration and ecological regrowth |
| 12 | Knowledge & Scientific Communication (ANANTA) | Radio | Broadcast dissemination of open knowledge |
| 13 | Conscious & Ethical AI | Cpu | Computation under ethical governance |

### 4(c). Pillar Page Template

One template serves all 13 pillar pages. Content changes; architecture never does.

#### Page Hero (#F7F8FA, 88px top / 72px bottom desktop)

- **Breadcrumb:** Research Pillars / Cluster II — Life, Health & Living Systems / Pillar 05 (IBM Plex Sans 400, 13px, #526375; separators "/" in #D8E0E8).
- **Eyebrow Row:** "PILLAR 05 · CLUSTER II" (12px, +0.14em, #8A5E08) + 24px pillar icon in its 40px housing.
- **H1:** Newsreader 400, 48px/1.12 D / 32px/1.16 M, #0D2847, with the pillar's key noun in Newsreader 400 Italic #8A5E08 (e.g., "Floral *Bioinformation*").
- **Descriptor Lead:** The card descriptor expanded to 2 sentences (17px/1.65, #1B2A3B, max-width 58ch).
- **Key Stats Row (border-top 1px #D8E0E8, padding-top 24px, margin-top 32px):** 3 stats (Newsreader 500 28px #0D2847 tabular-nums + 13px #526375 labels): e.g., Active Studies · Field Sites · Open Datasets. Honest figures only; pre-launch pillars show "Programme in Formation" states instead of invented numbers.
- **Hero Imagery:** Right 5 cols of a 12-col split (text 7 cols): 4:3 editorial photograph, border-radius 8px, 1px #D8E0E8 border, cluster-matched photographic treatment per Part 4 imagery rules, caption 13px #526375.

#### Template Body Blocks (fixed order, alternating grounds)

1. **Research Vision (#FFFFFF):** Eyebrow "RESEARCH VISION"; H2 Newsreader 500 36px; vision statement set as a Newsreader 400 24px/1.45 epigraph (max-width 52ch, 2px #D49B27 left border, 20px padding-left), followed by 2 body paragraphs (17px/1.65, 65ch ceiling).
2. **Research Focus (#F7F8FA):** Eyebrow "RESEARCH FOCUS"; 3 focus-area rows (numbered 01–03, 1px #D8E0E8 dividers, 24px row padding): H4 (IBM Plex Sans 600 18px #0D2847) + 2-line methodological summary (15px/1.6 #1B2A3B) + method tags (11px pills).
3. **Flagship Project (#07172B dark band, 128px padding):** Eyebrow "FLAGSHIP PROJECT" (#2FB6BF); H2 Newsreader 400 38px #FFFFFF with italic gold accent word; 12-col split — left 5 cols 4:5 flagship photograph (dark-integrated treatment), right 7 cols narrative (#B6C4D4, 17px/1.65), 3 metric callouts (Newsreader 400 32px #FFFFFF + 13px #B6C4D4), and CTAs: #FFFFFF fill Microscope + "Read Project Brief"; transparent FileText + "Download Methodology (PDF)".
4. **Societal Contribution (#FFFFFF):** Eyebrow "SOCIETAL CONTRIBUTION"; 3-column contribution cards (#F7F8FA, 1px #D8E0E8, 8px radius, 24px padding): Users / Globe / GraduationCap icons (24px, 1.5px, #0B727B), H4 17px, 3-line contribution statement 14px/1.55 #526375 — covering beneficiaries, policy relevance, and open-access outputs.
5. **ANANTA Playlist Block (#07172B or #0D2847 panel, 10px radius):** See Section 5 state rules below — coming-soon slate now, live playlist module later, same shell.
6. **Related Pillars + Prev/Next (#F7F8FA):** "Continue Exploring" — 3 related pillar cards (same-cluster siblings first, then cross-cluster complements) reusing the card anatomy; below, a prev/next bar (1px #D8E0E8 top border): left, BookOpen + "Previous Pillar — 04 Bioinformation & Multiscale Healing"; right, BookOpen + "Next Pillar — 06 Traditional Systems Biology" (icon + full text label both sides; no bare arrows). Wraps 13 → 01.

## 5. ANANTA Treatment

### 5(a). Homepage Section (Confirmation)

Part 2's homepage ANANTA band stands as designed — #07172B Dark Band 2, COMING SOON gold pill, 2×2 metric matrix (104 / 5 / 12 / 13), 16:9 broadcast preview frame, Bell + "Notify Me at Launch" (gold) and Tv + "Explore ANANTA" (outline). One consistency addition: the homepage "Notify Me at Launch" button scrolls to the ANANTA page's notify form (anchor #notify) rather than opening a modal, keeping a single canonical capture point.

### 5(b). ANANTA Page — Coming-Soon Architecture

#### Page Hero (#07172B, 128px top / 96px bottom desktop)

- **Status Row:** COMING SOON pill (#D49B27 fill, #07172B text, 11px +0.12em, padding 3px 10px, radius 4px) + eyebrow "ANANTA · PUBLIC KNOWLEDGE CHANNEL" (12px, +0.14em, #2FB6BF).
- **H1:** Newsreader 400, 48px/1.12 D / 32px/1.16 M, #FFFFFF: "ANANTA — Open Science for a *Curious World*" (*Curious World* italic #D49B27).
- **Lead:** 17px/1.65 #B6C4D4, max-width 56ch: the channel premise — rigorous research translated into a structured public curriculum, launching on YouTube.
- **Broadcast Slate Panel (margin-top 48px):** 16:9 architectural slate (#0D2847, 1px #1E3A5A border, 10px radius, 2px #D49B27 top hairline, broadcast reticle corners): centred seal-adjacent orbital reticle (1px #1E3A5A ellipses, static), "ANANTA" in Newsreader 500 40px #FFFFFF, sub-line "FIRST SEASON IN PRODUCTION" (11px +0.14em #2FB6BF), and a cadence strip: "104 EPISODES / YEAR · 2 BROADCASTS WEEKLY · 52-WEEK CURRICULUM". This is an honest production slate — no fake play button, no invented runtime, no view counts.
- **Hero CTAs:** Bell + "Notify Me at Launch" (#D49B27 fill, #07172B text, 48px height) anchoring to #notify; Layers + "Explore the Curriculum" (transparent, 1px #B6C4D4 border, #FFFFFF text) anchoring to the levels section.

#### Credibility Architecture — The Numbers, Structured

- **Metric Band (4-col, 1px #1E3A5A dividers):** 104 Episodes Per Year · 5 Learning Levels · 12 Expert Dialogues · 13 Curated Playlists (Newsreader 400 40px #FFFFFF tabular-nums; 13px #2FB6BF labels; 13px #B6C4D4 micro-notes).
- **52-Week Cadence Diagram (#FFFFFF section):** A 52-cell week grid (SVG, 1px #D8E0E8 cells, #0B727B filled cells for broadcast weeks, #D49B27 markers for the 12 dialogue weeks) with a legend — visual proof of a real production calendar, not a vague promise.
- **Five-Level Curriculum (#F7F8FA):** Five level rows (1px #D8E0E8 dividers, 28px padding): Level numeral (Newsreader 500 28px #8A5E08), level name + audience (H4 18px #0D2847), 2-line syllabus summary (15px #1B2A3B), episode count tag (e.g., "24 EPISODES"). Levels: I Foundations · II Concepts & Methods · III Evidence & Case Studies · IV Advanced Inquiry · V Expert Dialogues & Frontiers. Each row ends with a status tag: "IN PRODUCTION" (11px, #0B727B on #F7F8FA pill) — honest pre-launch language throughout.

#### Playlist Cards (13, one per pillar)

- **Grid:** 3-col desktop (4 rows + closing tile), 2-col tablet, 1-col mobile; 24px gap. Row 5 closes with a #07172B "Full Season Guide" tile (13 + 1 + 1 = 15 units with the section intro, mirroring the pillar grid mathematics).
- **Card Anatomy:** #FFFFFF, 1px #D8E0E8 border, 8px radius, 24px padding. Top row: playlist numeral "PL-01"–"PL-13" (IBM Plex Sans 600 12px #8A5E08) + pillar icon (24px, 1.5px, #0D2847) in 40px housing. Title: Newsreader 500 20px #0D2847 (pillar name). Meta line: "8 EPISODES · LEVEL I–III" (12px #526375 tabular-nums). 2-line syllabus summary (14px/1.55 #526375). Cluster rail (2px, cluster accent) matches the pillar card system.
- **Coming-Soon State:** Footer strip (border-top 1px #D8E0E8): status "IN PRODUCTION" (11px +0.12em #0B727B) + text link Bell + "Get Notified" (13px #0B727B). No thumbnails, no durations, no view counts, no dead play buttons — the card promises a syllabus, not a video.
- **Hover:** Same lift system as pillar cards (translateY(-2px), #0B727B border, 200ms).

#### Notify / Subscribe Capture (#notify, #FFFFFF section)

- **Panel:** #F7F8FA panel (1px #D8E0E8, 10px radius, 40px padding desktop / 24px mobile), 12-col split: left 5 cols copy (H2 Newsreader 500 30px "Be Notified at *Launch*", 15px #1B2A3B explanation of exactly what subscribers receive: launch announcement, season guide, monthly episode digest), right 7 cols the form.
- **Form Anatomy:** Single email field + optional interest select. Email input: 48px height, #FFFFFF fill, 1px #D8E0E8 border, 6px radius, 16px IBM Plex Sans 400 #1B2A3B, visible `<label>` "Email address" (13px #526375). Optional select: "Primary interest" (All 13 Pillars / Cluster I–IV) — same input styling. Submit: full-width on mobile, auto desktop — Bell (18px, 1.75px) + "Notify Me at Launch" (#D49B27 fill, #07172B text, 48px height).
- **Privacy Microcopy (13px #526375, under form):** "One launch announcement and a monthly episode digest. No spam, no third-party sharing. Unsubscribe in one click."
- **Validation & Success:** Inline errors (13px #B3261E-equivalent accessible red on white, icon CircleAlert 15px + text — never colour alone); success swaps the form (220ms fade) to a confirmation panel: CircleCheck (24px #0B727B) + "You're on the launch list" (H4 17px) + "We'll write once at launch, then monthly. Welcome to ANANTA." with `aria-live="polite"`.
- **YouTube Relationship (pre-launch):** No YouTube subscribe button and no channel link until the channel exists. A single honest line under the form: "ANANTA will publish on the foundation's official YouTube channel. The channel link will appear here at launch." The YouTube wordmark is text-only pre-launch; no red play-button branding anywhere.

#### Upgrade Path — When Videos Go Live

The page upgrades by state change, not redesign. A single Astro content flag (`anantaLive: true`) flips four components:

| Component | Coming-Soon State | Live State |
|---|---|---|
| Broadcast Slate | Production slate with orbital reticle | Click-to-load YouTube façade (16:9 poster still, Play icon 20px 1.75px + "Watch Episode 01" label button; iframe loads only on click, <1.5 KB JS) |
| Playlist Cards | "IN PRODUCTION" + Bell "Get Notified" | Episode count becomes live ("8 EPISODES · LIVE"), footer becomes Play + "Watch Playlist" linking to the YouTube playlist; first-episode 16:9 still appears at card top |
| Level Rows | "IN PRODUCTION" tags | Tags become episode availability ("24 EPISODES · WATCH") with per-level playlist links |
| Notify Form | Launch notification capture | Becomes "Episode Digest" subscribe (same form shell, copy changes to monthly digest + new-episode alerts); a Tv + "Subscribe on YouTube" button (#FFFFFF fill, #0D2847 text) appears beside it linking to the live channel |

What never changes: the #07172B studio identity, metric band, 52-week cadence diagram (which gains "aired" states), playlist numbering (PL-01–PL-13), and the no-fake-metrics rule — view counts and durations display only when real.


## 6. Motion & Imagery System

### 6(a). Motion Architecture

Institutional motion operates like fine horology—precise, quiet, and legible—never theatrical. Every animation must either clarify spatial hierarchy, confirm a user action, or ease a state change.

#### Motion Governance: What Animates vs. What Never Animates

**Permitted to Animate:**
- Interactive control states: button fill/border shifts, subtle card elevation (translateY(-2px)), top 2px cluster rail reveals (scaleX), and link underline colour transitions.
- Structural state transitions: mobile navigation drawer slide-in, cluster filter crossfades, accordion/disclosure panels, and form validation or launch-confirmation state swaps.
- Editorial scroll entry: subtle 12px vertical opacity reveals on below-the-fold sections and card grids.
- Reading progress indicator (2px `--grad-orbital` hairline on long-form essays and pillar pages) driven by `transform: scaleX()` tied to scroll ratio.

**Strictly Prohibited From Animating:**
- **The Udasina Foundation Seal:** Zero rotation, pulsing, scaling, bounce, or hover distortion—ever.
- **Hero Above-the-Fold Content:** Never gate the Hero headline, thesis, CTAs, or primary photograph behind a preloader or opacity fade-in; all LCP elements render at `opacity: 1` immediately on paint.
- **Parallax & Scroll-Jacking:** Zero background parallax layers, zero smooth-scroll hijacking libraries, zero horizontal scroll-traps.
- **Metric Counters:** Numbers (13, 104, 5, 12, grant figures, and DOI dates) never spin or count up like slot machines; they appear cleanly with tabular-nums inside the standard 450ms reveal so institutional figures read with immediate factual authority.
- **Ambient Attention Traps:** Zero pulsing "Coming Soon" badges, zero auto-advancing carousels, zero marquee news tickers, zero bouncing scroll-down indicators.

#### Interaction Timing & Easing Matrix

| Interaction Type | Properties Animated | Duration | Easing Curve | Exact Value / Scope |
|---|---|---|---|---|
| Button & Link Hover | background-color, border-color, color | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Instant tactile feedback; zero scale bounce |
| Keyboard Focus-Visible | outline-color, box-shadow | 120ms | ease-out | 2px solid #0B727B (light) / #2FB6BF (dark), 3px offset |
| Pillar / Playlist Card Lift | transform, border-color, box-shadow | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | translateY(-2px); shadow fades to 0 10px 24px rgba(13, 40, 71, 0.08) |
| Card 2px Top Accent Rail | transform (scaleX) | 220ms | cubic-bezier(0.22, 1, 0.36, 1) | scaleX(0) → scaleX(1), transform-origin: left |
| Cluster Filter / Grid Reflow | opacity, transform | 180ms | cubic-bezier(0.22, 1, 0.36, 1) | Filtered cards fade in from opacity: 0; translateY(6px) |
| Accordion / Disclosure | grid-template-rows (0fr → 1fr), opacity | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Pure CSS Grid row transition; zero max-height hacks |
| Mobile Nav Drawer | transform (translateX), backdrop opacity | 280ms in / 220ms out | cubic-bezier(0.22, 1, 0.36, 1) | Drawer slides translateX(100%) → 0; backdrop rgba(7, 23, 43, 0.56) |
| Form Error / Success Swap | opacity, border-color | 220ms | ease-out | Inline aria-live="polite" swap inside fixed container height |
| Section Scroll Reveal | opacity, transform (translateY) | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | opacity: 0; translateY(12px) → opacity: 1; translateY(0) |
| Orbital Arc Entry (Optional) | stroke-dashoffset | 1200ms | cubic-bezier(0.22, 1, 0.36, 1) | Single once-only trace on #0B727B highlight arc (desktop only) |

#### Scroll-Reveal, Page-Load & Orbital SVG Rules

**Scroll-Reveal Specification:**
- **Trigger:** Single shared IntersectionObserver with `threshold: 0.12` and `rootMargin: "0px 0px -48px 0px"`.
- **Once-Only Policy:** Immediately call `observer.unobserve(el)` after entry. Revealed content never vanishes on reverse scroll.
- **Stagger Ceiling:** Sibling cards inside a grid stagger by 50ms per item, strictly capped at 200ms maximum delay (items 1–4 receive 0ms, 50ms, 100ms, 150ms; item 5 and onward in the 13-pillar grid share 200ms so lower rows never feel sluggish).
- **Viewport Budget:** Maximum 6 independent reveal elements per viewport; animate logical module wrappers (section header, ledger block, card grid) rather than individual lines or words.
- **No-JS Resilience:** Add a tiny inline `<script>` (<120 bytes) in `<head>` setting `document.documentElement.classList.add('js-motion')` so `[data-reveal]` starts hidden only when JS is active; if JS fails or is disabled, all content remains `opacity: 1`.

**Page-Load Behaviour:** Zero splash screens, zero full-page transition curtains, zero Astro View Transitions morphing full grids unnecessarily. Standard multi-page navigation with `display=swap` self-hosted fonts ensures crisp, immediate document loads (CLS < 0.02).

**Orbital SVG Motif Motion Rules:**
- **Default State:** Static architectural coordinate diagram (1px #D8E0E8 or #1E3A5A strokes)—completely calm behind content.
- **Maximum Permitted Motion:** On desktop (≥1024px) with motion allowed, the single 1.5px #0B727B (35% opacity) upper arc segment may execute one unhurried 1200ms stroke-dashoffset draw-in upon initial load/entry, then remain permanently still. Continuous looping orbital rotation is prohibited so the page maintains printed-monograph poise and 0% idle GPU usage.

#### Reduced-Motion Respect & Performance Guardrails

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

**JS Execution Guardrail:** When `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true, bypass IntersectionObserver registration completely. Functional state changes (drawer open/close, filter switch, form confirmation) execute instantaneously with zero spatial translation.

**Static Astro Performance Budget:**
- Animate GPU-composited properties (transform, opacity) exclusively for layout/reveal motion; never animate width, height, top, left, margin, or padding.
- Never attach `will-change` globally; omit it unless profiling proves a frame drop on the mobile drawer.
- **Zero Third-Party Motion Libraries:** No GSAP, Framer Motion, Lottie, or AOS.
- **Total Site-Wide Client JS Budget:** ≤ 8 KB gzipped combined across scroll reveals (<1.2 KB), mobile drawer (<1.5 KB), cluster filter (<1.2 KB), ANANTA form handler (<2.2 KB), and future YouTube click-to-load façade (<1.5 KB). Core prose and navigation require 0 KB JS.

### 6(b). Editorial Imagery System

Every photograph on Udasina Foundation must meet the editorial bar of Nature, Financial Times Weekend, and the Magnum documentary archive: quiet intellectual gravitas, authentic subjects, natural optical physics, and disciplined chromatic harmony with navy, alabaster, ochre, and mineral teal.

#### Photographic Direction by Site Area

| Site Area | Subject Direction | Lighting & Exposure | Colour Grade & Palette Tie-In | Lens & Composition Feel |
|---|---|---|---|---|
| Homepage Hero | Sunlit architectural conservatory or scholarly library-laboratory desk: precision glass microscopy or optical apparatus beside linen-bound archival manuscripts. | Raking directional morning daylight; crisp natural falloff without blown highlights. | Matte neutral contrast curve; cool #0D2847 shadow roll-off; restrained botanical teals echoing #0B727B and warm pale brass/timber echoing #8A5E08. | Medium-format 50mm equivalent (f/4), balanced vertical 4:5 stillness, clean edge breathing room. |
| Section I — Understanding Life | Interdisciplinary roundtable from a calm three-quarter angle: researchers examining printed EEG/neural charts, ecological maps, and classical texts on pale timber. | Soft overcast northern window light; even, truthful skin rendering. | Neutral whites harmonising with #FFFFFF / #F7F8FA; zero warm Instagram amber cast. | Documentary 35mm (f/2.8–4), candid observational framing; subjects focused on work, never posing at camera. |
| Section III — Innovation (Dark Band) | Precision empirical validation lab: spectroscopy glassware, soil-microbiome assay plates, or wearable biometric telemetry hardware on dark slate benching. | Controlled overhead/side laboratory task light isolating glass and brushed steel against clean deep shadow. | Deep clean blacks tuned toward #07172B Abyssal Navy; subtle mineral-teal and tungsten instrument accents; zero neon cyan LEDs. | Macro / 85mm (f/4), crisp micro-texture, generous dark negative space integrating flush with #0D2847. |
| Section IV — Human Health | Serene clinical-research setting: researcher calibrating non-invasive physiological/EEG monitoring in a daylight timber-and-plaster study room, or botanical pharmacology preparation. | Diffused architectural daylight, low-glare clinical calm. | Pale plaster, bleached oak, slate navy attire, muted botanical greens; strictly anti-spa. | 50mm (f/2.8), sharp eye-level human dignity, quiet negative space. |
| Section V — Planetary Regeneration | Expansive ecological field transect: mist-layered watershed valley, restored native woodland canopy, or coastal mangrove research site with field ecologists sampling soil/water. | Early morning or soft overcast atmospheric light preserving micro-detail in foliage and water. | Deep natural conifer, wet basalt, and mineral-teal water echoing #0B727B; zero neon-green saturation boost. | Wide documentary 28mm–35mm (f/8), deep landscape clarity, high horizon discipline. |
| Pillar Pages (By Cluster I–IV) | I: Optical/acoustic interferometry, aqueous ripple studies in dark glass, EEG labs. II: Clinical physiology, botanical microscopy, traditional materia medica & metabolomics. III: Watershed hydrology, biochar/soil profiles, coastal/forest restoration, water filtration testing. IV: Academic lecture halls, clean computational research workstations, open-data cartography. | Naturalistic field/lab lighting matched strictly to real environment—never theatrical stage fog. | Subtle cluster tonal echo (Cluster I warm brass/deep navy; Cluster II clean clinical neutral; Cluster III mineral teal/earth; Cluster IV architectural slate). | Consistent 4:3 (Hero) and 4:5 (Flagship) editorial framing across all 13 pages so the catalogue reads as one monograph. |
| ANANTA Broadcast Studio | Architectural dialogue set: two scholars in focused discussion across a matte walnut desk against dark acoustic timber slats, or a calm lecture podium. | Soft tungsten key light (3200K–4000K) with subtle rim separation against deep studio background. | Filmic 24fps contrast curve; shadows anchored at #07172B; warm skin/wood highlights echoing #D49B27. | Anamorphic documentary 50mm–75mm (f/2.8), clean 16:9 widescreen symmetry; zero visible logo clutter. |

#### Overlay, Scrim & Text-on-Image Rules

- **No Full-Image Duotones:** Never apply navy or teal CSS colour washes over photography; natural colour fidelity is essential to scientific credibility.
- **Architectural Split Preferred:** Headlines, abstracts, and primary CTAs must sit on solid surface tokens (#FFFFFF, #F7F8FA, #0D2847, #07172B) adjacent to photography—never floating across variable image brightness (as enforced in Hero, Section V, and ANANTA).
- **Permitted Exceptions & Exact Scrim Tokens:** Text may appear over an image only for compact corner metadata badges (e.g., live ANANTA 8 Episodes · Live or runtime 42:18) or bottom-aligned documentary captions inside media players:
  - **Bottom Linear Scrim (`--scrim-bottom`):** `linear-gradient(180deg, rgba(7, 23, 43, 0) 45%, rgba(7, 23, 43, 0.88) 100%)` — locks #FFFFFF text to ≥11.5:1 contrast even over sunlit snow or white lab coats.
  - **Corner Metadata Pill (`--scrim-badge`):** Solid rgba(7, 23, 43, 0.92) (`backdrop-filter: blur(4px)`) with 1px solid rgba(255, 255, 255, 0.14), guaranteeing ≥14:1 contrast for #FFFFFF and ≥6.5:1 for #2FB6BF text.

#### Illustration vs. Photography Balance

**Ratio:** 85% documentary photography / 15% precision vector graphics.

**Permitted Vector Graphics:**
- **Orbital Coordinate Reticles** (Hero backdrop, ANANTA broadcast slates): 1px geometric strokes in #D8E0E8 (light) or #1E3A5A (dark) with one restrained 1.5px accent arc (#0B727B or #D49B27).
- **Methodological Schematics & Translational Pipelines** (Section III 4-stage model, ANANTA 52-week cadence diagram): 1px architectural lines, IBM Plex Sans tabular-nums, flat Part 1 tokens, zero drop shadows or glossy bevels.
- **Data Visualisations:** Clean SVG charts styled in #0D2847, #0B727B, #8A5E08, and #526375 (light) or #FFFFFF, #2FB6BF, #D49B27, and #B6C4D4 (dark) with direct data labels.

**Prohibited Illustration Styles:** Zero flat-vector corporate characters (Alegria/tech-startup figures), zero isometric SaaS cartoons, zero hand-drawn watercolour splashes, zero stock iconography illustrations.

#### AI-Generated Visual Policy & Mandatory Pass/Fail QC Gate

Original commissioned or licensed documentary photography is the institutional standard. Where bespoke visual concepts are generated with AI to fill gaps prior to field commissioning, every AI-generated asset must be photorealistic and completely indistinguishable from professional medium-format editorial photography. If any image looks synthetic, glossy, anatomically flawed, or below institutional publication quality, it must be rejected and regenerated or replaced with licensed documentary photography until it passes all eight gates below:

| # | QC Gate | Pass Standard | Automatic Fail Trigger |
|---|---|---|---|
| 1 | Optical Realism | Natural film/sensor micro-grain, realistic optical depth-of-field roll-off, authentic specular highlights. | Waxy skin, "plastic" airbrushed surfaces, hyper-sharp artificial HDR sheen. |
| 2 | Anatomical & Pose Fidelity | Exact five-finger hand anatomy, natural gaze alignment, grounded posture, authentic clothing folds. | Merged fingers, uncanny eye symmetry, stiff mannequin smiles, floating objects. |
| 3 | Scientific & Text Integrity | Accurate lab glassware, plausible instrumentation, legible or naturally out-of-focus labels/books. | Garbled AI pseudo-text on manuscripts, instruments, or whiteboards; nonsensical piping/microscopes. |
| 4 | Lighting Physics | Single coherent natural or studio light direction with physically consistent shadow density. | Dual conflicting sun directions, artificial rim-glow halos, inexplicable lens flares. |
| 5 | Chromatic Discipline | Calibrated to Udasina's matte navy/alabaster/mineral-teal/warm-ochre editorial register. | Blockbuster teal-and-orange LUTs, oversaturated neon foliage, purple/magenta atmospheric tints. |
| 6 | Botanical & Geological Truth | Recognisable real-world flora, water refraction, and soil stratification. | Fractal-like melted leaves, impossible river perspectives, repetitive cloned tree canopies. |
| 7 | Tone & Authenticity | Feels like an authentic moment documented at ETH Zurich, Wellcome, or a working biosphere station. | Staged corporate stock vibe, overly dramatic cinematic hero poses, spiritual mysticism. |
| 8 | Crop & Framing Resilience | Clean visual breathing room supporting responsive 4:5 → 4:3 or 16:10 → 4:3 crops without clipping key subjects. | Tightly cramped edges where heads, instruments, or key specimens slice off on mobile. |

#### Explicit Imagery Avoid-List

**Forbidden Subjects:** Silhouette figures meditating at sunrise/sunset; glowing lotus flowers, chakras, or aura halos; incense smoke, singing bowls, or crystals; glowing blue/purple holographic AI brains or floating neural networks; hands cradling a glowing mini-Earth; staged diverse stock-photo models smiling in crisp unused lab coats while pointing at glass boards; lone "guru" portrait iconography.

**Forbidden Treatments:** Purple cosmic nebula gradients; heavy dark-edge vignettes; artificial cyan/gold particle dust; glossy 3D glassmorphism spheres; uncalibrated HDR tone-mapping; diagonal collage masks or jagged torn-paper edges.

#### Image Delivery Specifications (Astro + Free Static Hosting)

| Placement | Desktop Ratio | Mobile Ratio | Responsive srcset Widths (px) | Max Weight Budget (AVIF / WebP) | Loading Priority |
|---|---|---|---|---|---|
| Homepage Hero Plate | 4:5 | 4:3 | 480, 768, 1024, 1280 | ≤ 130 KB / ≤ 170 KB | loading="eager" fetchpriority="high" |
| Section I Wide Editorial | 16:9 | 16:9 | 480, 768, 1024, 1440 | ≤ 110 KB / ≤ 150 KB | loading="lazy" decoding="async" |
| Section III Lab Case Study | 4:3 | 4:3 | 480, 768, 1024 | ≤ 95 KB / ≤ 130 KB | loading="lazy" decoding="async" |
| Section IV Human Health | 4:5 | 4:3 | 480, 768, 1024 | ≤ 110 KB / ≤ 145 KB | loading="lazy" decoding="async" |
| Section V Biosphere Feature | 16:10 | 4:3 | 480, 768, 1024, 1440 | ≤ 120 KB / ≤ 160 KB | loading="lazy" decoding="async" |
| Pillar Hero / Flagship Plate | 4:3 / 4:5 | 4:3 | 480, 768, 1024 | ≤ 100 KB / ≤ 135 KB | Hero: eager; Flagship: lazy |
| ANANTA Studio / Live Still | 16:9 | 16:9 | 480, 768, 1024 | ≤ 85 KB / ≤ 115 KB (cards ≤ 45 KB) | Hero: eager; Grid cards: lazy |
| OpenGraph Social Share | 1.91:1 (1200×630) | — | 1200 (fixed) | ≤ 150 KB (JPEG q=82) | Build-time static asset |

**Pipeline:** Process all local assets at build time through Astro's `<Picture/>` (`astro:assets` + Sharp), outputting AVIF (q=68) primary, WebP (q=80) fallback, and explicit width/height attributes (CLS = 0).

**Focal-Point Governance:** Apply `object-fit: cover` paired with an explicit `focalPoint` field in Astro content collection frontmatter (default 50% 50%; portraits and lab clinicians locked to 50% 25% so heads never crop across desktop-to-mobile ratio shifts).

**Alt-Text Standard:** Concise, objective documentary descriptions (10–25 words) stating subject, scientific context, and setting—e.g., "Two ecological researchers measuring watershed soil-carbon core samples along a misty forested valley transect." Never begin with "Photo of" or "Image of". Purely decorative orbital SVG reticles strictly carry `aria-hidden="true" focusable="false"`.

## 7. Institutional Reference Benchmarks

Seven real-world research institutions, foundations, and scientific academies benchmark the Udasina Foundation design direction—validating exact decisions across Parts 1–4 while identifying specific pitfalls to avoid.

| Institution & URL | Specific Design Quality to Borrow (Tied to This System) | One Thing Explicitly NOT to Borrow |
|---|---|---|
| Santa Fe Institute — https://www.santafe.edu | Interdisciplinary complexity positioning & dark/light editorial authority: validates Udasina's alternating #F7F8FA / #FFFFFF / #07172B cadence and non-commercial research-theme card architecture (Part 2 & Part 3). | Dense legacy sub-page text walls and uneven navigation hierarchies that bury newer research initiatives. |
| Wellcome Trust — https://wellcome.org | Calm mission-led whitespace & frictionless collaboration pathways: validates Section IV–V human/planetary storytelling, strict WCAG AA contrast discipline, and Section VII's 4-pathway grant/fellowship matrix. | High-chroma consumer-campaign accent bursts (bright yellows/corals) that would break Udasina's sober navy/gold/teal seal harmony. |
| Institute for Advanced Study (IAS) — https://www.ias.edu | Classical serif scholarship & archival gravitas: validates our Newsreader editorial display hierarchy, italic epigraph cadence (Section I's Guiding Philosophy ledger), and unhurried printed-monograph rhythm. | Traditional university news-ticker density that compresses vertical breathing room on smaller screens. |
| Max Planck Society — https://www.mpg.de/en | Multi-discipline catalogue architecture & documentary lab photography: validates organising 13 distinct pillars into structured thematic clusters (Part 3) paired with realistic, anti-stock laboratory and field imagery (Part 4). | Bureaucratic multi-tier portal mega-menus and heavy link density in the top header bar. |
| The Royal Institution — https://www.rigb.org | Institutional heritage seamlessly powering a premier YouTube lecture channel: directly validates ANANTA's dark broadcast studio positioning (Part 3)—proving an academy can run a major public YouTube channel with scholarly dignity. | Commercial ticket-sales banners and retail shop promotions competing visually with scientific lecture content. |
| ETH Zurich — https://ethz.ch/en.html | Swiss architectural grid precision & typographic discipline: validates our 1320px 12-col grid, 1px #D8E0E8 structural hairlines, IBM Plex Sans tabular-nums, and restrained motion cadence (Parts 1, 2 & 4). | Stark monochrome coldness that omits the subtle classical heritage warmth provided by Udasina's #D49B27 / #8A5E08 gold accents. |
| Allen Institute — https://alleninstitute.org | Open-science translational framing & dark-band research spotlights: validates Section III's 4-stage inquiry-to-impact pipeline and Pillar Pages' #07172B Flagship Project spotlight band. | Saturated fluorescent microscopy textures placed directly behind hero typography where contrast degrades. |

### What Puts This Design at Institutional Level

- **Chromatically Derived, Never Invented:** Every single hex token—from #07172B Abyssal Navy to #8A5E08 Antique Ochre and #0B727B Biosphere Teal—traces directly back to the unmodified seal artwork while clearing strict WCAG 2.1 AA/AAA ratios across light and dark grounds.
- **Protected Brand Architecture:** The original seal is never distorted, recoloured, or clipped onto dark backgrounds; it sits flush in the #FFFFFF masthead and formally inside a gold-bordered Archival Seal Plate on #07172B.
- **Mathematically Closed Grids:** Even a prime number (13 research pillars and 13 ANANTA playlists) resolves cleanly into zero-orphan grids (2 + 13 = 15 on desktop; 13 + 1 = 14 on tablet; closed 3/2/2/2 cluster bands on the index).
- **Editorial Typography With Restraint:** Newsreader + IBM Plex Sans pairs classical italic epigraphs (≤3 words in display lines) with tabular-nums scientific rigour and a strict 65ch prose ceiling.
- **Semantic Accessibility by Default:** Every interactive button pairs a meaningful Lucide icon (1.75px stroke) with an explicit text label—zero bare arrows, zero icon-only mysteries, zero placeholder contrast traps.
- **Radical Pre-Launch Honesty:** ANANTA builds credibility through its 5-level syllabus, 52-week cadence, and structured broadcast slates rather than fake thumbnails, dead YouTube links, or invented view counts—and flips cleanly to live video via one Astro config flag.
- **Zero-Bloat Static Performance:** Build-time AVIF/WebP optimisation, GPU-composited micro-motion respecting `prefers-reduced-motion`, and a ≤ 8 KB total JS budget deliver instant global access even on constrained bandwidth.

## 8. Design-Token Summary (Astro + Tailwind)

### Drop-In CSS Custom Properties (`src/styles/tokens.css`)

```css
/* ==========================================================================
   UDASINA FOUNDATION — INSTITUTIONAL DESIGN TOKENS (PARTS 1–4)
   WCAG 2.1 AA/AAA Verified · Static Astro + Tailwind Architecture
   ========================================================================== */

:root {
  /* 1. Brand & Accent Colours (Derived Directly From Seal) */
  --color-navy-institutional: #0D2847;   /* Primary headings, CTAs, dark cards */
  --color-navy-abyssal:       #07172B;   /* Dark editorial bands, footer, studio */
  --color-gold-heritage:      #D49B27;   /* Rules, dark-surface gold text (7.30:1 on abyssal) */
  --color-ochre-antique:      #8A5E08;   /* Light-surface gold text (5.70:1 on white) */
  --color-teal-biosphere:     #0B727B;   /* Light-surface links & accents (5.66:1 on white) */
  --color-teal-luminous:      #2FB6BF;   /* Dark-surface links & accents (7.34:1 on abyssal) */

  /* 2. Neutrals & Structural Hairlines */
  --color-ground-alabaster:   #F7F8FA;   /* Default page canvas */
  --color-surface-white:      #FFFFFF;   /* Header, cards, modals, seal substrate */
  --color-border-slate:       #D8E0E8;   /* 1px light-surface hairlines */
  --color-border-dark:        #1E3A5A;   /* 1px dark-surface hairlines */
  --color-border-seal-gold:   rgba(212, 155, 39, 0.40); /* Archival Seal Plate border */
  --color-ink-slate:          #1B2A3B;   /* Primary body text (14.57:1 on white) */
  --color-ink-archive:        #526375;   /* Muted light-surface metadata (6.18:1 on white) */
  --color-ink-silver-mist:    #B6C4D4;   /* Muted dark-surface text (10.15:1 on abyssal) */

  /* 3. Controlled Gradient & Imagery Scrims */
  --grad-orbital: linear-gradient(
    90deg,
    #0D2847 0%,
    #0B727B 42%,
    #2FB6BF 62%,
    #D49B27 100%
  ); /* Max 1 instance per viewport; 2px–3px hairlines & diagram strokes only */
  --scrim-bottom: linear-gradient(
    180deg,
    rgba(7, 23, 43, 0) 45%,
    rgba(7, 23, 43, 0.88) 100%
  );
  --scrim-badge:  rgba(7, 23, 43, 0.92);
  --scrim-drawer: rgba(7, 23, 43, 0.56);

  /* 4. Typography Families */
  --font-serif: 'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif;
  --font-sans:  'IBM Plex Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;

  /* 5. Responsive Type Scale (Mobile-First Values; Desktop Overrides Below) */
  --text-hero:     2.375rem;  /* 38px M -> 60px D */
  --leading-hero:  1.12;
  --tracking-hero: -0.02em;

  --text-h1:       2rem;      /* 32px M -> 48px D */
  --leading-h1:    1.16;
  --tracking-h1:   -0.015em;

  --text-h2:       1.625rem;  /* 26px M -> 36px D */
  --leading-h2:    1.22;
  --tracking-h2:   -0.01em;

  --text-h3:       1.25rem;   /* 20px M -> 24px D */
  --leading-h3:    1.30;
  --tracking-h3:   -0.005em;

  --text-h4:       1rem;      /* 16px M -> 18px D */
  --leading-h4:    1.38;
  --tracking-h4:   0em;

  --text-body:     1rem;      /* 16px M -> 17px D */
  --leading-body:  1.62;

  --text-small:    0.8125rem; /* 13px M -> 14px D */
  --leading-small: 1.48;
  --tracking-small: 0.005em;

  --text-eyebrow:     0.6875rem; /* 11px M -> 12px D */
  --leading-eyebrow:  1.36;
  --tracking-eyebrow: 0.12em;

  --measure-prose: 65ch;

  /* 6. Layout, Container & Vertical Section Rhythm */
  --container-max:      1320px;
  --container-pad:      20px;  /* 20px M -> 32px T -> 40px D */
  --grid-gap:           16px;  /* 16px M -> 24px T -> 32px D */
  --header-height:      64px;  /* 64px M -> 76px D */
  --utility-bar-height: 32px;  /* Desktop >= 1024px only */
  --section-py:         60px;  /* 60px M -> 80px T -> 112px D */
  --section-py-dark:    64px;  /* 64px M -> 88px T -> 128px D */
  --logo-clearspace:    16px;  /* 16px M -> 24px D (min 0.25 x seal diameter) */

  /* 7. Border Radii */
  --radius-sm:   4px;   /* Status pills, badges */
  --radius-md:   6px;   /* Buttons, inputs, icon housings */
  --radius-lg:   8px;   /* Pillar cards, playlist cards, editorial plates */
  --radius-xl:   10px;  /* Feature panels, ANANTA form/preview frames */
  --radius-seal: 12px;  /* Archival Seal Plate on dark surfaces */

  /* 8. Elevation Shadows */
  --shadow-card:          0 1px 2px rgba(7, 23, 43, 0.03);
  --shadow-card-hover:    0 10px 24px rgba(13, 40, 71, 0.08);
  --shadow-header-scroll: 0 4px 16px rgba(7, 23, 43, 0.06);
  --shadow-seal-plate:    0 8px 24px rgba(0, 0, 0, 0.22);

  /* 9. Iconography & Focus Tokens */
  --stroke-button:  1.75;
  --stroke-feature: 1.5;
  --focus-light:    2px solid #0B727B;
  --focus-dark:     2px solid #2FB6BF;
  --focus-offset:   3px;

  /* 10. Motion Durations & Easings */
  --ease-institutional: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-focus:     120ms;
  --duration-filter:    180ms;
  --duration-hover:     200ms;
  --duration-rail:      220ms;
  --duration-accordion: 240ms;
  --duration-drawer:    280ms;
  --duration-reveal:    450ms;
  --duration-orbital:   1200ms;
  --reveal-distance:    12px;
  --reveal-stagger:     50ms;
  --reveal-stagger-max: 200ms;
}

/* Tablet Breakpoint (768px–1023px) */
@media (min-width: 768px) {
  :root {
    --container-pad:   32px;
    --grid-gap:        24px;
    --section-py:      80px;
    --section-py-dark: 88px;
  }
}

/* Desktop Breakpoint (>=1024px) */
@media (min-width: 1024px) {
  :root {
    --text-hero:        3.75rem;   /* 60px */
    --leading-hero:     1.08;
    --tracking-hero:    -0.025em;

    --text-h1:          3rem;      /* 48px */
    --leading-h1:       1.12;
    --tracking-h1:      -0.02em;

    --text-h2:          2.25rem;   /* 36px */
    --leading-h2:       1.18;
    --tracking-h2:      -0.015em;

    --text-h3:          1.5rem;    /* 24px */
    --leading-h3:       1.28;
    --tracking-h3:      -0.01em;

    --text-h4:          1.125rem;  /* 18px */
    --leading-h4:       1.35;
    --tracking-h4:      -0.005em;

    --text-body:        1.0625rem; /* 17px */
    --leading-body:     1.65;

    --text-small:       0.875rem;  /* 14px */
    --leading-small:    1.50;

    --text-eyebrow:     0.75rem;   /* 12px */
    --leading-eyebrow:  1.33;
    --tracking-eyebrow: 0.14em;

    --grid-gap:         32px;
    --header-height:    76px;
    --section-py:       112px;
    --section-py-dark:  128px;
    --logo-clearspace:  24px;
  }
}

@media (min-width: 1280px) {
  :root {
    --container-pad: 40px;
  }
}
```

### Tailwind Theme Mapping Notes

**Tailwind v4 (`@theme` in `src/styles/global.css`, recommended for Astro 5+):** Map CSS custom properties directly inside `@theme` so utility classes stay semantic and single-sourced:
- **Colours:** `--color-navy: var(--color-navy-institutional);`, `--color-abyssal: var(--color-navy-abyssal);`, `--color-gold: var(--color-gold-heritage);`, `--color-ochre: var(--color-ochre-antique);`, `--color-teal: var(--color-teal-biosphere);`, `--color-teal-luminous: var(--color-teal-luminous);`, `--color-alabaster: var(--color-ground-alabaster);`, `--color-hairline: var(--color-border-slate);`, `--color-hairline-dark: var(--color-border-dark);`, `--color-ink: var(--color-ink-slate);`, `--color-archive: var(--color-ink-archive);`, `--color-mist: var(--color-ink-silver-mist);` — producing clean utilities like `bg-abyssal`, `text-navy`, `text-ochre`, `border-hairline`, and `border-hairline-dark`.
- **Fonts:** `--font-serif: var(--font-serif);` (`font-serif` → Newsreader) and `--font-sans: var(--font-sans);` (`font-sans` → IBM Plex Sans).
- **Container & Motion:** `--container-institutional: 1320px;` (`max-w-[var(--container-max)]`) and `--ease-institutional: cubic-bezier(0.22, 1, 0.36, 1);` (`ease-institutional`).

**Tailwind v3 (`tailwind.config.mjs`):** Mirror the exact same semantic keys under `theme.extend.colors`, `theme.extend.fontFamily` (`serif: ['Newsreader Variable', 'Newsreader', 'Georgia', 'serif']`, `sans: ['IBM Plex Sans', 'system-ui', 'sans-serif']`), `theme.extend.maxWidth` (`institutional: '1320px'`), and `theme.extend.transitionTimingFunction` (`institutional: 'cubic-bezier(0.22, 1, 0.36, 1)'`), pairing with a small `.bg-orbital` utility for `--grad-orbital` so the gradient remains consciously invoked and audited.

Parts 1 through 4 together constitute the complete, implementation-ready visual and architectural design direction for the Udasina Foundation website—spanning seal-derived colour governance, editorial typography, responsive homepage orchestration, the 13-pillar taxonomy and page template, the ANANTA pre-launch and live broadcast architecture, motion and documentary imagery standards, institutional benchmarks, and developer-ready Astro + Tailwind design tokens.
---

## Build integration notes (buildbold)

- **Tokens first:** drop the Section 8 CSS variables into `src/styles/tokens.css` and wire the Tailwind v4 `@theme` mapping exactly as specified; every component consumes tokens, never raw hex.
- **Phase 1 fit:** everything specified here is static CSS + ≤8 KB vanilla JS (drawer, cluster filter, reveal observer, notify form) — fully compatible with Astro + Cloudflare Pages free hosting and the ₹18,000 Phase 1 scope. The 13 pillar pages come from one template driven by structured content data.
- **ANANTA:** implement the coming-soon state now (production slate, 52-week cadence diagram, PL-01–PL-13 syllabus cards, notify form via Web3Forms to the foundation inbox). The `anantaLive` flag flips to live video later — no redesign. No YouTube link, subscribe button, or red play-button branding until Sarika's channel exists.
- **Stats honesty:** hero/pillar numbers must come from Sarika's approved content (ChatGPT content pack). Where no real figure exists, use the "Programme in Formation" state — never invent studies, sites, or datasets.
- **Imagery pipeline:** Sarika supplies photos or approves the stock/AI direction per Section 6(b); every image passes the 8-gate QC and the delivery-size table (Astro `<Picture/>`, AVIF/WebP, focal points in frontmatter) before it ships.
- **Logo handling in build:** ship the original JPG artwork untouched; header lockup at 60px/52px beside the HTML wordmark as specified; footer and dark bands use the Archival Seal Plate; favicon by framing/cropping only.
