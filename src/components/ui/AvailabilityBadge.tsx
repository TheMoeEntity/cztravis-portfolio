import { AVAILABILITY_LABELS } from "@/constants/placeholders";
import type { AvailabilityBadgeProps } from "@/types/ui";

/**
 * "● Open to commissions". Figma only shows the open state; when Travis is
 * closed to work the dot turns hollow, so the state doesn't rely on the
 * words alone.
 */
export function AvailabilityBadge({ isOpen, label }: AvailabilityBadgeProps) {
  const text = label?.trim() || (isOpen ? AVAILABILITY_LABELS.open : AVAILABILITY_LABELS.closed);
  return (
    <p className="flex items-center gap-2.5 text-body-sm leading-[1.2] text-ink-muted">
      <span
        aria-hidden
        className={`size-2 shrink-0 rounded-full ${isOpen ? "bg-ink" : "border border-ink-muted"}`}
      />
      {text}
    </p>
  );
}
