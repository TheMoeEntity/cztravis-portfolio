import type {
  DELIVERABLE_TYPES,
  DISCIPLINES,
  FILM_STATUSES,
  INQUIRY_STATUSES,
  NOTE_KINDS,
  SOCIAL_PLATFORMS,
} from "@/constants/content";

/** An option in a fixed list: the stored value and its display label. */
export interface ContentOption {
  readonly value: string;
  readonly title: string;
}

/** Union of the stored values of an option list, e.g. "poster" | "motion" | "identity". */
export type OptionValue<T extends readonly ContentOption[]> = T[number]["value"];

export type Discipline = OptionValue<typeof DISCIPLINES>;
export type DeliverableType = OptionValue<typeof DELIVERABLE_TYPES>;
export type NoteKind = OptionValue<typeof NOTE_KINDS>;
export type FilmStatus = OptionValue<typeof FILM_STATUSES>;
export type SocialPlatform = OptionValue<typeof SOCIAL_PLATFORMS>;
export type InquiryStatus = OptionValue<typeof INQUIRY_STATUSES>;
