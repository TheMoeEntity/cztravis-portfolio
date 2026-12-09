import type { AdapterCallbacks, AdapterOptions, VideoAdapter, VideoSource } from "@/types/video";

/**
 * Picks the adapter for a source. Each adapter is imported on demand, so a
 * page downloads the YouTube code only when someone presses play on a
 * YouTube video.
 */
export async function createVideoAdapter(
  mount: HTMLElement,
  source: VideoSource,
  callbacks: AdapterCallbacks,
  options: AdapterOptions,
): Promise<VideoAdapter> {
  switch (source.provider) {
    case "youtube": {
      const { createYouTubeAdapter } = await import("@/lib/video/youtubeAdapter");
      return createYouTubeAdapter(mount, source, callbacks, options);
    }
    case "file": {
      const { createFileAdapter } = await import("@/lib/video/fileAdapter");
      return createFileAdapter(mount, source, callbacks, options);
    }
  }
}
