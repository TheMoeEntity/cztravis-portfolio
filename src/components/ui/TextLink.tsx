import Link from "next/link";

import type { TextLinkProps } from "@/types/ui";

/**
 * Plain text links: "All work", "View film", "Watch". Figma shows no hover
 * state, so the underline on hover is ours: it tells mouse users the text is
 * clickable without changing the resting design.
 */
export function TextLink({ href, children, muted = false, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`text-ui underline-offset-4 hover:underline ${muted ? "text-ink-muted hover:text-ink" : "text-ink"} ${className}`}
    >
      {children}
    </Link>
  );
}
