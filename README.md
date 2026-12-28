# Wright Template Co. — Link Hub & Interactive Wedding Calculator

$0/month Cloudflare Pages site hosting:
- `/` — Branded Berry Burgundy (`#8E1B47`) & Blush (`#FDF5F8`) Link Hub for TikTok, Instagram Reels & Pinterest bios.
- `/wedding-calc/` — 100% client-side **Wedding Hidden-Fee, Stacked Compound Tax & Bar/Ice Calculator** funneling directly into the `$24.99` Floral Wedding Hybrid Bundle.
- `/wedding-bundle`, `/wedding-sheet`, `/paycheck-kit`, `/bookkeeping-kit`, `/all` — Zero-PII tracked 302 redirects (aggregate `date + slug + utm_source + utm_campaign` counts via optional Cloudflare KV `CLICK_METRICS` binding).

## 1-Click Free Deploy on Cloudflare Pages
1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `WrightJacob/wright-template-co-site`, branch `main`.
3. Build command: *(leave empty)* · Build output directory: `public`.
4. Click **Save and Deploy** → live on `wrighttemplateco.pages.dev` (optionally bind `wrighttemplateco.com` later).
5. *(Optional for click counts)*: Bind a free Workers KV namespace named `CLICK_METRICS` under **Settings → Functions → KV namespace bindings**.
