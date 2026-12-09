import { wordmarkIcon } from "@/lib/og/wordmarkIcon";

/** Home-screen icon on iOS (iOS rounds the corners itself). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return wordmarkIcon({ size: size.width });
}
