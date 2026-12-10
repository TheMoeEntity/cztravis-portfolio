/*
 * The site chrome's icons (mobile menu, back to top): thin 24px line
 * drawings in the current text colour, light enough to sit beside the
 * Newsreader Light wordmark.
 * Decorative: each button carries its own label.
 */
const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

/** Three lines: "open the menu". */
export function MenuIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/** A cross: "close the menu". */
export function CloseIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** An arrow pointing up: "back to the top". */
export function ArrowUpIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}
