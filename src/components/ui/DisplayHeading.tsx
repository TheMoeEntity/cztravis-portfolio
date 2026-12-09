import type { DisplayHeadingProps, DisplaySize } from "@/types/ui";

/*
 * Written out in full: Tailwind finds class names by reading the source, so
 * a class built at runtime (`text-display-${size}`) would never be generated.
 */
const SIZE_CLASS: Record<DisplaySize, string> = {
  180: "text-display-180",
  144: "text-display-144",
  128: "text-display-128",
  120: "text-display-120",
  64: "text-display-64",
  56: "text-display-56",
  44: "text-display-44",
  40: "text-display-40",
  36: "text-display-36",
  28: "text-display-28",
};

/**
 * Newsreader display text. Size and heading level are separate on purpose:
 * the size follows the design, the level follows the page outline. A 64px
 * brand name inside a list is still an h3.
 */
export function DisplayHeading({
  as: Tag = "h2",
  size,
  children,
  className = "",
}: DisplayHeadingProps) {
  return (
    <Tag className={`font-display text-pretty ${SIZE_CLASS[size]} ${className}`}>{children}</Tag>
  );
}
