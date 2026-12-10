"use client";

import type { MouseEvent } from "react";

import { ArrowUpIcon } from "@/components/layout/SiteIcons";
import { SCROLL_TOP_LABEL } from "@/constants/copy";
import { SCROLL_TOP_THRESHOLD_SCREENS, SITE_TOP_ID } from "@/constants/routes";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrolledPast } from "@/hooks/useScrolledPast";

/**
 * "Back to top": a round button in the bottom-right corner that appears once
 * you've scrolled a screen down, for long pages (brand deliverables, notes).
 *
 * It's a link to the header (#site-top), not a plain button, because that's
 * what it is: a jump to a place on the page. The click handler improves it:
 * a smooth scroll (instant when the visitor asks for reduced motion), no
 * "#site-top" left in the address bar, and focus moved to the header, so a
 * keyboard user's next Tab starts from the top instead of somewhere near
 * the bottom.
 *
 * While hidden it's `inert`: invisible things mustn't be reachable by Tab
 * or announced by screen readers. In draft preview it moves up to clear the
 * preview bar, which uses the same corner.
 */
export function ScrollTopButton() {
  const isVisible = useScrolledPast(SCROLL_TOP_THRESHOLD_SCREENS);
  const reducedMotion = usePrefersReducedMotion();

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    document.getElementById(SITE_TOP_ID)?.focus({ preventScroll: true });
  };

  return (
    <a
      href={`#${SITE_TOP_ID}`}
      onClick={scrollToTop}
      aria-label={SCROLL_TOP_LABEL}
      inert={!isVisible}
      data-visible={isVisible}
      className="fixed right-4 bottom-4 z-40 flex size-11 translate-y-2 items-center justify-center rounded-full border border-line bg-bg/85 text-ink opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-200 hover:bg-line data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 motion-reduce:transition-none md:right-6 md:bottom-6 [body:has([data-preview-banner])_&]:bottom-24"
    >
      <ArrowUpIcon />
    </a>
  );
}
