import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import { metadata as studioMetadata } from "next-sanity/studio";

import config from "@/sanity/config";

/*
 * The embedded Sanity Studio. `[[...tool]]` is an optional catch-all, so the
 * Studio's own client-side router owns every path under /studio
 * (/studio/structure/brand, /studio/vision, …).
 *
 * Studio metadata keeps it out of search engines (robots: noindex) and stops
 * the referrer leaking Studio URLs to other sites.
 */
export const metadata: Metadata = { ...studioMetadata, title: "Studio" };
export { viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
