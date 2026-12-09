/** A static cut of a Google font, subset to the characters an image needs. */
export interface GoogleFontRequest {
  family: string;
  weight: number;
  /** Optical size axis, for families that have one (Newsreader: 6–72). */
  opticalSize?: number;
  /** Only these characters are downloaded. */
  text: string;
}

export interface WordmarkIconOptions {
  /** Square edge in px. */
  size: number;
}
