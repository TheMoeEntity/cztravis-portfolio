import { splitEmail } from "@/lib/utils/textUtils";
import type { EmailAddressProps } from "@/types/ui";

const SIZE_CLASS: Record<EmailAddressProps["size"], string> = {
  64: "text-display-64",
  56: "text-display-56",
};

/**
 * The big email address (footers, Contact), as a mailto: link. At display
 * sizes it can be wider than its column, so it may wrap after the "@" (the
 * <wbr>); wrap-anywhere is only the last resort on very narrow screens.
 */
export function EmailAddress({ email, size }: EmailAddressProps) {
  const [local, domain] = splitEmail(email);
  return (
    <a
      href={`mailto:${email}`}
      className={`font-display tracking-[-0.01em] wrap-anywhere hover:underline ${SIZE_CLASS[size]}`}
    >
      {local}
      <wbr />
      {domain}
    </a>
  );
}
