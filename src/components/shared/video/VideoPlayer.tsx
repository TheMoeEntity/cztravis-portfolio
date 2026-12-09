"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

import { PlayIcon } from "@/components/shared/video/PlayerIcons";
import { VideoControls } from "@/components/shared/video/VideoControls";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PLAYER_LABELS, SEEK_STEP_SECONDS } from "@/constants/video";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { createVideoAdapter } from "@/lib/video/createAdapter";
import { clampTime, playerKeyAction } from "@/lib/utils/playerUtils";
import type { PlayerSnapshot, VideoAdapter, VideoPlayerProps } from "@/types/video";

const INITIAL_SNAPSHOT: PlayerSnapshot = {
  status: "idle",
  currentTime: 0,
  duration: 0,
  muted: false,
};

const noSubscription = () => () => {};

/**
 * The site's video player, for any provider (see src/lib/video).
 *
 * Until play is pressed it's only the poster and a button: no YouTube
 * script, no iframe, no third-party cookies, and nothing to download for
 * visitors who never play. Pressing play loads the provider and starts it.
 *
 * Keyboard (while focus is anywhere in the player): Space or K plays and
 * pauses, Left/Right or J/L seek 5 seconds, F toggles full screen, M mutes.
 * Every control is also a real button or slider, reachable with Tab.
 */
export function VideoPlayer({
  source,
  poster,
  title,
  ref,
  onTimeChange,
  tone = "light",
  preload = false,
}: VideoPlayerProps) {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const adapterRef = useRef<VideoAdapter | null>(null);
  const loadingRef = useRef<Promise<VideoAdapter> | null>(null);
  const disposedRef = useRef(false);
  const onTimeChangeRef = useRef(onTimeChange);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [snapshot, setSnapshot] = useState(INITIAL_SNAPSHOT);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // The server can't know whether full screen is allowed (iPhone Safari
  // only allows it for <video> itself), so the button appears after hydration.
  const canFullscreen = useSyncExternalStore(
    noSubscription,
    () => document.fullscreenEnabled,
    () => false,
  );

  useEffect(() => {
    onTimeChangeRef.current = onTimeChange;
  }, [onTimeChange]);

  const update = useCallback((change: Partial<PlayerSnapshot>) => {
    setSnapshot((current) => ({ ...current, ...change }));
    if (change.currentTime !== undefined) onTimeChangeRef.current?.(change.currentTime);
  }, []);

  const start = useCallback(
    (startAt?: number) => {
      const mount = mountRef.current;
      if (loadingRef.current || !mount) return;
      setStarted(true);
      setFailed(false);
      update({ status: "loading", ...(startAt === undefined ? {} : { currentTime: startAt }) });
      loadingRef.current = createVideoAdapter(
        mount,
        source,
        { onChange: update, onError: () => setFailed(true) },
        { autoplay: true, startAt },
      ).then(
        (adapter) => {
          // Unmounted while loading: tear it down at once.
          if (disposedRef.current) adapter.destroy();
          else adapterRef.current = adapter;
          return adapter;
        },
        (error: unknown) => {
          loadingRef.current = null;
          setFailed(true);
          throw error;
        },
      );
      loadingRef.current.catch(() => {});
    },
    [source, update],
  );

  useEffect(() => {
    disposedRef.current = false;
    return () => {
      disposedRef.current = true;
      adapterRef.current?.destroy();
      adapterRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () =>
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const target = clampTime(seconds, snapshot.duration);
      const adapter = adapterRef.current;
      if (adapter) adapter.seek(target);
      else start(target);
    },
    [snapshot.duration, start],
  );

  const toggle = useCallback(() => {
    const adapter = adapterRef.current;
    if (!adapter) return start();
    if (snapshot.status === "playing" || snapshot.status === "loading") return adapter.pause();
    if (snapshot.status === "ended") adapter.seek(0);
    adapter.play();
  }, [snapshot.status, start]);

  const toggleMute = useCallback(() => {
    adapterRef.current?.setMuted(!snapshot.muted);
  }, [snapshot.muted]);

  const toggleFullscreen = useCallback(() => {
    // A refusal (an embedded frame, a browser setting) leaves the player as
    // it was; there's nothing to tell the visitor, so it's swallowed.
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : containerRef.current?.requestFullscreen();
    request?.catch(() => {});
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      seekTo: (seconds: number) => {
        seek(seconds);
        adapterRef.current?.play();
        // Chapters sit below the player: bring it into view so the jump is
        // seen, and move focus there so the shortcuts work straight away.
        const container = containerRef.current;
        container?.focus({ preventScroll: true });
        container?.scrollIntoView({
          block: "nearest",
          behavior: reducedMotion ? "auto" : "smooth",
        });
      },
    }),
    [seek, reducedMotion],
  );

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const action = playerKeyAction(event.key);
    if (!action) return;
    const target = event.target as HTMLElement;
    // Space on a focused button presses that button; arrows on the
    // scrubber move it. Let the browser do both.
    if (event.key === " " && target.closest("button")) return;
    if (target instanceof HTMLInputElement && (action === "back" || action === "forward")) return;
    event.preventDefault();
    switch (action) {
      case "toggle":
        return toggle();
      case "back":
        return seek(snapshot.currentTime - SEEK_STEP_SECONDS);
      case "forward":
        return seek(snapshot.currentTime + SEEK_STEP_SECONDS);
      case "mute":
        return toggleMute();
      case "fullscreen":
        return canFullscreen ? toggleFullscreen() : undefined;
    }
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={`Video: ${title}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="group relative overflow-hidden bg-bg outline-offset-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-ink"
    >
      <MediaFrame
        image={poster}
        ratio="16:9"
        tone={tone}
        preload={preload}
        sizes="(min-width: 1440px) 1312px, 100vw"
      />
      <div ref={mountRef} className="absolute inset-0 [&>iframe]:size-full" />

      {!started && (
        <button
          type="button"
          onClick={() => {
            start();
            // This button unmounts once playing starts. Keep focus in the
            // player so Space, arrows, F and M keep working.
            containerRef.current?.focus({ preventScroll: true });
          }}
          aria-label={`${PLAYER_LABELS.play}: ${title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-ink text-bg transition-transform group-hover:scale-105 md:size-20">
            <PlayIcon />
          </span>
        </button>
      )}

      {started && !failed && (
        <>
          {/* Click anywhere on the picture to play or pause. Hidden from
              screen readers and Tab: the Play button below does the same. */}
          <div aria-hidden="true" className="absolute inset-0" onClick={toggle} />
          <VideoControls
            snapshot={snapshot}
            isFullscreen={isFullscreen}
            canFullscreen={canFullscreen}
            onToggle={toggle}
            onSeek={seek}
            onToggleMute={toggleMute}
            onToggleFullscreen={toggleFullscreen}
          />
        </>
      )}

      {failed && (
        <div
          role="alert"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg/85 text-center"
        >
          <p className="text-body">{PLAYER_LABELS.error}</p>
          {source.provider === "youtube" && (
            <a
              href={`https://www.youtube.com/watch?v=${source.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ui underline underline-offset-4"
            >
              {PLAYER_LABELS.watchElsewhere}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
