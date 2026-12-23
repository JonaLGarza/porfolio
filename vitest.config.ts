import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Root Vitest config. Coverage applies across the projects below.
export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/lib/**", "src/hooks/**"],
      exclude: ["**/__tests__/**", "src/lib/chains/types.ts", "src/hooks/useMobileDrawer.tsx", "src/lib/solana.ts"],
      thresholds: { lines: 95, statements: 95, functions: 85, branches: 85 },
    },
    projects: [
      // Unit/component tests (jsdom).
      "./vitest.unit.config.ts",
      // Storybook stories as browser tests. More info: https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
      {
        extends: "vite.config.ts",
        plugins: [storybookTest({ configDir: path.join(dirname, ".storybook") })],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
          setupFiles: [".storybook/vitest.setup.ts"],
        },
      },
    ],
  },
});
