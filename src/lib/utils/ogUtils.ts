/**
 * Title size for a share card: big for a short title, smaller as it grows,
 * so long titles still fit in three lines of the text column.
 */
export function ogTitleSize(title: string, hasImage: boolean): number {
  const length = title.length;
  if (hasImage) return length <= 18 ? 80 : length <= 36 ? 64 : 52;
  return length <= 18 ? 112 : length <= 36 ? 88 : 64;
}

/** "Side project · Motion · 2026": the parts that exist, joined. */
export function ogEyebrow(...parts: readonly (string | number | null | undefined)[]): string {
  return parts.filter((part) => part !== null && part !== undefined && part !== "").join(" · ");
}
