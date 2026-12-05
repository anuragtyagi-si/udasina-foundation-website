> **Stage 2 (Redesign v2) supersedes the figures below where they differ:** 20 indexable pages plus a noindex `404.html`, 20 SEO rows, generated v2 imagery only (no Unsplash), Newsreader + Plus Jakarta Sans variable fonts. See README "Stage 2" and [imagery QC](imagery-qc.md).

# Phase 1 production verification — final Gemini revision

Verified 5 December 2026 against the static build and [live GitHub Pages site](https://anuragtyagi-si.github.io/udasina-foundation-website/). Code was pushed directly to main as requested. The Pages build/deploy workflow passed. No custom domain was connected.

## Outcome

- `npm run build`: passes; Astro reports 0 errors, 0 warnings, 0 hints; 19 pages generated.
- `npm audit`: **0 vulnerabilities**, including 0 high/critical; lockfile committed.
- GitHub Pages and Cloudflare root builds both verified. Live robots, sitemap index and all 19 page URLs return HTTP 200.
- Generated-page verification checks exact 19 metadata pairs, one H1, heading order, canonical/OG/Twitter URLs, NGO/WebSite JSON-LD, 13 BreadcrumbLists, internal page links and image alt attributes.
- Client logo SHA-256 matches the supplied original byte-for-byte. The social image is 1200×630 and preserves its artwork within a resized layout.
- No third-party scripts, font calls or trackers; secret-pattern grep found no private keys, AWS identifiers, GitHub tokens or Stripe secret keys. `.env`, `.env.local` and `.env.production` are ignored. The contact destination key remains the explicit public placeholder.

## Final design and ANANTA verification

- Supplied `docs/design-direction.md` is saved verbatim (SHA-256 matches attachment).
- Exact primary tokens: navy `#0D2847`, gold `#D49B27`, teal `#0B727B`; companion light/dark tokens, protected seal plate and subtle motion applied.
- Newsreader 400/500 + 400 italic and IBM Plex Sans are self-hosted through Fontsource with swap. Static Newsreader faces avoid the unnecessary optical/weight-axis variable payload while keeping the requested design. Three live-page font/crop checks confirm actual faces, not fallback.
- Four research clusters and 13 template-driven pillar pages remain intact. A scoped dark-surface token fixes flagship copy to Silver Mist on Abyssal Navy (browser-measured 10.15:1).
- ANANTA remains Coming Soon with empty production episodes and null channel; four stateful modules flip through config/data only. Missing launch data/unsafe destinations fail the build. YouTube is click-to-load, never loaded in prelaunch.
- An isolated fixture build exercised live broadcast/playlist/level/notify, Home/pillar state, NGO sameAs and scoped iframe CSP, then restored prelaunch data/output. Synthetic fixture content is not shipped.
- `npm run test:ananta`: 4 passed. `npm run test:contact`: 5 passed. Latest static verification: 19 pages, 1,745 local references, all 19 exact SEO rows.
- All applicable gates pass for each photo/identity/vector asset: [full per-image eight-gate matrix](imagery-qc.md). Original photos/logo remain untouched. Responsive derivatives are AVIF/WebP, with source-specific quality and explicit editorial/card focal points.
- Production-preview browser regression passed 360/768/1440px: caption containment, no overflow/clipping, 4:3 tablet frames, header/filter/skip-link keyboard behavior, reduced motion and no-send forms. Final targeted retest confirms card focal framing and final font delivery; unaffected regression assertions were retained from earlier runs.
- [Final annotated recording](https://app.devin.ai/sessions/f0b6accbd71f483b97acfe27372f05ce?testRecording=1292f4c0-bbe9-4276-a53f-f5375daa6a85).

## Lighthouse — actual results

Lighthouse 12.8.2, separate headless Chrome, default mobile emulation/simulated throttling against static production output. Lab scores, not field Core Web Vitals. Latest runs, not historical maxima.

| Target | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Local production Home | 97 | 100 | 100 | 100 |
| Local production ANANTA | 99 | 100 | 100 | 100 |
| Local production Pillar 03 | 99 | 100 | 100 | 100 |
| Live Home — 08:30:14 UTC | **100** | **100** | **100** | **100** |
| Live ANANTA — 08:30:30 UTC | **99** | **100** | **100** | **100** |
| Live Pillar 03 — 08:30:47 UTC | **100** | **100** | **100** | **100** |

Live measurements above use [the published Gemini implementation](https://github.com/anuragtyagi-si/udasina-foundation-website/commit/18f339425863800b0349e7673b1efdfc5c854c3d), whose [Pages deployment passed](https://github.com/anuragtyagi-si/udasina-foundation-website/actions/runs/47499175743). All 19 live routes return HTTP 200; deployed CSS hashes, logo, OG, robots and sitemap match the current build. Home FCP/LCP are 1.3/1.7s, CLS 0.004 and TBT 0ms. ANANTA LCP is 1.8s; Pillar 03 LCP is 1.3s. All four targets are met. The final follow-up only clarifies two photo alt descriptions and records this verification; it changes no styling, font assets or interaction code. An initial unoptimised-variable-font pass was below target (88–90 performance); smaller static Fontsource faces fixed that actual bottleneck without changing the required type families.

Command (Node 24 loaded through NVM):

```sh
npx --yes lighthouse@12.8.2 https://anuragtyagi-si.github.io/udasina-foundation-website/ \
  --chrome-flags='--headless --no-sandbox --disable-dev-shm-usage' \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output=html --output-path=./lighthouse-report
```

## Numbered Security & SEO verification table

“Pending-at-launch” means implementation/documentation is prepared but the external service, real identity or production setting is not enabled or verified yet. It is not a claim of completion.

| Item | Status | Verification / remaining reason |
| --- | --- | --- |
| Security 1 — HTTPS / HSTS | **Pending-at-launch** | GitHub preview is HTTPS with GitHub's platform HSTS. Requested max-age=31536000/includeSubDomains is configured in `_headers`; custom file applies only on Cloudflare. |
| Security 2 — security headers | **Pending-at-launch** | Strict generated CSP with SHA-256 hashes, no unsafe-inline, Web3Forms form-action, nosniff, Referrer/Permissions policies, frame-ancestors none, XFO DENY and COOP prepared. Verify actual Cloudflare responses at launch; GitHub ignores this file. |
| Security 3 — secrets / ignored env | **Done** | Secret-pattern grep clean; no real credential in source/client. `.env*` ignored, credential-free example exception only. Public form key is the marked placeholder. |
| Security 4 — hardened contact | **Pending-at-launch** | Honeypot, required/email/length validation and honest no-send placeholder state implemented. Turnstile and provider-side validation with a real inbox must be configured/tested at launch. |
| Security 5 — dependencies | **Done** | Audit: 0 vulnerabilities; committed lockfile; weekly npm/Actions Dependabot configuration and enablement instructions. |
| Security 6 — scripts / fonts / analytics | **Pending-at-launch** | No third-party scripts/trackers; fonts self-hosted with swap. Cloudflare cookieless analytics intentionally has no beacon/fake token; real configuration is deferred. |
| Security 7 — launch operations | **Pending-at-launch** | README covers Porkbun DNSSEC, Full (Strict), Always Use HTTPS, Bot Fight Mode and registrar 2FA; external settings not changed. |
| SEO 1 — semantics / headings | **Done** | Semantic landmarks, one H1 and no skipped heading levels checked on all 19 generated pages. |
| SEO 2 — metadata / OG | **Done** | Every title/description matches Premium v2's 19-row table; canonical, Open Graph, Twitter cards and 1200×630 logo composite verified. |
| SEO 3 — sitemaps / robots | **Done** | Live robots references sitemap.xml; index references sitemap-0.xml containing all 19 canonical page URLs; all return 200. |
| SEO 4 — JSON-LD | **Pending-at-launch** | NGO (Organization subtype), WebSite and 13 BreadcrumbLists validated. ANANTA sameAs placeholder is intentionally empty until the official YouTube URL is confirmed. |
| SEO 5 — performance | **Done** | Latest Gemini live Lighthouse: Home 100/100/100/100; ANANTA 99/100/100/100; Pillar 03 100/100/100/100. Astro responsive AVIF/WebP, lazy below-fold images, self-hosted swap fonts and small external interaction scripts. Field CWV is not yet available. |
| SEO 6 — URLs / internal links | **Done** | Descriptive trailing-slash research URLs; all generated internal page links resolve. Related pillars, programme context, ANANTA playlists and collaboration are linked without invented Phase 2 routes. |
| SEO 7 — accessibility | **Done** | Alt attributes, AA contrast/focus/skip link, reduced-motion support; Lighthouse accessibility 100. Responsive and keyboard browser checks supplement automated checks; this is not a formal WCAG certification. |
| SEO 8 — search ownership | **Pending-at-launch** | README gives Search Console DNS verification and sitemap submission, plus optional Bing Webmaster. No domain ownership token is fabricated. |

## Pages

All paths below are relative to `/udasina-foundation-website/` on GitHub Pages (root-relative on Cloudflare).

| Page | Path |
| --- | --- |
| Home | `/` |
| About Us | `/about/` |
| Research Pillars | `/research/` |
| Consciousness, Resonance & Bioinformation | `/research/consciousness-resonance-and-bioinformation/` |
| Multilayer Human Bioinformation | `/research/multilayer-human-bioinformation/` |
| Water–Consciousness–Genome Axis | `/research/water-consciousness-genome-axis/` |
| Bioinformation & Multiscale Healing | `/research/bioinformation-and-multiscale-healing/` |
| Floral Bioinformation | `/research/floral-bioinformation/` |
| Traditional Systems Biology | `/research/traditional-systems-biology/` |
| Food & Conscious Living | `/research/food-and-conscious-living/` |
| Bio-Circularity | `/research/bio-circularity/` |
| Planetary Regeneration | `/research/planetary-regeneration/` |
| Pollution Control | `/research/pollution-control/` |
| Nature-Based Regeneration | `/research/nature-based-regeneration/` |
| Knowledge & Scientific Communication | `/research/knowledge-and-scientific-communication/` |
| Conscious & Ethical AI | `/research/conscious-and-ethical-ai/` |
| ANANTA | `/ananta/` |
| Get Involved | `/get-involved/` |
| Contact | `/contact/` |

## Principal files

- Supplied inputs: `public/logo.jpg`, `docs/source-content.md`, `docs/content-pack.md`, `docs/trends-pack.md`, `docs/build-plan.md`.
- Shared system: `src/layouts/Layout.astro`, `src/styles/global.css`, `src/components/{Action,Photo,PageHero,PillarCard,PillarExplorer}.astro`.
- Structured content: `src/data/{content.json,pillars.ts,episodes.ts}`, `scripts/import-content.py`.
- Routes: `src/pages/index.astro`, `about.astro`, `ananta.astro`, `get-involved.astro`, `contact.astro`, `research/index.astro`, `research/[slug].astro`, `robots.txt.ts`.
- Imagery: `src/assets/{laboratory,forest}.jpg`, `public/og-image.png`; illustrative local photographs with credits. No AI-generated imagery.
- Delivery/security: `astro.config.mjs`, `.github/workflows/deploy.yml`, `.github/dependabot.yml`, `public/_headers`, `scripts/security-headers.mjs`, `.gitignore`, `package.json`, `package-lock.json`, `tsconfig.json`, `README.md`.

## Design comparison and editorial integrity

Broad research areas, Allen, HHMI, Wellcome Leap and Flatiron/Simons informed the research hierarchy, restrained editorial typography, grouped navigation and method/output transparency. Real locally hosted photography, consistent spacing, navy/ivory contrast and restrained gold/teal were used instead of wellness imagery or gradients. MIT Media Lab groups returned 403. This is a qualitative design comparison, not an assertion of equal institutional scale or facilities.

All projects/output lists remain proposed/planned. Pillar 3 is client-polished; pillars 1, 2 and 4–13 remain marked draft pending client review. No fabricated people, partnerships, findings, episodes, testimonials or contact details. ANANTA stays Coming Soon and the contact form sends nothing until configured.

## Not completed / launch-only inputs

Real Web3Forms destination and delivery testing; Turnstile; verified Foundation contact information; ANANTA channel/sameAs/notification service; approved client photos and editorial review; Cloudflare header activation, analytics and DNS/security toggles; custom domain and search verification. These require confirmed client inputs or launch configuration and have not been represented as complete.
