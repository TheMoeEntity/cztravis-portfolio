import { PAGE_TITLES } from "@/constants/copy";
import { FILM_STATUSES } from "@/constants/content";
import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { getFilmPage } from "@/features/film/services/filmService";
import { ogCard } from "@/lib/og/ogCard";
import { optionTitle } from "@/lib/utils/collectionUtils";
import { ogEyebrow } from "@/lib/utils/ogUtils";

/** The film's share card: its still, title and stage. */
export const alt = OG_ALT.film;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const film = await getFilmPage();
  return ogCard({
    eyebrow: ogEyebrow(OG_EYEBROWS.film, optionTitle(FILM_STATUSES, film?.status), film?.year),
    title: film?.title ?? PAGE_TITLES.film,
    description: film?.logline,
    image: film?.seo?.image ?? film?.still ?? film?.poster,
  });
}
