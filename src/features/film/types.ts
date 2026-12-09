import type { MediaImage } from "@/types/ui";

export interface StoryboardFrame {
  key: string;
  image?: MediaImage | null;
  /** "Scene 1 · [Shot description]". The Home band shows frames without one. */
  caption?: string;
}

export interface StoryboardProps {
  title: string;
  frames: readonly StoryboardFrame[];
}

/** The Home film band, ready to render (placeholders already applied). */
export interface FilmBandProps {
  title: string;
  /** "In development · Short film". */
  meta: readonly (string | null | undefined)[];
  logline: string;
  href: string;
  still?: MediaImage | null;
  poster?: MediaImage | null;
  storyboard: readonly StoryboardFrame[];
}
