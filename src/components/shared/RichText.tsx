import { PortableText, type PortableTextComponents } from "next-sanity";

import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { MediaImage, RichTextProps } from "@/types/ui";

/*
 * How each Portable Text node renders. Defined once at module level (not per
 * render) so React sees stable component identities.
 *
 * Only what the schema allows is mapped: paragraphs, one heading level, bold,
 * italic, links, pull quotes and figures. Anything else in old content falls
 * back to PortableText's defaults instead of crashing the page.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-body-lg">{children}</p>,
    h2: ({ children }) => (
      <DisplayHeading as="h2" size={36} className="mt-8">
        {children}
      </DisplayHeading>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : undefined;
      const external = href?.startsWith("http");
      return (
        <a
          href={href}
          className="underline underline-offset-4"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    pullQuote: ({ value }: { value: { text?: string } }) => (
      <blockquote className="my-8 border-l border-line pl-8">
        <DisplayHeading as="p" size={44}>
          {value.text}
        </DisplayHeading>
      </blockquote>
    ),
    figure: ({ value }: { value: MediaImage & { caption?: string } }) => (
      <figure className="my-8 flex flex-col gap-3">
        <MediaFrame image={value} ratio="3:2" sizes="(min-width: 768px) 728px, 100vw" />
        {value.caption && (
          <figcaption className="text-label text-ink-muted uppercase">{value.caption}</figcaption>
        )}
      </figure>
    ),
  },
};

/** Body copy from the Studio (about page, essays). Renders nothing when empty. */
export function RichText({ value, className = "" }: RichTextProps) {
  if (!value || value.length === 0) return null;
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
