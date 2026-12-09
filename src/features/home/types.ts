import type { MediaImage } from "@/types/ui";

export interface HomeHeroProps {
  headline: string;
  subline?: string | null;
  image?: MediaImage | null;
}
