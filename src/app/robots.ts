import type { MetadataRoute } from "next";

import { DISALLOWED_PATHS } from "@/constants/seo";
import { clientEnv } from "@/lib/env";
import { absoluteUrl } from "@/lib/utils/routeUtils";

/**
 * /robots.txt: everything public may be crawled, by search engines and AI
 * crawlers alike (being cited by AI search is part of the point). The Studio,
 * the APIs and dev pages are left out; they're also noindex or not pages.
 *
 * Vercel adds `X-Robots-Tag: noindex` to preview deployments by itself, so
 * this file only has to be right for production.
 */
export default function robots(): MetadataRoute.Robots {
  const base = clientEnv.NEXT_PUBLIC_SITE_URL;
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [...DISALLOWED_PATHS] }],
    sitemap: absoluteUrl(base, "/sitemap.xml"),
    host: base,
  };
}
