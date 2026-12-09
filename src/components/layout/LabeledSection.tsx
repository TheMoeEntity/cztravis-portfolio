import { Eyebrow } from "@/components/ui/Eyebrow";
import type { LabeledSectionProps } from "@/types/ui";

/**
 * The recurring "label on the left, content on the right" block: Meaning,
 * Credits, Overview, Tools and services, Questions. Figma gives the label a
 * 416px column and the content 832px, exactly 1:2, with a 64px gap. On
 * phones the label stacks above.
 */
export function LabeledSection({ label, children, className = "" }: LabeledSectionProps) {
  return (
    <section className={`grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16 ${className}`}>
      <Eyebrow as="h2">{label}</Eyebrow>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
