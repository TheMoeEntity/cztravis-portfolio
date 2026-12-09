/*
 * The player's icons: 20px line drawings in the current text colour, so they
 * follow the ink tokens. Decorative: every button carries its own label.
 */
const ICON_PROPS = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function PlayIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M6 4.5v11l9-5.5z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M7 4.5v11M13 4.5v11" />
    </svg>
  );
}

export function VolumeIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3.5 8v4h3l4 3.5v-11l-4 3.5z" />
      <path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9" />
    </svg>
  );
}

export function MutedIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3.5 8v4h3l4 3.5v-11l-4 3.5z" />
      <path d="m13.5 8 4 4M17.5 8l-4 4" />
    </svg>
  );
}

export function ExpandIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4" />
    </svg>
  );
}

export function CollapseIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M7.5 3.5v4h-4M12.5 3.5v4h4M7.5 16.5v-4h-4M12.5 16.5v-4h4" />
    </svg>
  );
}
