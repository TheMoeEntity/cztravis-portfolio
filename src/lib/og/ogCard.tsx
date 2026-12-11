import "server-only";

import { ImageResponse } from "next/og";

import { BRAND_COLORS, DISPLAY_FONT_FAMILY, TEXT_FONT_FAMILY, WORDMARK } from "@/constants/brand";
import { OG_IMAGE_SIZE } from "@/constants/seo";
import { SITE_NAME } from "@/constants/site";
import { loadGoogleFont } from "@/lib/og/googleFont";
import { sanityImageUrl } from "@/lib/sanity/imageUrl";
import { ogTitleSize } from "@/lib/utils/ogUtils";
import { metaDescription } from "@/lib/utils/seoUtils";
import type { OgCardInput } from "@/types/og";

/** The image takes the right 45%; text gets the rest. */
const IMAGE_WIDTH = 540;
const PADDING = 64;
const DESCRIPTION_LIMIT = 120;

/** Newsreader at its largest optical size and Light weight: the site's display cut. */
const DISPLAY_CUT = { weight: 300, opticalSize: 72 } as const;
const TEXT_CUT = { weight: 400 } as const;

/**
 * A 1200×630 share card in the site's look: the title in Newsreader Light on
 * the near-black background, a small uppercase eyebrow, the wordmark, and the
 * work itself on the right when there's an image. This is what WhatsApp, X,
 * LinkedIn, Slack and iMessage show when someone pastes a link.
 *
 * Fonts are fetched subset to the exact characters on the card (a few KB).
 * If Google Fonts can't be reached, the card still renders in the default
 * face rather than failing the page's share image.
 */
export async function ogCard({
  eyebrow,
  title,
  description,
  image,
}: OgCardInput): Promise<ImageResponse> {
  const imageUrl = sanityImageUrl(image, {
    width: IMAGE_WIDTH,
    height: OG_IMAGE_SIZE.height,
    format: "jpg",
  });
  const caption = imageUrl ? undefined : metaDescription(description, DESCRIPTION_LIMIT);
  const smallText = `${eyebrow}${caption ?? ""}${SITE_NAME}`;

  const [display, text] = await Promise.all([
    loadGoogleFont({ family: DISPLAY_FONT_FAMILY, ...DISPLAY_CUT, text: `${title}${WORDMARK}` }),
    loadGoogleFont({
      family: TEXT_FONT_FAMILY,
      ...TEXT_CUT,
      text: `${smallText}${smallText.toUpperCase()}`,
    }),
  ]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: BRAND_COLORS.bg }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
          padding: PADDING,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: TEXT_FONT_FAMILY,
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: BRAND_COLORS.inkMuted,
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontFamily: DISPLAY_FONT_FAMILY,
              fontSize: ogTitleSize(title, Boolean(imageUrl)),
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: BRAND_COLORS.ink,
            }}
          >
            {title}
          </div>
          {caption && (
            <div
              style={{
                display: "flex",
                fontFamily: TEXT_FONT_FAMILY,
                fontSize: 28,
                lineHeight: 1.4,
                color: BRAND_COLORS.inkMuted,
                maxWidth: 920,
              }}
            >
              {caption}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontFamily: DISPLAY_FONT_FAMILY, fontSize: 44, color: BRAND_COLORS.ink }}>
            {WORDMARK}
          </span>
          <span
            style={{
              fontFamily: TEXT_FONT_FAMILY,
              fontSize: 18,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: BRAND_COLORS.inkMuted,
            }}
          >
            {SITE_NAME}
          </span>
        </div>
      </div>
      {imageUrl && (
        // Satori draws plain <img>; next/image doesn't apply inside ImageResponse.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          width={IMAGE_WIDTH}
          height={OG_IMAGE_SIZE.height}
          style={{ objectFit: "cover", borderLeft: `1px solid ${BRAND_COLORS.line}` }}
        />
      )}
    </div>,
    {
      ...OG_IMAGE_SIZE,
      fonts: [
        ...(display
          ? [
              {
                name: DISPLAY_FONT_FAMILY,
                data: display,
                weight: DISPLAY_CUT.weight,
                style: "normal" as const,
              },
            ]
          : []),
        ...(text
          ? [
              {
                name: TEXT_FONT_FAMILY,
                data: text,
                weight: TEXT_CUT.weight,
                style: "normal" as const,
              },
            ]
          : []),
      ],
    },
  );
}
