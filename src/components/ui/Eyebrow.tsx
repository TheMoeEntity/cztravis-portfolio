import type { EyebrowProps } from "@/types/ui";

/**
 * The small uppercase label above a section or title ("SELECTED WORK",
 * "NEXT PROJECT"). Figma's "Label/12 caps" style in ink-muted.
 *
 * Pass `as="h2"` when it is the section's heading, so screen-reader users can
 * jump between sections by heading.
 */
export function Eyebrow({ as: Tag = "p", children, className = "" }: EyebrowProps) {
  return <Tag className={`text-label text-ink-muted uppercase ${className}`}>{children}</Tag>;
}
