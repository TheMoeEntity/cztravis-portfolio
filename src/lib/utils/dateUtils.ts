import { MONTH_NAMES } from "@/constants/dates";
import type { MonthGroup } from "@/types/collections";

/*
 * Dates in the content are calendar dates ("2026-11-12"), not instants. They
 * are formatted straight from the string, never through a Date, so a
 * visitor's time zone can't shift one into the previous day or month, and
 * through a fixed month table, so every runtime prints the same thing.
 */

/** Year, month (1–12) and day of a calendar date, without any Date or time zone. */
function dateParts(date: string): { year: string; month: string; day: number } {
  const [year = "", month = "", day = ""] = date.slice(0, 10).split("-");
  return { year, month: MONTH_NAMES[Number(month) - 1] ?? "", day: Number(day) };
}

/** "2026-11-12" → "2026-11". */
export function monthKey(date: string): string {
  return date.slice(0, 7);
}

/** "2026-11-12" → "November 2026". */
export function formatMonthYear(date: string): string {
  const { year, month } = dateParts(date);
  return `${month} ${year}`;
}

/** "2026-11-12" → "12 Nov 2026". */
export function formatShortDate(date: string): string {
  const { year, month, day } = dateParts(date);
  return `${day} ${month.slice(0, 3)} ${year}`;
}

/**
 * Groups items by calendar month, keeping their order within each month and
 * the order in which months first appear (so newest-first input gives
 * newest-first groups). Items without a date are left out.
 */
export function groupByMonth<T>(
  items: readonly T[],
  dateOf: (item: T) => string | null | undefined,
): MonthGroup<T>[] {
  const groups = new Map<string, MonthGroup<T>>();
  for (const item of items) {
    const date = dateOf(item);
    if (!date) continue;
    const key = monthKey(date);
    const group = groups.get(key) ?? { key, label: formatMonthYear(date), items: [] };
    group.items.push(item);
    groups.set(key, group);
  }
  return [...groups.values()];
}
