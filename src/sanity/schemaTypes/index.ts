import type { SchemaTypeDefinition } from "sanity";

import { aboutPageType } from "@/sanity/schemaTypes/documents/aboutPage";
import { brandType } from "@/sanity/schemaTypes/documents/brand";
import { deliverableType } from "@/sanity/schemaTypes/documents/deliverable";
import { filmType } from "@/sanity/schemaTypes/documents/film";
import { inquiryType } from "@/sanity/schemaTypes/documents/inquiry";
import { noteType } from "@/sanity/schemaTypes/documents/note";
import { projectType } from "@/sanity/schemaTypes/documents/project";
import { siteSettingsType } from "@/sanity/schemaTypes/documents/siteSettings";
import { creditsType } from "@/sanity/schemaTypes/objects/credits";
import { figureType } from "@/sanity/schemaTypes/objects/figure";
import {
  chapterType,
  guestWorkType,
  loopClipType,
  processStepType,
  storyboardFrameType,
} from "@/sanity/schemaTypes/objects/mediaItems";
import { pullQuoteType, richTextType } from "@/sanity/schemaTypes/objects/richText";
import { seoType } from "@/sanity/schemaTypes/objects/seo";
import { faqItemType, socialLinkType } from "@/sanity/schemaTypes/objects/siteItems";
import { videoEmbedType } from "@/sanity/schemaTypes/objects/videoEmbed";

/** Every schema type the Studio and TypeGen know about. */
export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  siteSettingsType,
  aboutPageType,
  projectType,
  brandType,
  deliverableType,
  filmType,
  noteType,
  inquiryType,
  // Objects
  figureType,
  seoType,
  videoEmbedType,
  creditsType,
  processStepType,
  loopClipType,
  storyboardFrameType,
  chapterType,
  guestWorkType,
  socialLinkType,
  faqItemType,
  pullQuoteType,
  richTextType,
];
