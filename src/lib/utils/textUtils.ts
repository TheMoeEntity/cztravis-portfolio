/** Counts words separated by whitespace. Empty or whitespace-only text is 0. */
export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

/**
 * Turns a name into a URL- and id-safe slug: lowercase ASCII letters and
 * digits joined by single hyphens. Accents are folded ("Café" → "cafe").
 */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Joins meta parts with Figma's middle dot, skipping empty ones: "Poster · 2026". */
export function joinMeta(parts: readonly (string | null | undefined)[]): string {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" · ");
}

/** A list position as the design shows it: 1 → "01". */
export function padIndex(position: number): string {
  return String(position).padStart(2, "0");
}

/**
 * An email split after its "@" ("ezetravis17@" + "gmail.com"), so a display
 * size can wrap it there instead of mid-word. No "@" → the whole address first.
 */
export function splitEmail(email: string): [string, string] {
  const at = email.lastIndexOf("@");
  return at === -1 ? [email, ""] : [email.slice(0, at + 1), email.slice(at + 1)];
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Makes text safe to put inside HTML (an email body, for instance). */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

/** Collapses line breaks and runs of spaces, for one-line places like an email subject. */
export function singleLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}
