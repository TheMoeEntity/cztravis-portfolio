import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { CONTACT_MESSAGES } from "@/constants/copy";
import type { ContactSuccessProps } from "@/features/contact/types";

/**
 * Takes the form's place once it's sent. It receives focus, so screen
 * readers announce it and keyboard users don't land back at the top.
 */
export function ContactSuccess({ ref }: ContactSuccessProps) {
  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex flex-col gap-4 outline-none">
      <DisplayHeading as="h2" size={36}>
        {CONTACT_MESSAGES.successTitle}
      </DisplayHeading>
      <p className="text-body-lg text-ink-muted">{CONTACT_MESSAGES.successBody}</p>
    </div>
  );
}
