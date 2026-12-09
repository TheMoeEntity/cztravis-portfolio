/** Field limits, shared by the client check, the server check and the inputs. */
export const CONTACT_LIMITS = {
  nameMax: 100,
  /** RFC 5321's practical maximum for an address. */
  emailMax: 254,
  projectTypeMax: 80,
  messageMin: 20,
  messageMax: 5000,
} as const;

/** At most this many inquiries per visitor (by IP) within the window. */
export const RATE_LIMIT = { max: 3, windowMinutes: 15 } as const;

/** People take longer than this to fill in four fields; scripts don't. */
export const MIN_FILL_SECONDS = 3;

/**
 * Inquiries are saved as "inquiry.<uuid>". A dot puts a document on a private
 * path: the dataset is public, but documents on a path are only readable
 * with a token (Sanity hides drafts the same way).
 */
export const INQUIRY_ID_PREFIX = "inquiry.";

/** Names of the two hidden spam-check fields. "website" tempts form-filling bots. */
export const HONEYPOT_FIELD = "website";
export const STARTED_AT_FIELD = "startedAt";

export const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Resend's shared test sender; it only delivers to the Resend account's own address. */
export const RESEND_TEST_SENDER = "CZ.Travis site <onboarding@resend.dev>";

/** Give up on the email after this long; the inquiry is already saved. */
export const EMAIL_TIMEOUT_MS = 8000;
