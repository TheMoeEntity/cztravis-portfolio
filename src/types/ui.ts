import type { NOTE_QUERY_RESULT } from "@/types/sanity.generated";
import type { SanityImageObject } from "next-sanity/image";
import type { ReactNode } from "react";

/*
 * Prop types for the shared components in src/components. Feature components
 * keep theirs in the feature's types.ts.
 */

// ---------- Media ----------

/** Aspect ratios used by the design. Each layout slot picks one; editors never do. */
export type AspectRatio = "1:1" | "4:5" | "2:3" | "3:2" | "16:9" | "21:9";

/** An image as queries return it: asset, crop, hotspot and alt text. */
export type MediaImage = SanityImageObject;

/**
 * Light frames sit on the page background (tan placeholders). Dark frames sit
 * on the surface colour of the film band and film pages.
 */
export type MediaTone = "light" | "dark";

/** Which of Figma's three placeholder tans to use, so neighbours never match. */
export type PlaceholderShade = 1 | 2 | 3;

export interface MediaFrameProps {
  image?: MediaImage | null;
  ratio: AspectRatio;
  /** What belongs here, shown as "[LABEL, 4:5]" while there's no image. Omit for a bare block. */
  label?: string;
  tone?: MediaTone;
  shade?: PlaceholderShade;
  /** The accent dot Figma puts on hero placeholders. */
  accent?: boolean;
  /** Passed to next/image so the browser downloads the right width. */
  sizes: string;
  /**
   * Marks the page's LCP image (the largest one above the fold): it's
   * preloaded from <head> AND fetched at high priority. Next 16 split these:
   * `preload` alone (unlike Next 15's `priority`) leaves the default priority,
   * so the hero queued behind CSS and fonts. One per page, at most.
   */
  preload?: boolean;
  className?: string;
}

// ---------- Type ----------

export type HeadingLevel = "h1" | "h2" | "h3" | "p";

/** Display sizes, named by their size in the 1440px Figma frame. */
export type DisplaySize = 180 | 144 | 128 | 120 | 64 | 56 | 44 | 40 | 36 | 28;

export interface DisplayHeadingProps {
  as?: HeadingLevel;
  size: DisplaySize;
  children: ReactNode;
  className?: string;
}

export interface EyebrowProps {
  as?: HeadingLevel;
  children: ReactNode;
  className?: string;
}

export interface CaptionProps {
  /** Joined with " · ". Empty parts are skipped. */
  parts: readonly (string | null | undefined)[];
  className?: string;
}

export interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** Muted links ("All", "All work") recede next to the copyright line. */
  muted?: boolean;
  className?: string;
}

// ---------- Lists and navigation ----------

export interface MetaItem {
  label: string;
  value: ReactNode;
}

export interface MetaListProps {
  items: readonly MetaItem[];
  /** rows: label beside value (credits). columns: label above value (brand meta row). */
  layout?: "rows" | "columns";
  className?: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** The first URL segment this item owns, e.g. "work". */
  segment: string;
}

/** "inline": the header row (768px and up). "overlay": the mobile menu's big links. */
export type NavVariant = "inline" | "overlay";

export interface NavLinksProps {
  variant?: NavVariant;
}

export interface NavListProps extends NavLinksProps {
  /** The section the visitor is in, or null for none (the fallback render). */
  activeSegment: string | null;
}

export interface MobileMenuProps {
  email: string;
  socials: readonly SocialLinkItem[];
  /** The nav links, rendered by the server (see SiteHeader). */
  children: ReactNode;
}

/** A link in a tab bar or filter row. The caller decides which one is active. */
export interface SwitchItem {
  label: string;
  href: string;
  isActive: boolean;
}

export interface TabItem extends SwitchItem {
  count: number;
}

export interface TabNavProps {
  label: string;
  items: readonly TabItem[];
}

export interface FilterChipsProps {
  label: string;
  items: readonly SwitchItem[];
}

export interface AvailabilityBadgeProps {
  isOpen: boolean;
  label?: string | null;
}

export interface SectionHeaderProps {
  title: string;
  link?: { label: string; href: string };
  className?: string;
}

// ---------- Layout ----------

export interface PageHeaderProps {
  title: string;
  intro?: string | null;
  /** Small label above the title, e.g. "Work / Brand work". */
  eyebrow?: string;
  /** Title size: 144 for index pages, 128 for project titles. */
  size?: 144 | 128;
  /** Space below: "tight" (48px) when tabs follow, else 64px. */
  spacing?: "tight" | "default";
}

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export interface LabeledSectionProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export interface CtaFooterProps {
  email: string;
  availability: AvailabilityBadgeProps;
  socials: readonly SocialLinkItem[];
  /**
   * "full" (Home): email and socials, then the wordmark and legal line.
   * "compact" (About): one row, email on the left, legal line on the right.
   */
  variant?: "full" | "compact";
}

export interface EmailAddressProps {
  email: string;
  /** Display size in the 1440 frame: 64 in footers, 56 on Contact. */
  size: 64 | 56;
}

export interface LinkFooterProps {
  label: string;
  href: string;
  /** 40 on index pages; the film page's "Follow this film in Notes" is 56. */
  size?: 40 | 56;
  /** Dark: the hairline colour of the film page's surface. */
  tone?: MediaTone;
}

export interface NextItemFooterProps {
  /** "Next project", "Next brand". */
  eyebrow: string;
  title: string;
  href: string;
  back: { label: string; href: string };
}

// ---------- Editorial grid ----------

export interface GridSlot {
  /** Columns out of 12 at desktop width. */
  span: 3 | 4 | 5 | 6 | 7 | 8;
  ratio: AspectRatio;
}

export type GridRecipe = readonly (readonly GridSlot[])[];

/** An item and the grid slot it was given. */
export interface SlottedItem<T> {
  item: T;
  slot: GridSlot;
}

export type GridRecipeName = "selected" | "sideProjects" | "deliverables";

export interface EditorialItem {
  key: string;
  href?: string;
  image?: MediaImage | null;
  /** Placeholder label, e.g. "Poster" → "[POSTER, 4:5]". */
  placeholderLabel: string;
  caption: CaptionProps["parts"];
}

export interface EditorialGridProps {
  recipe: GridRecipeName;
  items: readonly EditorialItem[];
  /**
   * Recipe slot the first item takes. Lets consecutive grids (a brand's
   * month groups) continue one composition instead of each restarting it.
   */
  offset?: number;
}

// ---------- Brand row ----------

export interface BrandListProps {
  brands: readonly BrandRowProps[];
}

export interface BrandRowProps {
  /** 1-based position, shown as "01". */
  index: number;
  name: string;
  href: string;
  summary: string;
  previews: readonly (MediaImage | null)[];
}

// ---------- Rich text ----------

/**
 * Rich text as the queries return it, not as it's stored: RICH_TEXT_PROJECTION
 * swaps each figure's asset reference for the asset's id and LQIP. Every
 * rich-text query uses that projection, so one query's type stands for all.
 */
export type RichTextValue = NonNullable<NonNullable<NOTE_QUERY_RESULT>["body"]>;

export interface RichTextProps {
  value: RichTextValue | null | undefined;
  className?: string;
}
