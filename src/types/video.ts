import type { Ref } from "react";

import type { MediaImage } from "@/types/ui";

/**
 * Something the player can play. Each provider has its own adapter; adding
 * Mux later means one more member here and one more adapter, nothing else.
 */
export type VideoSource =
  { provider: "youtube"; id: string } | { provider: "file"; url: string; mimeType?: string | null };

export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "ended";

/** What the controls show. Adapters report changes to it. */
export interface PlayerSnapshot {
  status: PlayerStatus;
  currentTime: number;
  duration: number;
  muted: boolean;
}

export interface AdapterCallbacks {
  onChange: (change: Partial<PlayerSnapshot>) => void;
  onError: (error: Error) => void;
}

export interface AdapterOptions {
  autoplay: boolean;
  /** Seconds to start from (a chapter clicked before the video loaded). */
  startAt?: number;
}

/** The common surface every provider is driven through. */
export interface VideoAdapter {
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  setMuted: (muted: boolean) => void;
  destroy: () => void;
}

export type CreateVideoAdapter<S extends VideoSource = VideoSource> = (
  mount: HTMLElement,
  source: S,
  callbacks: AdapterCallbacks,
  options: AdapterOptions,
) => Promise<VideoAdapter>;

/** What a keyboard shortcut asks the player to do. */
export type PlayerKeyAction = "toggle" | "back" | "forward" | "fullscreen" | "mute";

/** Lets a parent (the chapter list) drive the player. */
export interface VideoPlayerHandle {
  seekTo: (seconds: number) => void;
}

export interface VideoPlayerProps {
  source: VideoSource;
  /** Shown until play is pressed; also the fallback if the video fails. */
  poster?: MediaImage | null;
  /** Names the player for screen readers ("Video: …"). */
  title: string;
  ref?: Ref<VideoPlayerHandle>;
  onTimeChange?: (seconds: number) => void;
  /** Dark frames for film pages (placeholder colour on the surface). */
  tone?: "light" | "dark";
  preload?: boolean;
}

export interface VideoControlsProps {
  snapshot: PlayerSnapshot;
  isFullscreen: boolean;
  canFullscreen: boolean;
  onToggle: () => void;
  onSeek: (seconds: number) => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
}

export interface LoopVideoProps {
  url: string;
  mimeType?: string | null;
  poster?: MediaImage | null;
  /** The technique the clip shows; captions it and names it for screen readers. */
  label: string;
}

/** A chapter ready to render: start in seconds and as displayed. */
export interface ChapterItem {
  key: string;
  title: string;
  start: number;
  label: string;
}

/** Raw chapter from Sanity. */
export interface ChapterInput {
  _key: string;
  title?: string | null;
  start?: string | null;
}

/** A Sanity video field (videoEmbed). */
export interface VideoEmbedInput {
  provider?: string | null;
  url?: string | null;
}

export interface ChapterListProps {
  chapters: readonly ChapterItem[];
  /** The chapter playing now, marked with aria-current. */
  activeKey: string | null;
  onSelect: (seconds: number) => void;
}
