import { Container } from "@/components/layout/Container";
import { BrandList } from "@/components/shared/BrandList";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HOME_BRAND_WORK_NOTE, SECTION_LABELS } from "@/constants/copy";
import type { BrandWorkSectionProps } from "@/features/brands/types";

/** Home → Brand work: label and studio note, then the numbered brand rows. */
export function BrandWorkSection({ brands }: BrandWorkSectionProps) {
  if (brands.length === 0) return null;
  return (
    <section className="pt-section">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <Eyebrow as="h2">{SECTION_LABELS.brandWork}</Eyebrow>
          <p className="text-body-sm leading-[1.2] text-ink-muted">{HOME_BRAND_WORK_NOTE}</p>
        </div>
        <BrandList brands={brands} />
      </Container>
    </section>
  );
}
