import type { ReactNode } from "react";

import type { AvailabilityBadgeProps, SocialLinkItem } from "@/types/ui";

export interface ContactDetailsProps {
  email: string;
  availability: AvailabilityBadgeProps;
  replyTime?: string | null;
  socials: readonly SocialLinkItem[];
}

export interface ContactFormProps {
  /** Options of the "Project type" field (siteSettings → services). */
  projectTypes: readonly string[];
}

export interface FormFieldProps {
  id: string;
  label: string;
  children: ReactNode;
}
