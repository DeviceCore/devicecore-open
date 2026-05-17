import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    alias: {
      "@devicecore/core": new URL(
        "./packages/core/src/index.ts",
        import.meta.url,
      ).pathname,
      "@devicecore/frames-free": new URL(
        "./packages/frames-free/src/index.ts",
        import.meta.url,
      ).pathname,
      "@devicecore/react": new URL(
        "./packages/react/src/index.ts",
        import.meta.url,
      ).pathname,
    },
  },
});
