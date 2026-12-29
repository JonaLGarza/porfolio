import AxeBuilder from "@axe-core/playwright";
import { expect, PAGES, test } from "./fixtures";

for (const p of PAGES) {
  test.describe(`/${p.path || ""}`, () => {
    test("is prerendered, indexable and hydrates without errors", async ({ page, request, consoleErrors }) => {
      const res = await request.get(p.path);
      expect(res.status()).toBe(200);
      const html = await res.text();
      // Real content and metadata are in the HTML before any JavaScript runs.
      expect(html).toMatch(/<h1[^>]*>/);
      expect(html).toContain('rel="canonical"');
      expect(html).toContain('hreflang="es"');
      expect(html).toContain("application/ld+json");

      await page.goto(p.path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(p.h1);
      await expect(page.locator("html")).toHaveAttribute("lang", p.lang);
      await page.waitForLoadState("networkidle");
      expect(consoleErrors).toEqual([]);
    });

    test("has no axe violations (WCAG 2.2 AA)", async ({ page }) => {
      await page.goto(p.path);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });

    test("does not scroll horizontally", async ({ page }) => {
      await page.goto(p.path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("unknown URLs return 404, noindex and a way back", async ({ page }) => {
  const res = await page.goto("this-does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist");
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL(/\/porfolio\/?$/);
});

test("sitemap lists every page with language alternates", async ({ request }) => {
  const xml = await (await request.get("sitemap.xml")).text();
  for (const p of PAGES) expect(xml).toContain(`<loc>https://jonalgarza.github.io/porfolio/${p.path}</loc>`);
  expect(xml.match(/hreflang="x-default"/g)).toHaveLength(PAGES.length);
  expect(await (await request.get("robots.txt")).text()).toContain("Sitemap: https://jonalgarza.github.io/porfolio/sitemap.xml");
});

for (const path of ["", "es/"]) {
  test(`/${path} shows the Sanity certification with a link to verify it`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator('section[aria-labelledby="cert-title"]');
    await expect(section.getByRole("heading", { level: 3 })).toHaveText("Sanity certified content operator");
    await expect(section.getByRole("link")).toHaveAttribute("href", /sanity\.io\/learn\/certification\/.+\/share\/gJqFzSigB$/);
    await section.scrollIntoViewIfNeeded();
    await expect.poll(() => section.getByRole("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(960);
  });
}
