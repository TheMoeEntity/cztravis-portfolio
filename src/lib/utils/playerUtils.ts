import { parseTimestamp, formatTimestamp } from "@/lib/utils/timeUtils";
import { parseYouTubeId } from "@/lib/utils/videoUtils";
import type {
  ChapterInput,
  ChapterItem,
  PlayerKeyAction,
  VideoEmbedInput,
  VideoSource,
} from "@/types/video";

/*
 * The player's shortcuts, the same ones YouTube and most players use, so
 * nobody has to learn new ones: Space or K plays and pauses, Left/Right or
 * J/L step back and forward, F toggles full screen, M toggles mute.
 */
const KEY_ACTIONS: Record<string, PlayerKeyAction> = {
  " ": "toggle",
  k: "toggle",
  arrowleft: "back",
  j: "back",
  arrowright: "forward",
  l: "forward",
  f: "fullscreen",
  m: "mute",
};

/** The action a key asks for, or null if the player ignores it. */
export function playerKeyAction(key: string): PlayerKeyAction | null {
  return KEY_ACTIONS[key.toLowerCase()] ?? null;
}

/** Keeps a seek target inside the video (and at 0 while the length is unknown). */
export function clampTime(seconds: number, duration: number): number {
  if (!Number.isFinite(seconds) || seconds < 0) return 0;
  return duration > 0 ? Math.min(seconds, duration) : seconds;
}

/** "0:42 / 3:15", or just "0:42" while the length is unknown. */
export function formatProgress(currentTime: number, duration: number): string {
  const current = formatTimestamp(currentTime);
  return duration > 0 ? `${current} / ${formatTimestamp(duration)}` : current;
}

/** A Sanity video field as a playable source, or null if it isn't one. */
export function toVideoSource(embed: VideoEmbedInput | null | undefined): VideoSource | null {
  if (embed?.provider !== "youtube" || !embed.url) return null;
  const id = parseYouTubeId(embed.url);
  return id ? { provider: "youtube", id } : null;
}

/** A Sanity file as a playable source (breakdown loops). */
export function toFileSource(
  url: string | null | undefined,
  mimeType?: string | null,
): VideoSource | null {
  return url ? { provider: "file", url, mimeType } : null;
}

/** Chapters with valid timestamps, in playing order. */
export function toChapterItems(
  chapters: readonly ChapterInput[] | null | undefined,
): ChapterItem[] {
  return (chapters ?? [])
    .flatMap(({ _key, title, start }) => {
      const seconds = start ? parseTimestamp(start) : null;
      return seconds === null || !title
        ? []
        : [{ key: _key, title, start: seconds, label: formatTimestamp(seconds) }];
    })
    .sort((a, b) => a.start - b.start);
}

/** The chapter playing at this time: the last one that has started. */
export function activeChapterKey(chapters: readonly ChapterItem[], seconds: number): string | null {
  let active: string | null = null;
  for (const chapter of chapters) {
    if (chapter.start <= seconds) active = chapter.key;
    else break;
  }
  return active;
}
