import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MinimalFooter } from "@/components/layout/footers/MinimalFooter";
import { LINK_LABELS, NOT_FOUND_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";

const LINKS = [
  { label: LINK_LABELS.allWork, href: ROUTES.work },
  { label: LINK_LABELS.startProject, href: ROUTES.contact },
] as const;

/**
 * The 404 body. Figma has no 404 frame, so it reuses the page-header pattern
 * (label, 144px title, muted intro on the right) and the minimal footer, then
 * offers the two ways back into the site.
 */
export function NotFoundView() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow={NOT_FOUND_COPY.eyebrow}
          title={NOT_FOUND_COPY.title}
          intro={NOT_FOUND_COPY.intro}
        />
        <Container className="pb-section">
          <ul className="flex flex-wrap gap-8 border-t border-line pt-8">
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="text-ui underline-offset-4 hover:underline">
                  {label} →
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <MinimalFooter />
    </>
  );
}
