/**
 * Cloudflare Pages Function — Zero-PII Attribution Redirect Handler
 *
 * Counts aggregate clicks per (date + slug + utm_source + utm_campaign) in Cloudflare KV
 * if CLICK_METRICS binding is configured. Zero IP addresses, zero cookies, zero buyer PII.
 *
 * Wave 1 (Dec 27, 2026) and Wave 2A/2B (Dec 27, 2026) Payhip /b/... URLs are LIVE.
 * Update Wave 3–5 kit/sheet slugs below as soon as Gemini publishes them.
 */

const DESTINATION_URLS = {
  // Wave 1 LIVE Payhip /b/... URLs (Published Dec 27, 2026)
  "wedding-bundle": "https://payhip.com/b/gz8K2",
  "wedding-sheet": "https://payhip.com/b/BUhLR",

  // Wave 2A & 2B LIVE Payhip /b/... URLs (Published Dec 27, 2026)
  "paycheck-kit": "https://payhip.com/b/5LqkT",
  "paycheck-sheet": "https://payhip.com/b/wTW3i",
  "bookkeeping-kit": "https://payhip.com/b/Jla5M",
  "bookkeeping-sheet": "https://payhip.com/b/8zpJO",

  // Wave 3–5 future spreadsheet kit fallbacks (routes to live related PDF / storefront today)
  "grocery-kit": "https://payhip.com/b/0DmPU",
  "grocery-sheet": "https://payhip.com/b/0DmPU",
  "pricing-kit": "https://payhip.com/WrightTemplateCo",
  "pricing-sheet": "https://payhip.com/WrightTemplateCo",
  "trip-kit": "https://payhip.com/WrightTemplateCo",
  "trip-sheet": "https://payhip.com/WrightTemplateCo",

  // Live Activity Packs 02–05 (Verified Live from Master Catalog)
  "st-patricks": "https://payhip.com/b/MNTts",
  "chore-chart": "https://payhip.com/b/PDlSN",
  "birthday-pack": "https://payhip.com/b/Xmunz",
  "home-cleaning-meal": "https://payhip.com/b/o4wr9",

  // Storefront
  "all": "https://payhip.com/WrightTemplateCo",

  // Active TikTok / Best-Seller Direct Checkout Slugs (Verified Live)
  "life-2027": "https://payhip.com/b/wDWmM",
  "adhd-daily": "https://payhip.com/b/GixPl",
  "budget-2027": "https://payhip.com/b/wAf3e",
  "meal-2027": "https://payhip.com/b/0DmPU",
  "ipad-2027": "https://payhip.com/b/2uqr1",
  "fitness-2027": "https://payhip.com/b/0tj13",
  "goals-2027": "https://payhip.com/b/PImFn",
  "study-2027": "https://payhip.com/b/Q7swY",
  "family-binder": "https://payhip.com/b/kwTmG",
  "valentines-pack": "https://payhip.com/b/TQPhx",

  // 4 Ultimate 36-Page Wedding Planning Binders ($14.99 ea — Verified Live)
  "wedding-soft-bubbly": "https://payhip.com/b/21R3m",
  "wedding-sage": "https://payhip.com/b/1MCdu",
  "wedding-terracotta": "https://payhip.com/b/cK3kQ",
  "wedding-warm-bubbly": "https://payhip.com/b/6gALs",

  // 10 Soft-Flower 36-Page Wedding Planners 46-55 ($14.99 ea — Verified Live)
  "wedding-blush": "https://payhip.com/b/U1nQJ",
  "wedding-lavender": "https://payhip.com/b/kHYAL",
  "wedding-gardenia": "https://payhip.com/b/mGWI6",
  "wedding-dusty-blue": "https://payhip.com/b/YEy7a",
  "wedding-peach": "https://payhip.com/b/Lw8Tu",
  "wedding-sunflower": "https://payhip.com/b/2qA5z",
  "wedding-daisy": "https://payhip.com/b/AqQwt",
  "wedding-dahlia": "https://payhip.com/b/pcOKS",
  "wedding-magnolia": "https://payhip.com/b/5102Y",
  "wedding-sweet-pea": "https://payhip.com/b/Cvl5c",
};

function sanitize(value, fallback) {
  if (!value) return fallback;
  return String(value).toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 48) || fallback;
}

export async function onRequestGet(context) {
  const { request, env, params, next } = context;
  const parts = Array.isArray(params.slug) ? params.slug : [params.slug].filter(Boolean);
  if (parts.length !== 1) {
    return next();
  }

  const slug = parts[0].toLowerCase();
  const target = DESTINATION_URLS[slug];
  if (!target) {
    return next();
  }

  const url = new URL(request.url);
  const utmSource = sanitize(url.searchParams.get("utm_source"), "direct");
  const utmCampaign = sanitize(url.searchParams.get("utm_campaign"), "none");
  const day = new Date().toISOString().slice(0, 10);

  if (env && env.CLICK_METRICS) {
    const key = `clicks:${day}:${slug}:${utmSource}:${utmCampaign}`;
    try {
      const current = Number(await env.CLICK_METRICS.get(key)) || 0;
      await env.CLICK_METRICS.put(key, String(current + 1));
    } catch {
      // Never block a buyer redirect on telemetry failure
    }
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
