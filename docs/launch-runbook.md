# Go-live runbook: udasinafoundation.org

Prepared 13 Dec 2026. Nothing has been purchased and no account has been created. Values in `<angle brackets>` are issued by an account console and must be copied from there, not guessed.

Status on 13 Dec 2026: `udasinafoundation.org` returns NXDOMAIN and the .org registry has no record of it, so it was unregistered at the time of the check. The repository builds clean for Cloudflare Pages (section 1).

## Costs

| Item | Cost | Source |
| --- | --- | --- |
| `.org` at Porkbun, first year | US$7.98 | porkbun.com/tld/org, read 13 Dec 2026 (sale price) |
| `.org` renewal, each later year | US$11.84 | Same page |
| Cloudflare (DNS, Pages, SSL, analytics) | Free plan | |
| Zoho Mail Free | Free, if offered at sign-up for the chosen data centre | Zoho states the free plan is limited to select data centres |
| Web3Forms + hCaptcha | Free plan, 250 submissions/month | |
| UptimeRobot | Free plan, 5-minute checks | |

Expected total due on purchase day: **US$7.98**, one year. The cart is the authority: confirm the total there, including any tax or fee line, before paying. Anurag pays with his own card.

## 1. Cloudflare Pages deploy readiness

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None) |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |

Environment variables (Production):

| Variable | Value | Notes |
| --- | --- | --- |
| `NODE_VERSION` | `24` | |
| `SITE_URL` | `https://udasinafoundation.org` | |
| `BASE_PATH` | `/` | |
| `PUBLIC_ENQUIRY_EMAIL` | `contact@udasinafoundation.org` | Set only once the mailbox receives mail |
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | `<access key from Web3Forms>` | Public identifier. Leave unset until step 6 of the sequence; the form stays hidden without it |
| `PUBLIC_HCAPTCHA_SITE_KEY` | `50b2fe65-b00b-4b9e-ad62-3ba471098be2` | Web3Forms' shared hCaptcha site key, from its documentation. A key from your own hCaptcha account fails on submission |
| `PUBLIC_CF_ANALYTICS_TOKEN` | `<Web Analytics site token>` | Optional. Do not also enable the dashboard's automatic injection |

Do not set the Web3Forms or hCaptcha variables for the Preview environment or the GitHub Pages preview, so previews never send real enquiries.

**Headers.** The build writes `dist/_headers` from `public/_headers`. With the variables above it produces:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; script-src 'self' https://hcaptcha.com https://*.hcaptcha.com https://static.cloudflareinsights.com; style-src 'self' https://hcaptcha.com https://*.hcaptcha.com; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com https://hcaptcha.com https://*.hcaptcha.com https://cloudflareinsights.com; form-action https://api.web3forms.com; frame-ancestors 'none'; frame-src https://hcaptcha.com https://*.hcaptcha.com; object-src 'none'; base-uri 'self'; upgrade-insecure-requests
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
https://:project.pages.dev/*
  X-Robots-Tag: noindex
https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
```

- hCaptcha hosts and `style-src-attr 'unsafe-inline'` appear only when the build includes the captcha. Without the keys the policy stays `script-src 'self'; style-src 'self'; frame-src 'none'`.
- `https://static.cloudflareinsights.com` (script-src) and `https://cloudflareinsights.com` (connect-src) appear only when `PUBLIC_CF_ANALYTICS_TOKEN` is set.
- HSTS with `includeSubDomains` commits every future subdomain to HTTPS for a year. Mail records are unaffected.

**Redirects.** No `_redirects` file is needed.

| Redirect | Where it is done |
| --- | --- |
| `http://` to `https://` | Cloudflare zone: SSL/TLS, Edge Certificates, Always Use HTTPS |
| `www` to apex | Cloudflare Bulk Redirect (a `_redirects` file cannot redirect between hostnames). DNS: `A  www  192.0.2.1  Proxied`. Rule: source `www.udasinafoundation.org`, target `https://udasinafoundation.org`, 301, with preserve query string, subpath matching and preserve path suffix |
| Trailing slashes | Handled by Pages; the site links with trailing slashes throughout |
| Unknown paths | `dist/404.html` is built and Pages serves it with HTTP 404 |

**SSL mode.** Set SSL/TLS to Full (Strict), minimum TLS 1.2, TLS 1.3 on. Pages has no origin server of ours, so the mode matters only if another proxied origin is added later; the settings visitors depend on are Always Use HTTPS and an active edge certificate on both hostnames.

## 2. Web3Forms and hCaptcha

The form code is complete: `src/pages/contact.astro` posts to `https://api.web3forms.com/submit` with a honeypot, the hCaptcha widget, a client-side check that a captcha token exists, and the Foundation's email address shown beside the form as a fallback.

What is needed at launch:

1. Go to web3forms.com, enter `contact@udasinafoundation.org`, and open the email it sends there. The access key arrives in that mailbox, so the mailbox must work first.
2. In the Web3Forms dashboard, enable hCaptcha for the form. Without this, Web3Forms does not check the token server-side.
3. Put the key in `PUBLIC_WEB3FORMS_ACCESS_KEY` and redeploy.

End-to-end test on the live domain:

| # | Test | Expected |
| --- | --- | --- |
| 1 | Open `/contact/` with the browser console open | Form and captcha render; no CSP errors |
| 2 | Submit with the captcha not completed | "Please complete the verification check before submitting." and no request sent |
| 3 | Complete the captcha and submit a real message | Success message; the email arrives in `contact@`, not in spam |
| 4 | Reply from `contact@` to the sender | Reply arrives; headers show SPF, DKIM and DMARC pass |
| 5 | `curl -s -X POST https://api.web3forms.com/submit -H 'Content-Type: application/json' -d '{"access_key":"<key>","name":"t","email":"t@example.com","message":"no captcha"}'` | Rejected. If it is accepted, hCaptcha is not enabled in the dashboard |
| 6 | Check the Web3Forms dashboard counter | Shows the test submissions against the 250/month limit |

## 3. Zoho Mail Free: DNS records

All records are added in Cloudflare DNS. MX records cannot be proxied; TXT records have no proxy setting.

| Type | Name | Value | Priority |
| --- | --- | --- | --- |
| TXT | `@` | `zoho-verification=<code>.zmverify.zoho.<tld>` | |
| MX | `@` | `<mx host 1>` | 10 |
| MX | `@` | `<mx host 2>` | 20 |
| MX | `@` | `<mx host 3>` | 50 |
| TXT | `@` | `v=spf1 include:<zoho spf host> ~all` | |
| TXT | `<selector>._domainkey` | `v=DKIM1; k=rsa; p=<public key>` | |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@udasinafoundation.org; fo=1` | |

The host names depend on the data centre the Zoho account is created in. Copy them from Zoho Admin Console, Domains.

| Data centre | MX hosts (10 / 20 / 50) | SPF |
| --- | --- | --- |
| US (.com), from Zoho's help pages | `mx.zoho.com` / `mx2.zoho.com` / `mx3.zoho.com` | `v=spf1 include:zohomail.com ~all` |
| India (.in), expected, not confirmed against Zoho's pages for this runbook | `mx.zoho.in` / `mx2.zoho.in` / `mx3.zoho.in` | `v=spf1 include:zoho.in ~all` |

- One SPF record only. Start with `~all`; change to `-all` after the tests pass.
- DKIM: in Admin Console choose a selector (Zoho's example is `zoho`, giving the name `zoho._domainkey`), paste the generated value, then press Verify and enable it.
- DMARC: stay on `p=none` for two to four weeks, then `p=quarantine`, then `p=reject`. Reports are sent as daily XML emails to the `rua` address; Cloudflare's free DMARC Management can supply a separate address that keeps them out of the inbox.
- Do not enable Cloudflare Email Routing while Zoho is in use; both need the MX records.
- Zoho Mail Free is webmail and mobile app only (no IMAP or POP). Tell the Foundation before handover.

Deliverability test: send from `contact@` to a Gmail, an Outlook and a Yahoo address, and reply from each. In each received message open the original headers and confirm `spf=pass`, `dkim=pass`, `dmarc=pass`. A domain registered that week has no reputation, so a first message in spam with all three passing is not a configuration fault.

## 4. Domain purchase at Porkbun

These steps were not walked through with an account. The price was read from Porkbun's public page.

1. Sign in or create the Porkbun account. Use a login email that is **not** on udasinafoundation.org, and turn on two-factor authentication.
2. Search `udasinafoundation.org` and add it to the cart.
3. In the cart: registration length 1 year (US$7.98). Decline every paid add-on (email hosting, site builder, and so on). WHOIS privacy is free.
4. Auto-renew: on.
5. Registrant contact: the Foundation's legal name as organisation, a named contact person, the Foundation's address and phone, and an email address someone reads that is not on the new domain.
6. **Stop. Do not enable DNSSEC here.** Confirm the cart total, then Anurag enters his card and pays.
7. Within the day, the registrant email receives a verification link. Click it; unverified domains are suspended.
8. Record the expiry date and the card's expiry date.

Later years cost US$11.84. Adding years now is charged at the regular price for the extra years; check the cart.

## 5. Go-live sequence

Each step ends with a check. Do not start a step until the previous check passes. Steps 1 to 5 can be done days ahead of the public announcement, and should be: the certificate alone can take up to 24 hours.

| # | Step | Check before moving on |
| --- | --- | --- |
| 1 | **Domain purchase** (section 4) | Domain shows in the Porkbun account; verification link clicked |
| 2 | **Cloudflare DNS.** Add the site on the Free plan. Copy the two nameservers Cloudflare assigns into Porkbun, Domain Details, Authoritative Nameservers | Cloudflare shows the zone as Active; `dig NS udasinafoundation.org +short` lists the Cloudflare nameservers |
| 3 | **Pages deploy.** Workers & Pages, Create, Pages, Connect to Git, this repository; settings from section 1, without the form key | `https://<project>.pages.dev/` loads; `curl -sI` on it shows the security headers and `X-Robots-Tag: noindex` |
| 4 | **Custom domain and SSL.** Pages project, Custom domains, add `udasinafoundation.org`. Zone: Full (Strict), Always Use HTTPS, minimum TLS 1.2. Add the `www` record and Bulk Redirect | The five `curl` checks below pass |
| 5 | **Zoho DNS** (section 3). Create the organisation, verify the domain, add MX, SPF, DKIM, DMARC; create `contact@`; turn on 2FA | Deliverability test passes for Gmail, Outlook and Yahoo |
| 6 | **Form end to end** (section 2). Create the Web3Forms key, enable hCaptcha, set the three `PUBLIC_` variables, redeploy | All six tests in section 2 pass |
| 7 | **DNSSEC.** Cloudflare, DNS, Settings, enable DNSSEC. Copy key tag, algorithm, digest type and digest into Porkbun's DNSSEC section | `dig DS udasinafoundation.org +short` returns the record; `dig +dnssec udasinafoundation.org @1.1.1.1` shows the `ad` flag |
| 8 | **Search Console.** Add a Domain property, add the `google-site-verification=<token>` TXT record, verify, then submit `https://udasinafoundation.org/sitemap.xml` | Sitemap status "Success" |
| 9 | **Uptime monitoring.** UptimeRobot, 5-minute interval: keyword monitor on `https://udasinafoundation.org/` for "Udasina Foundation"; keyword monitor on `/contact/` for "Send an Enquiry"; HTTP monitor on `https://www.udasinafoundation.org/`. Alert contact 1: Anurag (email and app). Add a second contact after him | Pause and resume one monitor; Anurag receives the alert |
| 10 | **Handover note** to the Foundation | Sent |

Checks for step 4:

```
curl -sI https://udasinafoundation.org/                  # 200, with HSTS, CSP, nosniff, Referrer-Policy, Permissions-Policy
curl -sI http://udasinafoundation.org/                   # 301 to https
curl -sI https://www.udasinafoundation.org/about/        # 301 to https://udasinafoundation.org/about/
curl -s -o /dev/null -w '%{http_code}\n' https://udasinafoundation.org/no-such-page/   # 404
curl -sI https://udasinafoundation.org/ | grep -i x-robots-tag   # must return nothing: the live domain is indexable
```

The handover note lists: the live URL; who owns each account (Porkbun, Cloudflare, Zoho, Web3Forms, UptimeRobot, GitHub) and where recovery codes are kept; the domain expiry date, the card on file and its expiry; calendar reminders at 60, 30 and 7 days before domain expiry; how to read mail (Zoho webmail or app); the 250 enquiries/month limit; how to request a content change; and the rollback table below.

After launch: export the DNS zone file from Cloudflare and keep it with the note. Turn on Bot Fight Mode only after two days of clean monitoring, since it cannot be bypassed for the monitor and may cause false alerts.

## 6. Rollback

| Failure | Action | Effect |
| --- | --- | --- |
| A deploy breaks the site | Pages project, Deployments, the last good production deployment, Rollback | Immediate. Cloudflare keeps rollback targets for 30 days or the 100 most recent deployments |
| The fault is in `main` | `git revert <sha>` and push; Pages rebuilds | One build (about 7 minutes measured locally; the image step dominates) |
| Custom domain or certificate fault | Remove the custom domain from the Pages project; the site stays up on `<project>.pages.dev` while it is fixed | The public domain is down until re-added |
| DNSSEC breaks resolution | Delete the DS record at Porkbun, then disable DNSSEC in Cloudflare | Recovers as resolvers' cached DS records expire (up to a day) |
| Mail not arriving | Compare MX records with the Zoho console. Stopgap: remove the Zoho MX records and enable Cloudflare Email Routing to a personal inbox | Minutes, plus DNS caching |
| Form failing or over its monthly limit | Remove `PUBLIC_WEB3FORMS_ACCESS_KEY` and redeploy | The form is hidden; the email address stays on the Contact page |
| Whole launch must be undone | Remove the custom domain from Pages | The GitHub Pages preview is unaffected by any step here |

Before the announcement, practise one Pages rollback on the `pages.dev` URL.

Tags `v1-client-preview-2026-12-05` and `pre-improvement-2026-12-13` mark earlier known states of the site.

## Not verified

- Anything on the live domain: it does not exist yet.
- Porkbun's checkout screens and final cart total.
- Zoho Mail Free being offered for an India data-centre account, and the India host names.
- Web3Forms rejecting a submission without a captcha token (test 5).
- Build time on Cloudflare's builders. The free plan stops builds at 20 minutes.
