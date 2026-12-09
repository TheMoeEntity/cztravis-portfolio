import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/TextLink";
import type { SectionHeaderProps } from "@/types/ui";

/** A section's label with an optional link opposite: "SELECTED WORK ……… All work". */
export function SectionHeader({ title, link, className = "" }: SectionHeaderProps) {
  return (
    <div className={`flex items-baseline justify-between gap-6 ${className}`}>
      <Eyebrow as="h2">{title}</Eyebrow>
      {link && <TextLink href={link.href}>{link.label}</TextLink>}
    </div>
  );
}
