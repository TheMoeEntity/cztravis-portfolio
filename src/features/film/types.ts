import type { MediaImage, MetaItem } from "@/types/ui";
import type { VideoSource } from "@/types/video";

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

/** A storyboard as Sanity returns it (Home band and film page alike). */
export type StoryboardInput = readonly {
  _key: string;
  image?: MediaImage | null;
  shot?: string | null;
}[];

/** The film page, ready to render (placeholders already applied). */
export interface FilmPageProps {
  title: string;
  meta: readonly (string | null | undefined)[];
  logline: string;
  still?: MediaImage | null;
  /** The film or its trailer; the still shows on its own until there is one. */
  video: VideoSource | null;
  credits: MetaItem[];
  statement: string;
  storyboard: StoryboardFrame[];
  /** The newest note about this film, else the Notes index. */
  followHref: string;
}

export interface StoryboardOptions {
  /** Caption each frame "Scene n · shot" (the film page; the Home band has none). */
  captions: boolean;
}
