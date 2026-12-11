import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

/*
 * Architecture rules (feature-based structure, see README "Project structure").
 * Dependencies flow one way:
 *
 *   app → features → components · hooks · lib → constants · types
 *
 * - A feature may import only from itself, never from another feature. When a
 *   page needs several features, its page.tsx combines them.
 * - Shared layers (components, hooks, lib) never import features or app.
 * - types may import other layers' types (`import type`) but no runtime code.
 * - proxy (src/proxy.ts) runs before rendering, so it may use lib, constants
 *   and types only: nothing that would pull the page tree into its bundle.
 * - sanity (Studio schemas and config) is reachable only from app (the /studio
 *   route). Site code reads content through lib/sanity, never the schemas, so
 *   the Studio's large bundle can't leak into public pages.
 * Breaking a rule is a lint error, so CI fails instead of a reviewer having to
 * notice.
 */
const ELEMENTS = [
  { type: "app", pattern: "src/app", partialMatch: false },
  { type: "feature", pattern: "src/features/*", partialMatch: false, capture: ["name"] },
  { type: "components", pattern: "src/components", partialMatch: false },
  { type: "hooks", pattern: "src/hooks", partialMatch: false },
  { type: "lib", pattern: "src/lib", partialMatch: false },
  { type: "constants", pattern: "src/constants", partialMatch: false },
  { type: "types", pattern: "src/types", partialMatch: false },
  { type: "styles", pattern: "src/styles", partialMatch: false },
  { type: "sanity", pattern: "src/sanity", partialMatch: false },
];

/** Shorthand for "may import elements of these types". */
const to = (...types) => ({ to: { element: { types } } });

const boundariesConfig = {
  files: ["src/**/*.{ts,tsx}"],
  plugins: { boundaries },
  settings: {
    "boundaries/elements": ELEMENTS,
    "boundaries/files": [
      { pattern: "**/*.test.{ts,tsx}", category: "test" },
      // src/proxy.ts is a single file, not a folder, so it's classified as a
      // file category rather than an element.
      { pattern: "src/proxy.ts", category: "proxy" },
    ],
    "import/resolver": { typescript: { alwaysTryTypes: true } },
  },
  rules: {
    // @sanity/icons v5 exports icons only from subpaths. The root entry still
    // *declares* each icon, typed `never`, so TypeScript accepts the import
    // and the Studio crashes at runtime. Only lint can catch it.
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "@sanity/icons",
            message:
              'Import each icon from its subpath: import { CogIcon } from "@sanity/icons/Cog".',
          },
        ],
      },
    ],
    // Every file in src/ must belong to a known layer, so no stray folders.
    "boundaries/no-unknown-files": "error",
    "boundaries/dependencies": [
      "error",
      {
        default: "disallow",
        policies: [
          {
            from: { element: { type: "app" } },
            allow: to(
              "app",
              "feature",
              "components",
              "hooks",
              "lib",
              "constants",
              "types",
              "styles",
              "sanity",
            ),
          },
          {
            from: { element: { type: "feature" } },
            allow: to("components", "hooks", "lib", "constants", "types"),
          },
          {
            from: { element: { type: "feature" } },
            allow: {
              to: {
                element: {
                  type: "feature",
                  captured: { name: "{{ from.element.captured.name }}" },
                },
              },
            },
          },
          {
            from: { element: { type: "components" } },
            allow: to("components", "hooks", "lib", "constants", "types"),
          },
          { from: { element: { type: "hooks" } }, allow: to("hooks", "lib", "constants", "types") },
          { from: { element: { type: "lib" } }, allow: to("lib", "constants", "types") },
          // The proxy stays small: no components, features or Studio code.
          { from: { file: { categories: "proxy" } }, allow: to("lib", "constants", "types") },
          { from: { element: { type: "constants" } }, allow: to("constants", "types") },
          { from: { element: { type: "styles" } }, allow: to("styles", "constants") },
          {
            from: { element: { type: "sanity" } },
            allow: to("sanity", "lib", "constants", "types"),
          },
          // types: type-only imports from any layer, never runtime code.
          {
            from: { element: { type: "types" } },
            allow: {
              to: { element: { types: ["types", "lib", "constants"] } },
              dependency: { kind: "type" },
            },
          },
          { from: { element: { type: "types" } }, allow: to("types") },
        ],
      },
    ],
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  boundariesConfig,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    // Written by `pnpm typegen`; CI checks it's up to date instead of linting it.
    "src/types/sanity.generated.ts",
  ]),
]);

export default eslintConfig;
