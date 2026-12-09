import { ROUTES } from "@/constants/routes";

/**
 * URL of a note's page. Shared because two features link to notes: the
 * notes pages themselves, and the film page ("Follow this film in Notes").
 */
export function noteHref(slug: string): string {
  return `${ROUTES.notes}/${slug}`;
}
