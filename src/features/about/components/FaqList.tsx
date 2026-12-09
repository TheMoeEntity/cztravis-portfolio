import type { FaqListProps } from "@/features/about/types";

/**
 * About → Questions. Every answer is visible, as in Figma: three short
 * answers don't need an accordion, and hiding them would cost a click and
 * keep them out of search results.
 *
 * Question and answer sit side by side (400 and 380px in Figma, with a 48px
 * gap) and stack on phones.
 */
export function FaqList({ items }: FaqListProps) {
  return (
    <dl className="border-b border-line">
      {items.map(({ question, answer }) => (
        <div
          key={question}
          className="grid gap-4 border-t border-line py-8 md:grid-cols-[400fr_380fr] md:gap-12"
        >
          <dt className="font-display text-display-28 leading-[1.2]">{question}</dt>
          <dd className="text-body text-ink-muted">{answer}</dd>
        </div>
      ))}
    </dl>
  );
}
