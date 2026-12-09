/**
 * Video timestamps as people write them: "45", "4:05", "1:02:03".
 * Used to validate chapters and runtimes in the Studio, and to seek the video
 * player when a chapter is clicked.
 */
const TIMESTAMP_PATTERN = /^(?:(\d+):)?(?:(\d{1,2}):)?(\d{1,2})$/;

/** Converts "h:mm:ss", "m:ss" or "ss" to seconds. Returns null when malformed. */
export function parseTimestamp(value: string): number | null {
  const parts = value.trim().split(":");
  if (parts.length > 3 || !TIMESTAMP_PATTERN.test(value.trim())) return null;

  const numbers = parts.map(Number);
  // Every unit below the largest must be under 60 ("1:75" is not a time).
  if (numbers.slice(1).some((n) => n >= 60)) return null;

  return numbers.reduce((total, n) => total * 60 + n, 0);
}

/** True when the value parses as a timestamp. */
export function isTimestamp(value: string): boolean {
  return parseTimestamp(value) !== null;
}

/** Formats seconds as "m:ss", or "h:mm:ss" from one hour up. */
export function formatTimestamp(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const ss = String(seconds).padStart(2, "0");

  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${ss}` : `${minutes}:${ss}`;
}
