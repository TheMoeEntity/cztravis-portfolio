import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { EmailAddress } from "@/components/shared/EmailAddress";
import { PLACEHOLDER_TEXT } from "@/constants/placeholders";
import type { ContactDetailsProps } from "@/features/contact/types";

/** Contact → left column: availability, email, reply time, socials. */
export function ContactDetails({ email, availability, replyTime, socials }: ContactDetailsProps) {
  return (
    <div className="flex flex-col gap-8">
      <AvailabilityBadge {...availability} />
      <EmailAddress email={email} size={56} />
      <p className="text-body text-ink-muted">{replyTime ?? PLACEHOLDER_TEXT.replyTime}</p>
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
  );
}
