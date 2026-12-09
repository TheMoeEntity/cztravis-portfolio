import { YOUTUBE_API_SRC, YOUTUBE_EMBED_HOST, YOUTUBE_POLL_MS } from "@/constants/video";
import type { CreateVideoAdapter, PlayerStatus, VideoSource } from "@/types/video";
import type { YouTubeNamespace, YouTubePlayerState } from "@/types/youtube";

let apiPromise: Promise<YouTubeNamespace> | null = null;

/**
 * Loads YouTube's player script once per page, however many players there
 * are. It announces itself through a global callback; any callback set
 * before us is kept. A failed load is forgotten, so the next play retries.
 */
function loadYouTubeApi(): Promise<YouTubeNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = YOUTUBE_API_SRC;
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      script.remove();
      reject(new Error("The YouTube player failed to load."));
    };
    document.head.append(script);
  });
  return apiPromise;
}

const STATUS_BY_STATE: Partial<Record<YouTubePlayerState, PlayerStatus>> = {
  0: "ended",
  1: "playing",
  2: "paused",
  3: "loading",
  5: "paused",
};

/**
 * Drives a YouTube embed through the common adapter surface.
 *
 * YouTube's own controls, keyboard shortcuts and fullscreen are switched off
 * and the iframe ignores the pointer: the site's controls sit on top and
 * keep keyboard focus, so every provider behaves the same. The API has no
 * time event, so the playhead is read every 250ms while playing.
 */
export const createYouTubeAdapter: CreateVideoAdapter<
  Extract<VideoSource, { provider: "youtube" }>
> = async (mount, source, { onChange, onError }, { autoplay, startAt = 0 }) => {
  const YT = await loadYouTubeApi();
  const target = document.createElement("div");
  mount.append(target);

  return new Promise((resolve) => {
    let poll: ReturnType<typeof setInterval> | undefined;
    const stopPolling = () => clearInterval(poll);

    const player = new YT.Player(target, {
      host: YOUTUBE_EMBED_HOST,
      videoId: source.id,
      width: "100%",
      height: "100%",
      playerVars: {
        autoplay: autoplay ? 1 : 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        playsinline: 1,
        rel: 0,
        start: Math.floor(startAt),
        origin: window.location.origin,
      },
      events: {
        onReady: ({ target: ready }) => {
          const iframe = ready.getIframe();
          iframe.style.pointerEvents = "none";
          iframe.tabIndex = -1;
          iframe.setAttribute("aria-hidden", "true");
          onChange({ duration: ready.getDuration(), muted: ready.isMuted() });
          if (autoplay) ready.playVideo();
          resolve({
            play: () => player.playVideo(),
            pause: () => player.pauseVideo(),
            seek: (seconds) => {
              player.seekTo(seconds, true);
              onChange({ currentTime: seconds });
            },
            setMuted: (muted) => {
              if (muted) player.mute();
              else player.unMute();
              onChange({ muted });
            },
            destroy: () => {
              stopPolling();
              player.destroy();
              target.remove();
            },
          });
        },
        onStateChange: ({ data, target: changed }) => {
          const status = STATUS_BY_STATE[data];
          if (status) onChange({ status, duration: changed.getDuration() });
          stopPolling();
          if (data === 1) {
            poll = setInterval(
              () => onChange({ currentTime: changed.getCurrentTime() }),
              YOUTUBE_POLL_MS,
            );
          }
        },
        onError: ({ data }) => onError(new Error(`YouTube player error ${data}.`)),
      },
    });
  });
};
