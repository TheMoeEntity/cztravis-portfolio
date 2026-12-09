"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { SECTION_LABELS } from "@/constants/copy";
import type { ChapterListProps } from "@/types/video";

/**
 * Chapters as real buttons: Tab reaches each one, Enter or Space jumps the
 * player there (and starts it, if it hadn't started). The chapter playing
 * now is marked for sighted visitors and announced as current.
 */
export function ChapterList({ chapters, activeKey, onSelect }: ChapterListProps) {
  if (chapters.length === 0) return null;
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow as="h2">{SECTION_LABELS.chapters}</Eyebrow>
      <ol className="border-t border-line">
        {chapters.map(({ key, title, start, label }) => {
          const isActive = key === activeKey;
          return (
            <li key={key} className="border-b border-line">
              <button
                type="button"
                onClick={() => onSelect(start)}
                aria-current={isActive ? "true" : undefined}
                className={`grid w-full grid-cols-[4.5rem_1fr] gap-6 py-4 text-left text-body transition-colors hover:text-ink ${
                  isActive ? "text-ink" : "text-ink-muted"
                }`}
              >
                <span className="text-label leading-[inherit] uppercase tabular-nums">
                  <span className="sr-only">Jump to </span>
                  {label}
                </span>
                <span>{title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
