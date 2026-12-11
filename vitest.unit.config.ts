import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Unit/component tests (jsdom). Storybook browser tests live in vitest.workspace.ts.
export default defineConfig({
  plugins: [react()],
  test: {
    name: "unit",
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
    coverage: { provider: "v8", include: ["src/lib/**", "src/hooks/**", "src/components/organisms/Web3Lab/**"] },
  },
});
