import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";
import type { LinkFooterProps } from "@/types/ui";

type FooterSize = NonNullable<LinkFooterProps["size"]>;
type FooterTone = NonNullable<LinkFooterProps["tone"]>;

const SIZE_CLASS: Record<FooterSize, string> = {
  40: "text-display-40",
  56: "text-display-56",
};

/* Figma: index footers are 48px tall in padding, the film footer 64px on its darker hairline. */
const BORDER_CLASS: Record<FooterTone, string> = { light: "border-line", dark: "border-line-dark" };
const PADDING_CLASS: Record<FooterTone, string> = { light: "py-12", dark: "py-16" };

/**
 * Index pages: one large link ("Start a project") and the legal line. The
 * film page uses the larger, dark variant ("Follow this film in Notes").
 */
export function LinkFooter({ label, href, size = 40, tone = "light" }: LinkFooterProps) {
  return (
    <footer className={`border-t ${BORDER_CLASS[tone]}`}>
      <Container
        className={`flex flex-wrap items-baseline justify-between gap-6 ${PADDING_CLASS[tone]}`}
      >
        <Link
          href={href}
          className={`font-display leading-none hover:underline ${SIZE_CLASS[size]}`}
        >
          {label}
        </Link>
        <CopyrightLine />
      </Container>
    </footer>
  );
}
