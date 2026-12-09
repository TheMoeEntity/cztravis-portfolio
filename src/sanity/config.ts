"use client";

/*
 * The Studio's configuration.
 *
 * "use client" matters here. The config is full of functions (validation
 * rules, `hidden` callbacks, the sidebar structure), and functions can't be
 * sent from a Server Component to a Client Component. With the directive,
 * the /studio page passes a *reference* to this module, and the browser loads
 * the config itself.
 *
 * The Sanity CLI reads this file too, through the root sanity.config.ts.
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { SANITY_API_VERSION, STUDIO_BASE_PATH } from "@/constants/sanity";
import { SITE_NAME } from "@/constants/site";
import { clientEnv } from "@/lib/env";
import { presentationOptions } from "@/sanity/presentation";
import { schemaTypes } from "@/sanity/schemaTypes";
import { documentActions, templates } from "@/sanity/singletons";
import { structure } from "@/sanity/structure";

export default defineConfig({
  name: "default",
  title: SITE_NAME,
  basePath: STUDIO_BASE_PATH,
  projectId: clientEnv.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: clientEnv.NEXT_PUBLIC_SANITY_DATASET,
  schema: { types: schemaTypes, templates },
  document: { actions: documentActions },
  plugins: [
    structureTool({ structure }),
    presentationTool(presentationOptions),
    visionTool({ defaultApiVersion: SANITY_API_VERSION }),
  ],
});
