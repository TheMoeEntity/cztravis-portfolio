import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Cached Sanity reads live for a year. They're expired on publish instead:
  // by <SanityLive /> when a visitor has the site open, and by the publish
  // webhook (app/api/revalidate) when nobody does. See lib/sanity/live.ts.
  cacheLife: { default: sanity },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
