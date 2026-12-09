import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { EMAIL_PLACEHOLDER } from "@/constants/placeholders";
import type { CtaFooterProps } from "@/types/ui";

/**
 * The full footer (Home, About): availability, the big email address, social
 * links, then the legal line.
 *
 * Until Travis supplies an email it shows Figma's "[your email]" as plain
 * text, never a mailto: link to nowhere.
 */
export function CtaFooter({ email, availability, socials }: CtaFooterProps) {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-24 pt-24 pb-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <AvailabilityBadge {...availability} />
            {email ? (
              <a
                href={`mailto:${email}`}
                className="font-display text-display-64 tracking-[-0.01em] break-all hover:underline"
              >
                {email}
              </a>
            ) : (
              <p className="font-display text-display-64 tracking-[-0.01em]">{EMAIL_PLACEHOLDER}</p>
            )}
          </div>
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
