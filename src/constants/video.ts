/** Arrow keys and J/L move the playhead by this much. */
export const SEEK_STEP_SECONDS = 5;

/** How often the YouTube adapter reads the playhead (its API has no time event). */
export const YOUTUBE_POLL_MS = 250;

/** Loops start once this share of the clip is on screen. */
export const LOOP_VISIBLE_THRESHOLD = 0.5;

/** Privacy-enhanced embed host: no YouTube cookies until the visitor plays. */
export const YOUTUBE_EMBED_HOST = "https://www.youtube-nocookie.com";

export const YOUTUBE_API_SRC = "https://www.youtube.com/iframe_api";

/** Labels for the player's controls (also their accessible names). */
export const PLAYER_LABELS = {
  play: "Play",
  pause: "Pause",
  mute: "Mute",
  unmute: "Unmute",
  fullscreen: "Full screen",
  exitFullscreen: "Exit full screen",
  seek: "Seek",
  error: "Couldn't load the video.",
  watchElsewhere: "Watch on YouTube",
  chapters: "Chapters",
} as const;

/** YouTube's public embed path, for structured data (the player itself uses the no-cookie host). */
export const YOUTUBE_PUBLIC_EMBED = "https://www.youtube.com/embed";

/** YouTube's thumbnail CDN: `${host}/${id}/hqdefault.jpg`. */
export const YOUTUBE_THUMBNAIL_HOST = "https://i.ytimg.com/vi";
