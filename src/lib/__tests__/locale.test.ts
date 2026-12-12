// @vitest-environment node
import { describe, expect, it } from "vitest";
import { langFromPath, localizePath } from "../locale";

describe("language from URL", () => {
  it.each([
    ["/porfolio", "en"],
    ["/porfolio/", "en"],
    ["/porfolio/lab", "en"],
    ["/porfolio/es", "es"],
    ["/porfolio/es/", "es"],
    ["/porfolio/es/contact/", "es"],
    ["/porfolio/espresso", "en"],
  ])("%s → %s", (path, lang) => {
    expect(langFromPath(path)).toBe(lang);
  });
});

describe("localizePath", () => {
  it("adds and removes the /es prefix", () => {
    expect(localizePath("/porfolio/lab", "es")).toBe("/porfolio/es/lab");
    expect(localizePath("/porfolio", "es")).toBe("/porfolio/es");
    expect(localizePath("/porfolio/es/lab", "en")).toBe("/porfolio/lab");
    expect(localizePath("/porfolio/es", "en")).toBe("/porfolio");
  });

  it("is idempotent", () => {
    expect(localizePath("/porfolio/es/lab", "es")).toBe("/porfolio/es/lab");
    expect(localizePath("/porfolio/lab", "en")).toBe("/porfolio/lab");
  });
});
