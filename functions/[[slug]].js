/**
 * Cloudflare Pages Function — Zero-PII Attribution Redirect Handler
 *
 * Counts aggregate clicks per (date + slug + utm_source + utm_campaign) in Cloudflare KV
 * if CLICK_METRICS binding is configured. Zero IP addresses, zero cookies, zero buyer PII.
 *
 * Update DESTINATION_URLS below as soon as Gemini publishes each live Payhip /b/... SKU.
 */

const DESTINATION_URLS = {
  "wedding-bundle": "https://payhip.com/WrightTemplateCo",
  "wedding-sheet": "https://payhip.com/WrightTemplateCo",
  "paycheck-kit": "https://payhip.com/WrightTemplateCo",
  "bookkeeping-kit": "https://payhip.com/WrightTemplateCo",
  "all": "https://payhip.com/WrightTemplateCo",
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

  return Response.redirect(target, 302);
}
