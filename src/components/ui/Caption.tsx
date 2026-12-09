import { joinMeta } from "@/lib/utils/textUtils";
import type { CaptionProps } from "@/types/ui";

/** The line under an image: "[PROJECT TITLE] · MOTION · [YEAR]". */
export function Caption({ parts, className = "" }: CaptionProps) {
  const text = joinMeta(parts);
  if (!text) return null;
  return <p className={`text-label text-ink-muted uppercase ${className}`}>{text}</p>;
}
