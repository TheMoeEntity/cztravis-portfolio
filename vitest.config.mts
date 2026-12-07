import { defineConfig } from "vitest/config";

/*
 * Unit tests for plain TypeScript (helpers, validation). Component tests need
 * a jsdom environment and React plugin, which arrive in Phase 2 with the first
 * components. jsdom 31 needs Node 24, so CI moves to Node 24 then.
 */
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
