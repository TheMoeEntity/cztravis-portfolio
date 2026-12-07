import { Inter, Newsreader } from "next/font/google";

/*
 * next/font downloads these at build time and serves them from our own domain,
 * so visitors never request fonts.googleapis.com. It also generates a
 * size-adjusted fallback font, which keeps the layout from shifting while the
 * real font loads.
 *
 * Each font exposes a CSS variable. globals.css maps those variables to the
 * Tailwind families `font-display` and `font-sans`.
 */

/**
 * Display serif, loaded as a variable font with its optical-size axis (opsz).
 * The browser then picks the cut that suits each size (`font-optical-sizing:
 * auto`): thin, high-contrast strokes at 120px, sturdier ones at 28px. Figma
 * does the same by default, so this is what makes headings match the design
 * (verified: rendered widths land within 3px of Figma's text boxes).
 * The weight is pinned to 300 by the display tokens in globals.css.
 *
 * Cost: next/font/google cannot combine a fixed weight with an extra axis, so
 * this ships the full weight range too (the latin file is 132KB, against 24KB
 * for static Light). Phase 8 can self-host a file cut down to weight 300 +
 * opsz with fonttools if the performance budget needs it.
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

/** UI and body sans: variable font, covering Regular (400) and Medium (500). */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Class names for <html> that register both font variables. */
export const fontVariables = `${newsreader.variable} ${inter.variable}`;
