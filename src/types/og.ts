import type { MediaImage } from "@/types/ui";

/** A static cut of a Google font, subset to the characters an image needs. */
export interface GoogleFontRequest {
  family: string;
  weight: number;
  /** Optical size axis, for families that have one (Newsreader: 6–72). */
  opticalSize?: number;
  /** Only these characters are downloaded. */
  text: string;
}

export interface WordmarkIconOptions {
  /** Square edge in px. */
  size: number;
}

/** What a share card shows (lib/og/ogCard.tsx). */
export interface OgCardInput {
  /** Small uppercase line above the title: "Side project · Motion · 2026". */
  eyebrow: string;
  title: string;
  /** One line under the title, on cards without an image. */
  description?: string | null;
  /** The work itself, on the right half. Omit for a text-only card. */
  image?: MediaImage | null;
}

/** Size options for a Sanity CDN URL. */
export interface SanityImageUrlOptions {
  width: number;
  height?: number;
  /** jpg for generated images (Satori can't read AVIF/WebP); default lets the CDN choose. */
  format?: "jpg" | "png";
}
