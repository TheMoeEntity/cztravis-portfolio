import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";
import { EmailAddress } from "@/components/shared/EmailAddress";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import type { CtaFooterProps } from "@/types/ui";

/**
 * The footer with the big email address. "full" (Home): availability, email,
 * social links, then the wordmark and legal line. "compact" (About): one row,
 * availability and email on the left, the legal line on the right.
 */
export function CtaFooter({ email, availability, socials, variant = "full" }: CtaFooterProps) {
  const contact = (
    <div className="flex flex-col gap-6">
      <AvailabilityBadge {...availability} />
      <EmailAddress email={email} size={64} />
    </div>
  );

  if (variant === "compact") {
    return (
      <footer className="border-t border-line">
        <Container className="flex flex-col gap-10 pt-16 pb-12 md:flex-row md:items-end md:justify-between">
          {contact}
          <CopyrightLine />
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-24 pt-24 pb-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {contact}
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-8">
              {socials.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} className="text-ui underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex items-baseline justify-between gap-6">
          <p className="text-label text-ink-muted uppercase">cz.</p>
          <CopyrightLine />
        </div>
      </Container>
    </footer>
  );
}
