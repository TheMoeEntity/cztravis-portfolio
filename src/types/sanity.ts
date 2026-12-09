import type {
  AboutPage,
  Brand,
  Deliverable,
  Film,
  Note,
  Project,
  SiteSettings,
} from "@/types/sanity.generated";

/** Parameters of the "new deliverable for this brand" Studio template. */
export interface DeliverableTemplateParams {
  brandId: string;
}

/**
 * A document as the seed script writes it: the generated document type
 * without the fields Sanity sets itself.
 */
export type SeedDocument<T extends { _id: string }> = Omit<T, "_createdAt" | "_updatedAt" | "_rev">;

/** Every document type the seed script writes. Add a type here to seed it. */
export type SeededDocument =
  | SeedDocument<SiteSettings>
  | SeedDocument<Brand>
  | SeedDocument<Project>
  | SeedDocument<Deliverable>
  | SeedDocument<Note>
  | SeedDocument<Film>
  | SeedDocument<AboutPage>;

/** What the publish webhook's projection sends: `{_id, _type}`. */
export interface RevalidateWebhookBody {
  _id?: string;
  _type?: string;
}

/** Dependencies of the webhook handler, passed in so tests can supply their own. */
export interface RevalidateWebhookOptions {
  /** SANITY_REVALIDATE_SECRET, or undefined when it isn't configured. */
  secret: string | undefined;
  /** Expires a cache tag. The route passes Next's revalidateTag. */
  revalidate: (tag: string) => void;
  /** Wait for Sanity's eventual consistency before expiring (3s). Tests turn it off. */
  waitForConsistency?: boolean;
}

/** What draft mode changes about a Sanity read (nothing, outside preview). */
export type PreviewOverrides = { perspective?: "drafts"; stega?: false };

/** Fields the Presentation tool reads to find a slugged document's page. */
export interface SlugLocationValue {
  title?: string;
  slug?: string;
}

/** Fields the Presentation tool reads to find a deliverable's brand page. */
export interface DeliverableLocationValue {
  title?: string;
  brandName?: string;
  brandSlug?: string;
}
