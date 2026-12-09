import { Eyebrow } from "@/components/ui/Eyebrow";
import { SECTION_LABELS } from "@/constants/copy";
import type { AboutListsProps } from "@/features/about/types";

/** About → Tools and services: two short lists side by side. */
export function AboutLists({ tools, services }: AboutListsProps) {
  return (
    <div className="grid gap-12 sm:grid-cols-2">
      {[
        { label: SECTION_LABELS.tools, items: tools },
        { label: SECTION_LABELS.services, items: services },
      ].map(({ label, items }) => (
        <div key={label} className="flex flex-col gap-2">
          <Eyebrow as="h3">{label}</Eyebrow>
          <ul className="text-body leading-[2]">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
