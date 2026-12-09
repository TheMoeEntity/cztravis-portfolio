import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Cached Sanity reads live for a year; <SanityLive /> expires them by tag
  // the moment their content changes. Time-based expiry would only add
  // pointless refetches.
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
