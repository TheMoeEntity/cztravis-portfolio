import { SOCIAL_PLATFORMS } from "@/constants/content";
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

/**
 * Props for the full footer. Availability defaults to open: a missing setting
 * shouldn't announce "Not taking new work" by accident.
 */
export function toCtaFooterProps(settings: Settings): CtaFooterProps {
  return {
    email: settings?.email,
    availability: {
      isOpen: settings?.availability?.isOpen ?? true,
      label: settings?.availability?.label,
    },
    socials: toSocialLinks(settings?.socials ?? null),
  };
}
