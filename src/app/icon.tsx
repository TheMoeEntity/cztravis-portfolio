import { wordmarkIcon } from "@/lib/og/wordmarkIcon";

/** Browser tab icon: the "cz." wordmark. Rendered to a PNG at build time. */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return wordmarkIcon({ size: size.width });
}
