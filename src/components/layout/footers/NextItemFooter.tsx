import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/TextLink";
import type { NextItemFooterProps } from "@/types/ui";

/**
 * Detail pages: a giant link to the next project or brand, so visitors keep
 * browsing instead of hitting a dead end, then a way back to the index.
 */
export function NextItemFooter({ eyebrow, title, href, back }: NextItemFooterProps) {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col pt-16 pb-12">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Link
          href={href}
          className="mt-6 font-display text-display-128 text-balance hover:underline"
        >
          {title}
        </Link>
        <div className="mt-24 flex items-baseline justify-between gap-6">
          <TextLink href={back.href} muted>
            {back.label}
          </TextLink>
          <CopyrightLine />
        </div>
      </Container>
    </footer>
  );
}
