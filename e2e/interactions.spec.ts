import { expect, test } from "./fixtures";

test("Meridian exposes the demo, source and ACF screenshot in both languages", async ({ page }) => {
  for (const [path, demo, source, editor] of [
    ["projects/", "Live demo", "Source code", "ACF editor screenshot"],
    ["es/projects/", "Ver demo", "Código fuente", "Captura del editor ACF"],
  ] as const) {
    await page.goto(path);
    const card = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: /Meridian University/ }) });
    await expect(card).toHaveCount(1);
    await expect(card.getByRole("link", { name: demo })).toHaveAttribute("href", "https://jonalgarza.github.io/meridian/");
    await expect(card.getByRole("link", { name: source })).toHaveAttribute("href", "https://github.com/JonaLGarza/meridian");
    await expect(card.getByRole("link", { name: editor })).toHaveAttribute("href", "https://github.com/JonaLGarza/meridian/blob/main/docs/editor.png");
  }
});

test("language switch keeps the page and updates the URL, content and lang", async ({ page, isMobile }) => {
  await page.goto("projects/");
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: /Español/ }).click();
  await expect(page).toHaveURL(/\/porfolio\/es\/projects\/?$/);
  await expect(page.locator("h1")).toHaveText("Proyectos");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page).toHaveTitle(/Proyectos/);
});

test("internal links stay in the current language", async ({ page, isMobile }) => {
  await page.goto("es/");
  if (isMobile) await page.getByRole("button", { name: "Menú" }).click();
  await page.getByRole("link", { name: "Contacto" }).first().click();
  await expect(page).toHaveURL(/\/porfolio\/es\/contact\/?$/);
  await expect(page.locator("h1")).toHaveText("Hablemos de tu equipo");
});

test("theme toggle switches between light and dark", async ({ page, isMobile }) => {
  test.skip(isMobile, "covered by the mobile menu test");
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Use light theme" }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("mobile menu traps focus, closes on Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("");
  const opener = page.getByRole("button", { name: "Menu" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
  // Tab through every control and wrap around without leaving the dialog.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu"))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test("skip link moves focus to the main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard flow");
  await page.goto("");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("contact: email link, copy button and resume download", async ({ page, context, browserName }) => {
  if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("contact/");
  await expect(page.getByRole("main").getByRole("link", { name: "jonathanlgarza@outlook.com" })).toHaveAttribute("href", /^mailto:jonathanlgarza@outlook\.com/);
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const resume = page.getByRole("link", { name: /Resume \(PDF\)/ }).first();
  const res = await page.request.get((await resume.getAttribute("href"))!);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("projects search filters and explains empty results", async ({ page }) => {
  await page.goto("projects/");
  const search = page.getByRole("searchbox", { name: "Search projects or technologies" });
  await search.fill("solidity");
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(1);
  await search.fill("cobol");
  await expect(page.getByText(/No projects match/)).toBeVisible();
});

test("home CTA leads to the lab and the lab renders its sections", async ({ page }) => {
  await page.goto("");
  await page.getByRole("link", { name: "Open the Web3 Lab" }).click();
  await expect(page).toHaveURL(/\/porfolio\/lab\/?$/);
  for (const name of ["Solana mainnet", "Perp markets", "Multi-chain", "Send SOL on devnet"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
});

test("price chart is keyboard operable", async ({ page }) => {
  // Serve deterministic market data instead of the live API.
  await page.route("https://api.hyperliquid.xyz/info", async (route) => {
    const body = JSON.parse(route.request().postData() ?? "{}");
    const universe = ["BTC", "ETH", "SOL", "HYPE", "BNB"].map((name) => ({ name, szDecimals: 0, maxLeverage: 10 }));
    const json =
      body.type === "candleSnapshot"
        ? Array.from({ length: 96 }, (_, i) => ({ t: 1_700_000_000_000 + i * 900_000, c: String(100 + i) }))
        : [{ universe }, universe.map(() => ({ markPx: "195", prevDayPx: "190", funding: "0.0000125", openInterest: "10", dayNtlVlm: "1000" }))];
    await route.fulfill({ json });
  });
  await page.goto("lab/");
  const chart = page.getByRole("group", { name: /SOL mark price/ });
  await chart.focus();
  await page.keyboard.press("Home");
  await expect(page.locator('[aria-live="polite"]', { hasText: "$100.00" })).toHaveCount(1);
  await page.keyboard.press("End");
  await expect(page.locator('[aria-live="polite"]', { hasText: "$195.00" })).toHaveCount(1);
});
