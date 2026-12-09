import { defineArrayMember, defineField, defineType } from "sanity";

import { PERSONAL_WORK_LABEL } from "@/constants/content";

/** The Credits block on project pages: Role, Tools, Client. (Year lives on the project.) */
export const creditsType = defineType({
  name: "credits",
  title: "Credits",
  type: "object",
  fields: [
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({
      name: "tools",
      title: "Tools",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "string",
      description: `Leave empty for personal work; the site then shows "${PERSONAL_WORK_LABEL}".`,
    }),
  ],
});
