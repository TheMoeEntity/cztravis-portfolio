/**
 * Brand values for places CSS can't reach: generated images (favicon, Apple
 * touch icon, and Phase 9's Open Graph images) render outside the page, so
 * they can't read the Tailwind tokens. Keep these in step with
 * src/styles/globals.css (--color-bg, --color-ink).
 */
export const BRAND_COLORS = {
  bg: "#0e0e0e",
  ink: "#dac5a6",
  inkMuted: "#8e7f6c",
  line: "#22211d",
} as const;

/** The wordmark, as the site header shows it. */
export const WORDMARK = "cz.";

/** Google Fonts family of the display serif (src/styles/fonts.ts loads it for pages). */
export const DISPLAY_FONT_FAMILY = "Newsreader";

/** The body face, for small text in generated images. */
export const TEXT_FONT_FAMILY = "Inter";
