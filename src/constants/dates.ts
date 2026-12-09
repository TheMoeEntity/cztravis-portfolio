/**
 * Month names for display. Spelled out here rather than taken from Intl,
 * whose output depends on the runtime's ICU version (newer ones abbreviate
 * September as "Sept" in en-GB). The server and the visitor's browser can run
 * different versions, and a client component formats the same date in both,
 * so any difference would also break hydration.
 */
export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
