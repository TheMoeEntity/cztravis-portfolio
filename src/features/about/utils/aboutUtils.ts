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
