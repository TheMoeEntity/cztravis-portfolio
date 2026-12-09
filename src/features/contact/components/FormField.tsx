import type { FormFieldProps } from "@/features/contact/types";

/** A labelled field with Figma's underline (label caps above, 1px ink rule below). */
export function FormField({ id, label, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-ink pb-1">
      <label htmlFor={id} className="text-label text-ink-muted uppercase">
        {label}
      </label>
      {children}
    </div>
  );
}
