/*
 * The Sanity CLI looks for its Studio config at the project root. The real
 * config lives in src/sanity/config.ts with the rest of the CMS code. This
 * file only points the CLI at it.
 */
export { default } from "./src/sanity/config";
