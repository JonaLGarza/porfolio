import { defineConfig } from "vitest/config";

// Root Vitest config: coverage applies across workspace projects (see vitest.workspace.ts).
export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/lib/**", "src/hooks/**"],
      exclude: ["**/__tests__/**", "src/lib/chains/types.ts", "src/hooks/useMobileDrawer.tsx", "src/lib/solana.ts"],
      thresholds: { lines: 95, statements: 95, functions: 85, branches: 85 },
    },
  },
});
