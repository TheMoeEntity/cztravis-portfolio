"use client";

import {
  CollapseIcon,
  ExpandIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  VolumeIcon,
} from "@/components/shared/video/PlayerIcons";
import { PLAYER_LABELS } from "@/constants/video";
import { formatProgress } from "@/lib/utils/playerUtils";
import { formatTimestamp } from "@/lib/utils/timeUtils";
import type { VideoControlsProps } from "@/types/video";

const BUTTON_CLASS =
  "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-ink/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-ink";

/**
 * The control bar: play/pause, time, scrubber, mute, full screen. Figma has
 * no player design, so it uses the site's own type and ink colours.
 *
 * On phones the scrubber takes a full row above the buttons, so it's wide
 * enough to drag; from tablet up it sits inline between time and mute.
 *
 * The DOM order (play, time, scrubber, mute, full screen) is deliberate and
 * the same at every width: it's the order Tab and screen readers follow.
 * On phones `order-first` moves the scrubber up visually only, so focus
 * goes Play → scrubber while the scrubber is drawn above Play. That is
 * acceptable: the order still makes sense (WCAG 2.4.3 asks for a meaningful
 * order, not a pixel match), phone screen readers follow the DOM anyway,
 * and keyboard users on tablets and up (768px+) get an exact match. Putting
 * the scrubber first in the DOM would move the mismatch to desktop, where
 * most keyboard users are.
 *
 * It stays visible while paused, on hover, while focus is inside the player
 * (so keyboard users always see where they are), and always on touch
 * screens, which have no hover.
 */
export function VideoControls({
  snapshot: { status, currentTime, duration, muted },
  isFullscreen,
  canFullscreen,
  onToggle,
  onSeek,
  onToggleMute,
  onToggleFullscreen,
}: VideoControlsProps) {
  const isPlaying = status === "playing" || status === "loading";
  return (
    <div
      data-visible={!isPlaying}
      className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-3 gap-y-1 bg-linear-to-t from-bg/90 to-transparent px-4 pt-6 pb-2 text-ink opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 data-[visible=true]:opacity-100 md:gap-4 md:px-6 md:pt-16 md:pb-5 [@media(hover:none)]:opacity-100"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? PLAYER_LABELS.pause : PLAYER_LABELS.play}
        className={BUTTON_CLASS}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="shrink-0 text-label tabular-nums">
        {formatProgress(currentTime, duration)}
      </span>
      <input
        type="range"
        min={0}
        max={duration > 0 ? duration : 0}
        step={1}
        value={Math.min(currentTime, duration > 0 ? duration : currentTime)}
        disabled={duration <= 0}
        onChange={(event) => onSeek(Number(event.target.value))}
        aria-label={PLAYER_LABELS.seek}
        aria-valuetext={`${formatTimestamp(currentTime)} of ${formatTimestamp(duration)}`}
        className="order-first h-6 min-w-0 basis-full cursor-pointer accent-ink disabled:cursor-default md:order-none md:h-1 md:flex-1 md:basis-auto"
      />
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? PLAYER_LABELS.unmute : PLAYER_LABELS.mute}
        aria-pressed={muted}
        className={`ml-auto md:ml-0 ${BUTTON_CLASS}`}
      >
        {muted ? <MutedIcon /> : <VolumeIcon />}
      </button>
      {canFullscreen && (
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? PLAYER_LABELS.exitFullscreen : PLAYER_LABELS.fullscreen}
          className={BUTTON_CLASS}
        >
          {isFullscreen ? <CollapseIcon /> : <ExpandIcon />}
        </button>
      )}
    </div>
  );
}
