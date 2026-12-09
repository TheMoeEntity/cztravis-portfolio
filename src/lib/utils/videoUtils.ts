/** YouTube video ids are 11 characters from this alphabet. */
const YOUTUBE_ID_PATTERN = /^[\w-]{11}$/;

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
]);

/**
 * Extracts the video id from any common YouTube URL shape:
 * watch?v=, youtu.be/, /embed/, /shorts/, /live/. Returns null for anything
 * else, so the Studio can reject a wrong link before it is published.
 */
export function parseYouTubeId(input: string): string | null {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }

  if (!YOUTUBE_HOSTS.has(url.hostname)) return null;

  const candidate =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : (url.searchParams.get("v") ??
        url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ??
        null);

  return candidate && YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
}
