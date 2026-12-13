# Udasina Foundation — Phase 1

Static institutional website: Astro, TypeScript, Tailwind, self-hosted Newsreader/Plus Jakarta Sans and Lucide icons. Twenty indexable pages plus a `noindex` 404; no runtime framework, tracker, external font request or invented institutional achievement. ANANTA is **Coming Soon**.

## Development

Use Node.js 24 LTS, matching CI.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Local path: `/udasina-foundation-website/`. Build runs Astro checking, generates 24 indexable pages and `404.html`, optimises images, generates sitemaps and hash-based CSP headers into `dist/`. Commit `package-lock.json`; CI uses `npm ci`. Run `npm audit` before shipping updates. Weekly npm and Actions Dependabot updates are configured; enable Dependabot alerts/security updates in repository **Settings → Code security**.

## Pages and editing

Home, About, Research index, 13 pillar details, ANANTA, Publications, Products & Services, Webinar Series, UDASINA Missions, Get Involved, Contact and Privacy (24 indexable pages). Pillar URLs are descriptive, e.g. `/research/water-consciousness-genome-axis/`.

| File | Purpose |
| --- | --- |
| `docs/source-content.md` | Original client source |
| `docs/content-pack.md` | Premium v2 final copy and exact 19-row SEO table |
| `docs/trends-pack.md` | Clusters, benchmarks and research-template patterns |
| `docs/design-direction.md` | Final Gemini visual authority; exact palette/type override earlier packs |
| `docs/imagery-qc.md` | All eight gates checked per shipped image |
| `docs/build-plan.md` | Phase 1 scope |
| `scripts/import-content.py` | Import final pack: `python3 scripts/import-content.py` |
| `src/data/content.json` | Imported page copy and exact SEO metadata |
| `src/data/pillars.ts` | Clusters, draft questions/methods/outputs and related pillars |
| `src/pages/research/[slug].astro` | One template for all 13 pillars |
| `src/data/episodes.ts` | Typed, empty Phase 2 episode model |
| `src/layouts/Layout.astro` | Navigation, metadata, NGO/WebSite schema, ANANTA sameAs placeholder |
| `src/styles/tokens.css` | Exact Gemini colour/type/spacing/motion tokens |
| `src/styles/design-direction.css` | Final responsive visual system and protected seal plate |
| `src/styles/global.css` | Shared responsive layout and reduced motion |
| `public/logo.jpg` | Unchanged client logo |
| `public/og-image.png` | 1200×630 navy/ivory composite; logo artwork unchanged, layout resizing only |
| `public/favicon.ico`, `public/favicon-32.png`, `public/apple-touch-icon.png` | Sized, local derivatives of the supplied logo |

Pillar 3 uses client-polished copy; 1, 2 and 4–13 remain drafts pending client review. Research method/milestone/output extensions are proposed editorial material, not completed research or efficacy claims. No invented people, partners, publications, datasets, results or episodes. Phase 2 programmes appear in their related pillar context, not fabricated programme pages.

## GitHub Pages

`.github/workflows/deploy.yml` builds/deploys on push to `main`. Enable Actions and set **Settings → Pages → Source → GitHub Actions**. Default configuration:

- `SITE_URL=https://anuragtyagi-si.github.io`
- `BASE_PATH=/udasina-foundation-website`
- Preview: <https://anuragtyagi-si.github.io/udasina-foundation-website/>

GitHub Pages provides HTTPS but **ignores `_headers`**. Custom HSTS/security headers are pending-at-launch on Cloudflare, not active on this preview. No custom domain is connected.

## Cloudflare Pages

Connect this repository/main, build `npm run build`, output `dist`, Node 24 (`NODE_VERSION=24`). Set `SITE_URL` to the actual HTTPS hostname and `BASE_PATH=/`. Rebuild after changing hostname/base and inspect canonical/OG/schema URLs, robots and sitemaps. Do not connect `udasinafoundation.org` without approval.

Deploy generated `dist/_headers`, not only its source: the build adds exact SHA-256 hashes for any executable inline script (JSON-LD is data and is not hashed; the current build has no inline scripts, so no hashes), and adds third-party hosts only for services the built pages actually load (see Stage 2 below). CSP uses `default-src 'self'`; no unsafe-inline/unsafe-eval; same-origin scripts/styles/fonts; Web3Forms-only submission/connect permission; frame-ancestors none; object-src none; base-uri self; upgrade-insecure-requests. Also: HSTS `max-age=31536000; includeSubDomains`, nosniff, strict-origin-when-cross-origin, camera/microphone/geolocation disabled, X-Frame-Options DENY and COOP same-origin. Verify actual production responses with `curl -I` and the browser console. Rebuild rather than weakening CSP when markup changes. Review Cloudflare's response-header limit if significantly expanding structured data.

## Contact and remaining inputs

Endpoint: `https://api.web3forms.com/submit`; source key: `REPLACE_WITH_WEB3FORMS_KEY`. Supply a verified **public** destination access key as `PUBLIC_WEB3FORMS_ACCESS_KEY` (GitHub Actions repository variable or Cloudflare build variable), then rebuild. This is a public identifier, not a private API token. With the placeholder, valid attempts explain nothing was sent and make no request. The action and hidden `access_key` remain wired to Web3Forms; only replacing the key is needed to enable delivery. All editable fields and the submit button start in a disabled fieldset and are enabled only after the JavaScript submission guard is installed, so disabling JavaScript cannot post the placeholder or personal details. Required/type/maxlength validation, Web3Forms `botcheck` honeypot and text-only status feedback are present. Keep provider-side validation/abuse protection enabled too.

**Pending-at-launch:** enable hCaptcha through the supported Web3Forms integration (see Stage 2 below) and verify server-side token validation; never broadly relax CSP. Test success, provider failure and spam blocking against the real inbox. Publish a privacy/retention notice reflecting actual Foundation handling before collecting enquiries.

Confirm Foundation email, phone, address, ANANTA YouTube URL, notification service, research leads/governance/funding, programme details and client photos. Unverified contact details show only “To be confirmed”, never raw source placeholders. ANANTA notify is honestly disabled. Configure the verified channel in `src/data/ananta.ts`; the layout derives `sameAs` from that same source only when live. The episode array is intentionally empty. See the data-only launch procedure below.

## Launch security — pending-at-launch

1. Enable **DNSSEC at Porkbun** with Cloudflare's correct DS records after final DNS setup; verify validation.
2. Set Cloudflare SSL/TLS **Full (Strict)**, validate the origin certificate and enable **Always Use HTTPS**.
3. Verify HSTS/all security headers on the final host; every relevant subdomain must support HTTPS before relying on includeSubDomains.
4. Enable **Bot Fight Mode** only after two days of clean uptime monitoring (see `docs/launch-runbook.md`, section 5), where supported by the selected product/plan; then test legitimate users/crawlers.
5. Enable registrar account **2FA**, protect recovery and review Cloudflare/GitHub security.
6. Configure and test **hCaptcha** (Web3Forms' shared sitekey); restrict the public form key to final domains where supported.
7. **Cloudflare Web Analytics:** off by default. Set `PUBLIC_CF_ANALYTICS_TOKEN` to the real site token at launch; the beacon and its CSP hosts are then added by the build. Avoid duplicate injection through the Cloudflare dashboard.

Never commit private keys, inbox credentials or private API tokens. `.gitignore` covers `.env` and `.env.*`; only a credential-free `.env.example` is permitted. Never put private credentials in PUBLIC_ variables.

## Launch SEO — pending-at-launch

1. Rebuild for the approved HTTPS hostname and verify all canonical/OG/Twitter/NGO/WebSite URLs. Pillars include BreadcrumbList. Validate the 1200×630 social preview.
2. In [Google Search Console](https://search.google.com/search-console/), add the final domain property, publish its exact DNS TXT verification record through the authorised DNS provider and verify ownership. No fake verification token.
3. Submit `https://FINAL-HOST/sitemap.xml`: this generated index references `sitemap-0.xml` with all 24 indexable pages. Robots references sitemap.xml. Inspect home/a pillar, request indexing and monitor crawl errors/Core Web Vitals.
4. Optionally verify [Bing Webmaster Tools](https://www.bing.com/webmasters/) ownership (or import Search Console) and submit the same sitemap.
5. Add ANANTA sameAs only when its official channel is confirmed.

## Photography and benchmark polish

### Final design authority

`docs/design-direction-v2.md` is the supplied Gemini v2 direction and is the design authority; it supersedes `docs/design-direction.md`. Its tokens live in `src/styles/tokens-v2.css` (navy `#021841`, gold `#E69D0F`, teal `#0293A1`), components in `src/styles/v2.css`. Newsreader and Plus Jakarta Sans are self-hosted variable fonts through Fontsource with swap.

### ANANTA: switch to live through data, not template edits

1. Add **confirmed** published episodes to `src/data/episodes.ts`, including an imported, licensed/QC-approved local `poster`, actual `date`, valid `youtubeId`, level and playlist. Keep unconfirmed records `planned`.
2. In `src/data/ananta.ts`, set the verified `channelUrl`, `featuredYoutubeId`, and relevant `playlistUrls`/`levelUrls`; change `anantaLive` to `true`. Missing channel/featured episode/poster/date or unsafe URLs fail the build instead of exposing a broken live state.
3. Rebuild. The shared slate becomes a click-to-load local-poster video façade; playlist/level modules derive available counts from published data and show watch links only for populated destinations; launch notifications become episode-digest requests; the YouTube subscribe link and NGO `sameAs` appear. Home and pillar blocks use the same state. No fake view counts, runtimes or channel URLs.
4. The privacy-enhanced `youtube-nocookie.com` iframe is created **only after a visitor clicks Watch**. Prelaunch HTML has no iframe, remote thumbnail or active channel link. Generated Cloudflare CSP permits only that frame host in live builds and uses `frame-src 'none'` otherwise. GitHub Pages still ignores `_headers`.
5. Notification collection is independently disabled (`notificationsEnabled: false`). Enable it only after the real Foundation Web3Forms destination, privacy/retention practice and notification workflow are confirmed; set `PUBLIC_WEB3FORMS_ACCESS_KEY`. Without both readiness inputs, form controls are disabled and no address is captured or sent. Web3Forms relays enquiries; this site does **not** claim to implement a mailing-list/unsubscribe service.

The 52-cell cadence and five learning labels are explicitly **proposed**, not confirmed release dates, produced episodes, approved allocations or an operational studio. No new institutional claims, legal-policy links, research PDFs or imaginary facilities are invented to fill the design mock-up.

All photography is the supplied generated v2 set in `src/assets/v2` (16 masters), mapped to placements in `src/data/plates.ts` and rendered through `src/components/Plate.astro`. No third-party or stock imagery is used and no credit lines appear on pages. Provenance is in [image credits](docs/image-credits.md); placements, crops, exported sizes and master-resolution limits are in [imagery QC](docs/imagery-qc.md).

Benchmarks inspected: Broad Institute research areas, Allen Institute, HHMI, Wellcome Leap and Flatiron/Simons; MIT Media Lab groups returned 403. Applied research-led hierarchy, grouped navigation, real credited photography, method/output transparency, refined editorial typography and generous navy/ivory layouts rather than wellness imagery/gradients. This does not imply comparable institutional scale, facilities or achievements.

## Verification

Run `npm run build`, `npm run verify:site`, `npm run test:contact`, `npm run test:ananta` and `npm audit` before publication. The site audit checks all 24 indexable pages and the noindex 404, approved SEO rows, internal links and anchors, local image/font assets, OG/Twitter tags, icons, robots and sitemap URLs under the configured base. With a file-only server serving `dist` beneath the deployment base (no SPA fallback), use `npm run verify:site -- --serve-origin http://127.0.0.1:4173` to also request every resolved URL. The verification script uses Python 3's standard library; the application itself remains a Node 24/Astro build. Contact tests exercise the real submission script with stubbed provider responses; they never send messages to Web3Forms. Inspect generated headers and secret patterns before publication. `docs/verification.md` records actual Lighthouse scores, verification and launch-only gaps. Lab Lighthouse scores are not field Core Web Vitals guarantees; monitor real-user data after launch.

## Enquiry status gating

Until a verified Web3Forms key is supplied, the site does not solicit enquiries: Contact shows a single line, "The Foundation's enquiry desk opens with its public launch.", and Get Involved, Home and pillar pages show passive status instead of registration or collaboration CTAs. No unverified contact details are published.

To open enquiries, build with `PUBLIC_WEB3FORMS_ACCESS_KEY=<verified key>` (see `src/data/enquiries.ts`). The form, its validation, honeypot and the upstream CTAs are then rendered automatically. Verify real delivery and the failure states before launch.

The ANANTA notification form is rendered only when ANANTA is live, `notificationsEnabled` is true and the key is set.

## Stage 2: captcha, analytics, fallback route, privacy and 404

- **hCaptcha (Web3Forms' native captcha).** The widget and `https://js.hcaptcha.com/1/api.js` render only when the form is open **and** `PUBLIC_HCAPTCHA_SITE_KEY` is set at build time; see `src/data/enquiries.ts`. The value **must be Web3Forms' shared free-tier sitekey, `50b2fe65-b00b-4b9e-ad62-3ba471098be2`**. Web3Forms verifies the token server-side against its own hCaptcha account, so a sitekey from a custom hCaptcha account passes in the browser and is then rejected on submission. Both forms (Contact and the ANANTA notification form) refuse to submit without an `h-captcha-response` token ("Please complete the verification check before submitting.") and call `hcaptcha.reset()` after a successful submission and after a provider rejection. With no key the form keeps its honeypot only, and with no Web3Forms key there is no form at all. No key is stored in this repository. Not yet tested against the live provider.
- **Conditional CSP.** `public/_headers` holds the strict default: `script-src 'self'`, `style-src 'self'`, `connect-src 'self' https://api.web3forms.com`, `frame-src 'none'`. `scripts/security-headers.mjs` widens it only for what the built pages load: `https://hcaptcha.com https://*.hcaptcha.com` in `script-src`, `style-src`, `frame-src` and `connect-src` only when a built page includes `js.hcaptcha.com`; `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in `connect-src` only when the analytics beacon is in the build (`PUBLIC_CF_ANALYTICS_TOKEN`); `https://www.youtube-nocookie.com` in `frame-src` only for a live ANANTA build.
- **`style-src-attr 'unsafe-inline'` is added only on builds that load hCaptcha**, by `scripts/security-headers.mjs`, never in the default policy. It permits inline `style` attributes only; `<style>` blocks and inline scripts stay blocked. In a local Chrome test against the generated policy the widget and its challenge also rendered without it, so it is a compatibility allowance and can be removed if the live console stays clean. `public/_headers` also marks `*.pages.dev` hostnames `X-Robots-Tag: noindex`. See `docs/launch-runbook.md` for the go-live sequence.
- **Form preview (no key).** Without `PUBLIC_WEB3FORMS_ACCESS_KEY` the Contact form is rendered as a preview with `data-backend="none"`: no `action`, no access key, no provider host in the page or the CSP. Submitting sends nothing and says so. `info@udasinafoundation.org` is shown as text labelled "Placeholder — mailbox to be confirmed at launch", never as a `mailto:` link.
- **Enquiry types.** Contact lists five types from `src/data/enquiryTypes.ts` (Products, Conferences, Support & Donations, Bio-Well Energy Scan, General). When the form is open they are a required radio group and the email subject is prefixed with the type, e.g. `[Products] Udasina Foundation — Website enquiry`. `contact/?type=Products` (or `Conferences`, `Support`, `Bio-Well`, `General`) preselects one. Enquiry only: no cart, payment or donation system. Web3Forms delivers to the address its access key was created with, so create the key with `contact@udasinafoundation.org`.
- **Enquiry email.** When `PUBLIC_ENQUIRY_EMAIL` holds the Foundation's verified address, Contact shows a `mailto:` link in its hero and the privacy notice names it. Without it Contact shows the confirmed address (`plannedEnquiryEmail` in `src/data/enquiries.ts`) as plain text with a launch note, and no `mailto:` link. Never put an unverified address there.
- **Privacy.** `/privacy/` is linked from the footer ("Privacy & Terms") and from the consent note under the form. Its analytics and spam-protection paragraphs follow the build flags above. Update it if the launch services differ from Web3Forms, hCaptcha and Cloudflare Web Analytics.
 `src/pages/404.astro` builds `404.html`, is `noindex` and is excluded from the sitemap. GitHub Pages and Cloudflare Pages both serve it for unknown paths.
