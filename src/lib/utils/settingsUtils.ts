import { SOCIAL_PLATFORMS } from "@/constants/content";
import { CONTACT_EMAIL } from "@/constants/site";
import type { SITE_SETTINGS_QUERY_RESULT } from "@/types/sanity.generated";
import type { CtaFooterProps, SocialLinkItem } from "@/types/ui";

type Settings = SITE_SETTINGS_QUERY_RESULT;

/** Social links with their display names ("instagram" → "Instagram"). */
export function toSocialLinks(socials: NonNullable<Settings>["socials"]): SocialLinkItem[] {
  return (socials ?? []).map(({ platform, url }) => ({
    label: SOCIAL_PLATFORMS.find((option) => option.value === platform)?.title ?? platform,
    url,
  }));
}

/** Travis's public email: Site settings, else the built-in address. */
export function siteEmail(settings: Settings): string {
  return settings?.email || CONTACT_EMAIL;
}

/**
 * Props for the footers and Contact. The email falls back to CONTACT_EMAIL, so
 * there's always a working address. Availability defaults to open: a missing
 * setting shouldn't announce "Not taking new work" by accident.
 */
export function toCtaFooterProps(settings: Settings): CtaFooterProps {
  return {
    email: siteEmail(settings),
    availability: {
      isOpen: settings?.availability?.isOpen ?? true,
      label: settings?.availability?.label,
    },
    socials: toSocialLinks(settings?.socials ?? null),
  };
}
