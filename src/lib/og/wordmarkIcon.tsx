import "server-only";

import { ImageResponse } from "next/og";

import { BRAND_COLORS, DISPLAY_FONT_FAMILY, WORDMARK } from "@/constants/brand";
import { loadGoogleFont } from "@/lib/og/googleFont";
import type { WordmarkIconOptions } from "@/types/og";

/*
 * The header wordmark is Newsreader Light (300) at optical size 28. Shrunk to
 * a 16–48px tab, those hairlines vanish, so small icons use a heavier weight
 * and Newsreader's smallest optical size, which it draws with sturdier
 * strokes. Large icons (the 180px Apple icon) have room for the real cut.
 */
const SMALL_ICON_MAX = 64;
const SMALL_CUT = { weight: 500, opticalSize: 6 } as const;
const LARGE_CUT = { weight: 300, opticalSize: 28 } as const;

/** The "cz." wordmark, ink on the page background, as a square PNG. */
export async function wordmarkIcon({ size }: WordmarkIconOptions): Promise<ImageResponse> {
  const cut = size <= SMALL_ICON_MAX ? SMALL_CUT : LARGE_CUT;
  const font = await loadGoogleFont({ family: DISPLAY_FONT_FAMILY, ...cut, text: WORDMARK });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BRAND_COLORS.bg,
        color: BRAND_COLORS.ink,
        fontFamily: font ? DISPLAY_FONT_FAMILY : undefined,
        fontSize: Math.round(size * 0.62),
        letterSpacing: "-0.02em",
        // Optical centring: the glyphs sit low in their line box.
        paddingBottom: Math.round(size * 0.08),
      }}
    >
      {WORDMARK}
    </div>,
    {
      width: size,
      height: size,
      fonts: font
        ? [{ name: DISPLAY_FONT_FAMILY, data: font, weight: cut.weight, style: "normal" }]
        : undefined,
    },
  );
}
