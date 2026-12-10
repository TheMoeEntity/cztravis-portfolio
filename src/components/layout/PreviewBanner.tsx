"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useIsPresentationTool } from "next-sanity/hooks";

import { PREVIEW_COPY } from "@/constants/copy";
import { exitPreview } from "@/lib/sanity/previewActions";

/**
 * Shown while previewing drafts in an ordinary tab, so nobody mistakes
 * unpublished changes for the live site (and can leave with one click).
 * Hidden inside the Studio's Presentation tool, which has its own controls.
 */
export function PreviewBanner() {
  const inPresentation = useIsPresentationTool();
  const pathname = usePathname();
  const query = useSearchParams().toString();
  if (inPresentation !== false) return null;

  return (
    <aside
      data-preview-banner
      aria-label={PREVIEW_COPY.label}
      className="fixed inset-x-4 bottom-4 z-50 flex flex-wrap items-center justify-between gap-4 bg-ink px-5 py-3 text-bg md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="text-ui">
        <span className="uppercase">{PREVIEW_COPY.label}</span> · {PREVIEW_COPY.status}
      </p>
      <form action={exitPreview}>
        <input type="hidden" name="redirectTo" value={query ? `${pathname}?${query}` : pathname} />
        <button type="submit" className="text-ui underline underline-offset-4">
          {PREVIEW_COPY.exit}
        </button>
      </form>
    </aside>
  );
}
