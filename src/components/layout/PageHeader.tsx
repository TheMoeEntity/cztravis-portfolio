import { Container } from "@/components/layout/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { PageHeaderProps } from "@/types/ui";

/* Figma: 32px between label and a 144px title, 24px over a 128px one. */
const TITLE_GAP_CLASS: Record<NonNullable<PageHeaderProps["size"]>, string> = {
  144: "gap-8",
  128: "gap-6",
};

const SPACING_CLASS: Record<NonNullable<PageHeaderProps["spacing"]>, string> = {
  tight: "pb-12",
  default: "pb-16",
};

/**
 * The top of every index and detail page: a large title (with an optional
 * label above it) on the left, the intro line bottom-right (Figma: 96px
 * above, 48 or 64 below).
 *
 * Side by side only from 1024px: on a 768px tablet the title's half was
 * ~260px wide, so a long title ("Sample episode: A poster from one
 * photograph") broke into five lines beside a squeezed intro. Below 1024
 * the intro sits under the title instead.
 */
export function PageHeader({
  title,
  intro,
  eyebrow,
  size = 144,
  spacing = "default",
}: PageHeaderProps) {
  return (
    <header>
      <Container
        className={`flex flex-col gap-8 pt-24 lg:flex-row lg:items-end lg:justify-between lg:gap-16 ${SPACING_CLASS[spacing]}`}
      >
        <div className={`flex max-w-208 flex-col ${TITLE_GAP_CLASS[size]}`}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <DisplayHeading as="h1" size={size}>
            {title}
          </DisplayHeading>
        </div>
        {intro && <p className="max-w-100 text-body text-ink-muted">{intro}</p>}
      </Container>
    </header>
  );
}
