import { defineConfig, devices } from "@playwright/test";

/** End-to-end tests against the production build, served like GitHub Pages. Run `yarn build` first. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: "http://localhost:4174/porfolio/", trace: "retain-on-failure" },
  webServer: { command: "node scripts/serve-dist.mjs dist 4174", url: "http://localhost:4174/porfolio/", reuseExistingServer: !process.env.CI },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
