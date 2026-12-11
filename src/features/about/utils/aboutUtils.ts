import type { Thing } from "schema-dts";

import { PAGE_DESCRIPTIONS, PAGE_TITLES } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { jsonLdImage } from "@/lib/sanity/jsonLdImage";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  profilePageJsonLd,
} from "@/lib/utils/structuredDataUtils";
import {
  FAQ_PLACEHOLDER_QUESTIONS,
  PLACEHOLDER_TEXT,
  SERVICES_PLACEHOLDER,
  TOOLS_PLACEHOLDER,
} from "@/constants/placeholders";
import type { FaqItem } from "@/features/about/types";
import { listOrPlaceholder } from "@/lib/utils/collectionUtils";
import type { ABOUT_QUERY_RESULT } from "@/types/sanity.generated";

export function aboutTools(about: ABOUT_QUERY_RESULT): readonly string[] {
  return listOrPlaceholder(about?.tools, TOOLS_PLACEHOLDER);
}

export function aboutServices(services: readonly string[] | null | undefined): readonly string[] {
  return listOrPlaceholder(services, SERVICES_PLACEHOLDER);
}

/** The questions, or Figma's three with "[Your answer.]" while there are none. */
export function aboutFaqs(about: ABOUT_QUERY_RESULT): FaqItem[] {
  const faqs = about?.faqs ?? [];
  if (faqs.length > 0) {
    return faqs.map(({ question, answer }) => ({
      question,
      answer: answer ?? PLACEHOLDER_TEXT.answer,
    }));
  }
  return FAQ_PLACEHOLDER_QUESTIONS.map((question) => ({
    question,
    answer: PLACEHOLDER_TEXT.answer,
  }));
}

/**
 * About's structured data: a profile page about the site's person, and the
 * questions Travis has written. Placeholder questions are left out: they
 * show on the page until real ones exist, but aren't facts to publish.
 */
export function aboutJsonLd(about: ABOUT_QUERY_RESULT, base: string): Thing[] {
  const faqs = (about?.faqs ?? []).flatMap(({ question, answer }) =>
    question && answer ? [{ question, answer }] : [],
  );
  return [
    profilePageJsonLd({
      base,
      path: ROUTES.about,
      name: PAGE_TITLES.about,
      description: about?.seo?.description ?? about?.statement ?? PAGE_DESCRIPTIONS.about,
      image: jsonLdImage(about?.seo?.image ?? about?.portrait),
      dateModified: about?._updatedAt,
    }),
    faqPageJsonLd(base, ROUTES.about, faqs),
    breadcrumbJsonLd(base, [{ name: PAGE_TITLES.about, path: ROUTES.about }]),
  ].filter((entity): entity is NonNullable<typeof entity> => entity !== null);
}
