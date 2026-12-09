import type { FormFieldProps } from "@/features/contact/types";
import { fieldErrorId } from "@/features/contact/utils/contactUtils";

/**
 * A labelled field with Figma's underline (label caps above, 1px ink rule
 * below). An error appears under the rule; the field points to it with
 * aria-describedby, so screen readers read it with the field.
 */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1 border-b border-ink pb-1">
        <label htmlFor={id} className="text-label text-ink-muted uppercase">
          {label}
        </label>
        {children}
      </div>
      {error && (
        <p id={fieldErrorId(id)} className="text-body-sm text-ink">
          {error}
        </p>
      )}
    </div>
  );
}
