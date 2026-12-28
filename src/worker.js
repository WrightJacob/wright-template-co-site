/**
 * Cloudflare Workers entrypoint (Wrangler Static Assets).
 * Reuses the exact single-source-of-truth redirect map in ../functions/[[slug]].js.
 *
 * Static assets in ./public are served directly from Cloudflare's edge first.
 * Requests that don't match a static file reach this Worker:
 *   1. Known redirect slugs (e.g. /wedding-bundle, /wedding-sheet) -> HTTP 302 to Payhip.
 *   2. Everything else -> branded /404.html with HTTP 404 status.
 */

import { onRequestGet } from "../functions/[[slug]].js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const segments = url.pathname.split("/").filter(Boolean);

    const serve404 = async () => {
      if (env && env.ASSETS) {
        const res = await env.ASSETS.fetch(new Request(new URL("/404.html", url.origin), { method: "GET" }));
        return new Response(res.body, {
          status: 404,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      }
      return new Response("Not Found", { status: 404 });
    };

    const fallbackAssetOr404 = async () => {
      if (env && env.ASSETS) {
        const assetRes = await env.ASSETS.fetch(request);
        if (assetRes.status !== 404) {
          return assetRes;
        }
      }
      return serve404();
    };

    if (request.method === "GET" || request.method === "HEAD") {
      if (segments.length === 1) {
        const redirectRes = await onRequestGet({
          request,
          env,
          params: { slug: segments },
          next: fallbackAssetOr404,
        });
        if (request.method === "HEAD" && redirectRes.status === 302) {
          return new Response(null, { status: 302, headers: redirectRes.headers });
        }
        return redirectRes;
      }
    }

    return fallbackAssetOr404();
  },
};
