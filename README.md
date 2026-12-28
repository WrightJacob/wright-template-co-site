# Wright Template Co. — Link Hub & Interactive 3-in-1 Wedding Calculator

$0/month Cloudflare Pages site hosting:
- `/` — Branded Berry Burgundy (`#8E1B47`) & Blush (`#FDF5F8`) Link Hub featuring a **Shop-by-Color** swatch grid for all 10 live `$14.99` floral wedding binders, direct checkout links matching active TikTok videos, and the free wedding calculator.
- `/wedding-calc/` — 100% client-side **3-in-1 Wedding Hidden-Fee, Bar, Catering Split & Cash Tipping Calculator** with copy-to-text sharing, print/PDF summary, dynamic ROI CTA, live Blush Peony fallback link, mobile sticky CTA, and `WebApplication` + `FAQPage` JSON-LD SEO schema.
- `functions/[[slug]].js` — Zero-PII tracked 302 redirects (aggregate `date + slug + utm_source + utm_campaign` counts via optional Cloudflare KV `CLICK_METRICS` binding). Includes verified live Payhip `/b/...` redirects for all 10 soft-flower wedding planners, 4 ultimate wedding binders, and active TikTok best sellers.
- `robots.txt`, `sitemap.xml`, `404.html`, `favicon.svg`, and security `_headers`.

## 1-Click Free Deploy on Cloudflare Pages
1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `WrightJacob/wright-template-co-site`, branch `main`.
3. Build command: *(leave empty)* · Build output directory: `public`.
4. Click **Save and Deploy** → live on `wrighttemplateco.pages.dev` (optionally bind `wrighttemplateco.com` later).
5. *(Optional for click counts)*: Bind a free Workers KV namespace named `CLICK_METRICS` under **Settings → Functions → KV namespace bindings**.

## Pending Live Payhip URL Swaps
Update `DESTINATION_URLS` in `functions/[[slug]].js` as soon as new SKUs publish:
- `wedding-bundle` → `$24.99` Floral Wedding Hybrid Bundle live `/b/...` URL
- `wedding-sheet` → `$19.00` Auto-Calculating Wedding Spreadsheet live `/b/...` URL
- `paycheck-kit` → Wave 2 Paycheck & Debt Spreadsheet Kit (currently routes to live PDF budget planner `wAf3e`)
- `bookkeeping-kit` → Wave 2 Small-Business Bookkeeping Kit
