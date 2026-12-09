import type { CreateVideoAdapter, VideoSource } from "@/types/video";

/**
 * Drives a plain <video> (a file in Sanity, later any MP4) through the common
 * adapter surface. The element reports everything through events, so there
 * is no polling.
 */
export const createFileAdapter: CreateVideoAdapter<
  Extract<VideoSource, { provider: "file" }>
> = async (mount, source, { onChange, onError }, { autoplay, startAt = 0 }) => {
  const video = document.createElement("video");
  video.playsInline = true;
  video.preload = "metadata";
  video.className = "absolute inset-0 size-full object-cover";
  video.setAttribute("aria-hidden", "true");
  video.tabIndex = -1;
  const sourceElement = document.createElement("source");
  sourceElement.src = source.url;
  if (source.mimeType) sourceElement.type = source.mimeType;
  video.append(sourceElement);

  const listeners: [keyof HTMLVideoElementEventMap, () => void][] = [
    ["loadedmetadata", () => onChange({ duration: video.duration, muted: video.muted })],
    ["timeupdate", () => onChange({ currentTime: video.currentTime })],
    ["playing", () => onChange({ status: "playing" })],
    ["waiting", () => onChange({ status: "loading" })],
    ["pause", () => onChange({ status: video.ended ? "ended" : "paused" })],
    ["volumechange", () => onChange({ muted: video.muted })],
    ["error", () => onError(new Error("The video file couldn't be played."))],
  ];
  for (const [event, listener] of listeners) video.addEventListener(event, listener);

  // A blocked autoplay (the browser wants a fresh click) isn't an error:
  // the player just shows as paused.
  const play = () => {
    video.play().catch(() => onChange({ status: "paused" }));
  };

  if (startAt > 0) video.currentTime = startAt;
  mount.append(video);
  if (autoplay) play();

  return {
    play,
    pause: () => video.pause(),
    seek: (seconds) => {
      video.currentTime = seconds;
    },
    setMuted: (muted) => {
      video.muted = muted;
    },
    destroy: () => {
      for (const [event, listener] of listeners) video.removeEventListener(event, listener);
      video.pause();
      video.remove();
    },
  };
};
