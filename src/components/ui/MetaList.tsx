import type { MetaListProps } from "@/types/ui";

/**
 * Label and value pairs, as a description list so screen readers announce
 * each pair together.
 *
 * - rows (project and film credits): a 120px label column beside the value,
 *   both 14px.
 * - columns (brand meta row): up to four equal columns, the label in caps
 *   above a 16px value.
 */
export function MetaList({ items, layout = "rows", className = "" }: MetaListProps) {
  if (layout === "columns") {
    return (
      <dl className={`grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 ${className}`}>
        {items.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-2">
            <dt className="text-label text-ink-muted uppercase">{label}</dt>
            <dd className="text-body leading-normal">{value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={`flex flex-col gap-4 text-body-sm ${className}`}>
      {items.map(({ label, value }) => (
        <div key={label} className="grid grid-cols-[7.5rem_minmax(0,16.25rem)] gap-6">
          <dt className="leading-normal text-ink-muted">{label}</dt>
          <dd className="leading-normal">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
