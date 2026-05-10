# Naperville Jewelers — Static Website

A single-page marketing site. Pure HTML/CSS/JS — no build step, no backend, no
framework. Drag-and-drop deployable to Netlify, Cloudflare Pages, Vercel, or
any static host.

---

## ⚠ Pre-launch checklist (DO NOT SKIP)

These items are **required** before this site goes to a real domain. Several are
legal/ethical, not just polish.

### 1. Replace the placeholder reviews (legal)
The three testimonials in the "Reviews" section (Sarah M., James R., Linda K.)
are **invented placeholder copy**. Publishing fabricated testimonials violates
[FTC Endorsement Guides](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking).

**Action:** Replace with real Google reviews (with permission), or delete the
`<div class="reviews-grid">` block entirely.

### 2. Verify every business detail
Confirm each of the following with the owner before launch:

| Field | Current value | Verified? |
|---|---|---|
| Phone | 630‑718‑9036 | ☐ |
| Fax | 630‑718‑9064 | ☐ |
| Email | info@napervillejewelers.com | ☐ |
| Address | 120 Water Street, Naperville, IL 60540 | ☐ |
| Hours | M–W & F 10–7, Th 11–6, Sat 10–5, Sun closed | ☐ |
| "Family-Owned Since 2014" | year founded | ☐ |
| "25+ years experience" | master jeweler tenure | ☐ |
| Master jeweler name (Edmond Benjamin) | spelling, current employee | ☐ |
| Stats: "10 years", "1000s rings" | accurate? | ☐ |
| Aggregate rating "4.9 / 5.0" | matches current Google rating | ☐ |
| Latitude/longitude in JSON-LD (`index.html`) | run real coords through https://www.latlong.net | ☐ |

### 3. Image rights
`images/large1.jpg` through `large9.jpg`, `TopBg-naperville-708-x-270.jpg`, and
`custom_cover.jpg` — confirm you have rights to use these. Ideally, replace
with photos the shop owns.

### 4. Disclose the chat
The "Ask Naperville Jewelers" widget is a **canned regex matcher**, not an AI.
Tell the owner it's a static FAQ helper. If you're advertising it as AI to the
buyer, that's a misrepresentation.

### 5. Contact form needs a backend
The form is wired to [Formspree](https://formspree.io) but with a placeholder
endpoint. Until configured it runs in "demo mode" and **drops every submission**.

**Action:**
1. Owner signs up free at https://formspree.io
2. Creates a form, takes the endpoint URL (e.g., `https://formspree.io/f/abc1234`)
3. In `index.html`, replace `YOUR_FORMSPREE_ID` with their form ID
4. Test by submitting the form — confirm the email arrives

Alternative form services that drop in similarly: Web3Forms, FormSubmit,
Netlify Forms (if hosting on Netlify, swap for `data-netlify="true"` on the form).

### 6. Replace placeholder URL
Search-and-replace `https://napervillejewelers.com/` across:
- `index.html` (canonical, OG tags, JSON-LD `@id`/`url`/`image`)
- `sitemap.xml`
- `robots.txt`

If the actual domain differs, use that.

### 7. Domain choice (apex vs www)
Pick one (`napervillejewelers.com` OR `www.napervillejewelers.com`) and 301
redirect the other. Edit `netlify.toml` (uncomment the redirect) or set this
at your DNS host. Don't run both — splits SEO and breaks canonical.

---

## File map

| File | Purpose |
|---|---|
| `index.html` | The page |
| `styles.css` | All styles (no inline `<style>`) |
| `app.js` | All JS (no inline `<script>`) |
| `images/` | Hero, gallery, about photos |
| `favicon.svg` | Vector site icon (most browsers) |
| `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Raster icons for iOS, Android, PWA |
| `site.webmanifest` | PWA manifest (name, theme color, icon set) |
| `404.html` | Branded not-found page |
| `robots.txt` | Crawler allow/disallow rules |
| `sitemap.xml` | URL list for search engines |
| `_headers` | HTTP response headers (Netlify / Cloudflare Pages) |
| `netlify.toml` | Netlify build/redirect config |
| `vercel.json` | Vercel header/redirect config |
| `.gitignore` | Standard ignores |

---

## Deploy: Netlify (recommended, free)

1. Push this folder to a GitHub repo.
2. Sign up at https://app.netlify.com → "Add new site" → "Import an existing
   project" → pick the repo.
3. Build settings: leave blank (no build command, publish dir = `.`).
4. Deploy. You'll get a `*.netlify.app` URL immediately.
5. Site Settings → Domain management → "Add custom domain" → enter the
   client's domain. Update DNS as Netlify instructs (usually CNAME or A record).
6. Netlify auto-provisions a Let's Encrypt TLS cert. Confirm HTTPS works.
7. Open https://securityheaders.com/?q=napervillejewelers.com — should grade A
   or A+. If not, check `_headers` was applied (Netlify dashboard → Deploys →
   latest deploy → headers).

## Deploy: Cloudflare Pages (also free)

1. Push to GitHub.
2. Cloudflare dashboard → Pages → "Create a project" → connect repo.
3. Framework preset: "None". Build command: blank. Output: `/`.
4. Deploy.
5. Custom domain in Pages → Custom domains.
6. The `_headers` file is honored automatically.

## Deploy: Vercel

1. Push to GitHub.
2. https://vercel.com/new → import the repo.
3. Framework: "Other". Override nothing.
4. Deploy.
5. `vercel.json` (already present) applies the security headers.
6. Add custom domain in Vercel project → Settings → Domains.

---

## Post-launch verification

After DNS resolves to the new host, run through these:

- [ ] https://napervillejewelers.com loads over HTTPS (no warnings)
- [ ] http:// redirects to https://
- [ ] www. and apex go to the same canonical (whichever you chose)
- [ ] https://securityheaders.com/?q=napervillejewelers.com → A or A+
- [ ] https://www.ssllabs.com/ssltest/?d=napervillejewelers.com → A or higher
- [ ] https://search.google.com/test/rich-results → JSON-LD parses cleanly
- [ ] Submit `sitemap.xml` to https://search.google.com/search-console
- [ ] Submit `sitemap.xml` to https://www.bing.com/webmasters
- [ ] Test a contact form submission end-to-end (sender side + owner inbox)
- [ ] Open the site on iPhone Safari and Android Chrome — full pass
- [ ] Verify the Google Maps embed shows the correct storefront
- [ ] Confirm the phone and email links open the right apps on mobile
- [ ] https://pagespeed.web.dev/ — score 90+ on mobile
- [ ] Lighthouse Accessibility score — 95+

---

## Analytics (Plausible — already wired)

The site is set up for **[Plausible Analytics](https://plausible.io)**, a
privacy-friendly tracker that does not use cookies and does not require a
GDPR/CCPA consent banner.

**To activate:**
1. Sign up at https://plausible.io (free 30-day trial, then $9/mo for the
   Starter plan — covers up to 10k pageviews).
2. Add `napervillejewelers.com` (or whatever the production domain is) to
   the dashboard.
3. In `index.html`, the snippet is already present:
   ```html
   <script defer data-domain="napervillejewelers.com" src="https://plausible.io/js/script.outbound-links.js"></script>
   ```
   Update `data-domain` if the real domain differs.
4. Deploy. Within ~5 minutes, page visits start showing in Plausible.

The CSP (in `index.html`, `_headers`, and `vercel.json`) already allows
`plausible.io` for `script-src` and `connect-src` — nothing else to change.

### Swapping providers

| Provider | Why pick it | What to change |
|---|---|---|
| **Plausible** *(default)* | Privacy-clean, no cookie banner, simple dashboard | Already configured |
| **Cloudflare Web Analytics** | Free, no cookies, privacy-clean — ideal if hosting on CF Pages | Replace the Plausible `<script>` with the CF beacon snippet. CSP: add `https://static.cloudflareinsights.com` to `script-src` and `https://cloudflareinsights.com` to `connect-src` |
| **Google Analytics 4** | Most data, free, ubiquitous — but requires cookie banner in EU/CA | Replace the Plausible `<script>` with the GA4 gtag snippet. CSP: add `https://www.googletagmanager.com` to `script-src` and `https://*.google-analytics.com` to `connect-src`. Add a cookie consent banner. |
| **Fathom Lite** | Privacy-clean, $14/mo | Same drill as Plausible — different domain in CSP |

If you swap, update CSP in three places: `index.html` (meta tag), `_headers`,
and `vercel.json`.

---

## Editing the site after deploy (CMS options)

The buyer probably won't want to edit raw HTML every time they change hours or
add a sale. Three realistic paths, ranked by ease for a non-technical owner:

### Option A — CloudCannon (recommended for this site)
**[CloudCannon](https://cloudcannon.com)** is a Git-based CMS that gives
non-technical editors a visual interface for editing the existing HTML
**without rewriting it**. It connects to the GitHub repo, the owner logs in
with email, and they get WYSIWYG editing of any element you mark `editable`.

- **Cost:** Free for personal/small projects, paid plans from $25/mo for more
  features. The free tier is enough for one small business site.
- **Setup work:** ~30 minutes — sign up, connect the GitHub repo, mark a few
  HTML elements as editable (e.g. `<h2 editable>...`).
- **Editor UX:** They click any text and edit in place. They never see HTML.
- **Best for:** Buyers who want "edit my hours" without learning anything.

### Option B — Decap CMS (free, Git-based, more setup)
**[Decap CMS](https://decapcms.org)** (formerly Netlify CMS) is free and
runs as a static admin page at `/admin` on the deployed site. It commits
edits to GitHub, which triggers a re-deploy.

- **Cost:** Free.
- **Setup work:** ~2–3 hours — requires converting parts of the page to use
  YAML/Markdown content files, then writing a `config.yml`. This is a small
  follow-up project, not zero-effort.
- **Editor UX:** Form-based ("Hours" field, "Reviews" field, etc.) — less
  visual than CloudCannon but very clear.
- **Best for:** Owners comfortable with structured forms; freelancers who
  want zero ongoing CMS bills.

### Option C — Edit on GitHub directly (free, no setup)
The buyer logs into GitHub.com, opens `index.html`, clicks the pencil icon,
edits the HTML, and commits. Netlify/Vercel auto-redeploys on commit.

- **Cost:** Free.
- **Setup work:** None.
- **Editor UX:** Raw HTML. Requires basic comfort with text editing and
  understanding that breaking a `<` or `>` breaks the page.
- **Best for:** Tech-comfortable owners; freelancers who'll handle most
  edits themselves and just need an emergency "I changed my hours" button.

### Other options worth knowing about

| Tool | Notes |
|---|---|
| **TinaCMS** | Open-source, Git-based, polished UX. Has a free tier; commercial use $29/mo. Requires React-ish setup work. |
| **Sanity** | External CMS (data lives in Sanity). Free tier generous. Best when content is shared across multiple frontends. Overkill here. |
| **Webflow** | Full visual builder. Excellent UX. But requires recreating the site in Webflow ($14/mo + design rebuild). |
| **Pagecord** | Tiny, dead-simple block editor. $5/mo. Good for blog-shaped sites; less ideal for this layout. |

**My recommendation for this engagement:** Start with **Option C (free, zero
work)** in the contract, and offer **CloudCannon setup** as a $300–$500 add-on
if the owner wants self-service editing. Don't bake CMS work into the base
price unless the buyer explicitly asks.

---

## Known limitations (disclose to the buyer)

- **No real chat AI.** It's regex pattern-matching. If they want a real
  LLM-backed chat, that's a separate scope (backend + API key + ongoing cost).
- **No e-commerce.** No cart, no payments, no inventory.
- **No appointment booking.** The form collects "interest" only. For real
  scheduling, integrate Calendly / SavvyCal / Square Appointments later.
- **No newsletter.** No email capture beyond the contact form.
- **No blog/news engine.** Adding posts requires either editing HTML or a CMS
  with templating (see Decap path above).

---

## Local development

```sh
cd /path/to/naperville-jewelers
python3 -m http.server 8765
# open http://localhost:8765/
```

That's it. There's no build step.

---

## Security notes (for the buyer's IT person, if they have one)

- All scripts and styles served same-origin. No `'unsafe-inline'`, no
  `'unsafe-eval'`. Strict CSP defined both in HTML meta and at the HTTP
  response layer (`_headers`/`vercel.json`).
- HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, restrictive `Permissions-Policy`.
- Form: client-side input length caps + server-side via Formspree's protections
  (rate limiting, spam filtering). Honeypot field included.
- Chat: user input rendered via `textContent`, never `innerHTML` — no XSS path.
- External links use `rel="noopener noreferrer"`. Map iframe is sandboxed.
- No cookies are set, no third-party trackers, no analytics. (Add at your own
  discretion.)
