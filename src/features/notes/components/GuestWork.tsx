import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SECTION_LABELS } from "@/constants/copy";
import type { GuestWorkProps } from "@/features/notes/types";
import { joinMeta } from "@/lib/utils/textUtils";

/** Episode → up to three pieces by the guest, captioned "Title · Year". */
export function GuestWork({ items }: GuestWorkProps) {
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow as="h2">{SECTION_LABELS.guestWork}</Eyebrow>
      <ul className="grid gap-6 sm:grid-cols-3">
        {items.map(({ key, image, title, year }) => (
          <li key={key}>
            <figure className="flex flex-col gap-3">
              <MediaFrame
                image={image}
                ratio="4:5"
                sizes="(min-width: 1440px) 227px, (min-width: 640px) 30vw, 100vw"
              />
              <figcaption className="text-label text-ink-muted uppercase">
                {joinMeta([title, year?.toString()])}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
