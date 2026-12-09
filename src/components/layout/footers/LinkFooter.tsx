import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";
import type { LinkFooterProps } from "@/types/ui";

/** Index pages: one large link ("Start a project") and the legal line. */
export function LinkFooter({ label, href }: LinkFooterProps) {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-wrap items-baseline justify-between gap-6 py-12">
        <Link href={href} className="font-display text-display-40 leading-none hover:underline">
          {label}
        </Link>
        <CopyrightLine />
      </Container>
    </footer>
  );
}
