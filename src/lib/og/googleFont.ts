import "server-only";

import { cacheLife } from "next/cache";

import type { GoogleFontRequest } from "@/types/og";

/*
 * ImageResponse (Satori) needs TTF or OTF font data; next/font only gives
 * the page WOFF2. Google's CSS API returns a TrueType file when asked by a
 * client without WOFF2 support (a plain fetch), and `text=` subsets it to the
 * characters we draw, so the download is a few KB.
 *
 * Cached ('use cache', cacheLife "max"): with Cache Components an uncached
 * fetch is request-time work, which made /icon re-render, and re-download the
 * font, on every request. Cached, the icons prerender at build like any page.
 *
 * Any failure returns null and the image falls back to the renderer's
 * built-in sans, so a Google outage can't fail a deploy.
 */
const TTF_URL = /src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/;

export async function loadGoogleFont({
  family,
  weight,
  opticalSize,
  text,
}: GoogleFontRequest): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("max");
  const axes = opticalSize === undefined ? `wght@${weight}` : `opsz,wght@${opticalSize},${weight}`;
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:${axes}&text=${encodeURIComponent(text)}`;
  try {
    const css = await (await fetch(url)).text();
    const fontUrl = css.match(TTF_URL)?.[1];
    if (!fontUrl) return null;
    const font = await fetch(fontUrl);
    return font.ok ? await font.arrayBuffer() : null;
  } catch (error) {
    console.warn(`Couldn't load ${family} for an image; using the default font.`, error);
    return null;
  }
}
