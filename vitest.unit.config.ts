import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Unit/component tests (jsdom). Storybook browser tests are a project in vitest.config.ts.
export default defineConfig({
  plugins: [react()],
  test: {
    name: "unit",
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
  },
});
