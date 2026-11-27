# quantisysai.com

Corporate website for **Quantisys Consulting LLC**: PixelLeaf Studios (consumer apps), enterprise products (with DiscreteKernel Systems) and technology-enabled consulting. Static site built with Astro, TypeScript and Tailwind CSS, hosted free on GitHub Pages.

## Run locally

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # TypeScript / Astro checks
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Deploy

Every push to `main` builds and deploys automatically via `.github/workflows/deploy.yml`.

One-time GitHub setup (repo `quantisysai/quantisysai.github.io`, must be **public** on a free plan):

1. **Settings → Pages → Build and deployment → Source:** `GitHub Actions`.
2. **Settings → Pages → Custom domain:** `quantisysai.com` → Save. (`public/CNAME` also sets this.)
3. After DNS is live and the certificate is issued (usually < 1 hour), tick **Enforce HTTPS**.
4. Recommended: **Org Settings → Pages → Add a verified domain** → `quantisysai.com` (adds a TXT record) to prevent domain takeover.

## DNS (GoDaddy → quantisysai.com → DNS)

| Type  | Name  | Data                     |
|-------|-------|--------------------------|
| A     | `@`   | `185.199.108.153`        |
| A     | `@`   | `185.199.109.153`        |
| A     | `@`   | `185.199.110.153`        |
| A     | `@`   | `185.199.111.153`        |
| CNAME | `www` | `quantisysai.github.io`  |

Replace the existing `A @ → WebsiteBuilder Site` record and change the existing `www` CNAME.
**Do not change MX, TXT, autodiscover, msoid, lyncdiscover, sip or NS records** — they run Microsoft 365 email.
`www.quantisysai.com` redirects to `quantisysai.com` automatically.

## Where things live

```
src/config/site.ts       Company facts, emails, legal date, feature flags
src/config/products.ts   Product catalog (all hidden by default)
src/config/content.ts    Nav, PixelLeaf areas, enterprise products, consulting services, engagement steps
src/pages/               One file per route
src/components/          Header, Footer, Logo, Icon, HeroVisual, etc.
src/layouts/             BaseLayout (SEO, JSON-LD, CSP), LegalLayout
src/styles/global.css    Design tokens (colors, type) and shared styles
public/                  Favicon, OG image, robots.txt, CNAME
scripts/generate-assets.mjs  Regenerates logo.png, apple-touch-icon.png, og.png
```

## Common edits

- **Change an email address:** edit `emails` in `src/config/site.ts`.
- **Update legal pages:** edit `src/pages/privacy/index.astro` or `src/pages/terms.astro`, then update `legalEffectiveDate` in `site.ts`.

## Turning on products (Phase 2)

1. In `src/config/site.ts`, set `features.products: true`. This adds `/products`, `/support` and the Products nav link.
2. In `src/config/products.ts`, fill in the product's details and set `visibility: "public"`.
3. Only public products get pages: `/products/<slug>`, `/support/<slug>` (unless `supportUrl` is set) and `/privacy/<slug>` (only if `privacyPolicy` text is provided and no `privacyUrl`).
4. Add `appStoreUrl` only once the app is live; the App Store button appears automatically.

**Add a new product:** append an object to `products` in `products.ts`. No new page files are needed.

**Pages:** `/` home, `/pixelleaf`, `/enterprise`, `/consulting` (old `/solutions` redirects here), `/about`, `/contact`, `/support`, `/privacy`, `/terms`, 404.

With a flag off, its pages are not generated at all (no empty pages, nothing in the sitemap).

## Notes

- No cookies, analytics, trackers, forms, database or backend. If you add any, update the Privacy Policy first.
- GitHub Pages cannot set custom HTTP headers; a Content-Security-Policy is set via `<meta>` in `BaseLayout.astro`.
- Fonts (Inter) are self-hosted via `@fontsource-variable/inter`; no requests to Google.
