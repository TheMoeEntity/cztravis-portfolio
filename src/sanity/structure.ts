import { CaseIcon } from "@sanity/icons/Case";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentIcon } from "@sanity/icons/Document";
import { UserIcon } from "@sanity/icons/User";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

import { DELIVERABLE_BY_BRAND_TEMPLATE, SINGLETON_IDS } from "@/constants/sanity";

/** A sidebar item that opens the one document of a singleton type directly. */
function singletonItem(
  S: StructureBuilder,
  id: (typeof SINGLETON_IDS)[keyof typeof SINGLETON_IDS],
  title: string,
  icon: typeof CogIcon,
) {
  return S.listItem()
    .id(id)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(id).documentId(id).title(title));
}

/**
 * The Studio sidebar, ordered by how often each thing is edited: weekly brand
 * work near the top, rarely touched settings first but separate.
 *
 * Deliverables open per brand. There will be hundreds of them, and the
 * question is always "what did we post for Speakeasy?", not "show me every
 * deliverable". New deliverables created there are already linked to the
 * brand.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      singletonItem(S, SINGLETON_IDS.siteSettings, "Site settings", CogIcon),
      singletonItem(S, SINGLETON_IDS.aboutPage, "About page", UserIcon),
      S.divider(),
      S.documentTypeListItem("project").title("Side projects"),
      S.documentTypeListItem("brand").title("Brands").icon(CaseIcon),
      S.listItem()
        .id("deliverablesByBrand")
        .title("Deliverables")
        .icon(DocumentIcon)
        .child(
          S.documentTypeList("brand")
            .title("Deliverables by brand")
            .child((brandId) =>
              S.documentList()
                .title("Deliverables")
                .schemaType("deliverable")
                .filter('_type == "deliverable" && brand._ref == $brandId')
                .params({ brandId })
                .defaultOrdering([{ field: "date", direction: "desc" }])
                .initialValueTemplates([
                  S.initialValueTemplateItem(DELIVERABLE_BY_BRAND_TEMPLATE, { brandId }),
                ]),
            ),
        ),
      S.documentTypeListItem("film").title("Films"),
      S.documentTypeListItem("note").title("Notes"),
      S.divider(),
      S.documentTypeListItem("inquiry").title("Inquiries"),
    ]);
