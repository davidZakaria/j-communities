import { describe, expect, it } from "vitest";
import { getProjectContent } from "./index";

describe("project content", () => {
  it("loads jura and jamila without 360 tour sections", () => {
    const jura = getProjectContent("jura");
    const jamila = getProjectContent("jamila");

    expect(jura.sections.some((s) => s.type === "tour3d")).toBe(false);
    expect(jamila.sections.some((s) => s.type === "tour3d")).toBe(false);

    const juraGallery = jura.sections.find((s) => s.type === "gallery");
    expect(juraGallery && "layout" in juraGallery && juraGallery.layout).toBe("carousel");

    const jamilaHero = jamila.sections.find((s) => s.type === "hero");
    expect(jamilaHero && "title" in jamilaHero && jamilaHero.title).toBe("Where Beauty Finds Its Destination");

    const jamilaMaster = jamila.sections.find((s) => s.type === "masterplan");
    expect(jamilaMaster && "title" in jamilaMaster && jamilaMaster.title).not.toContain("phase one");
    if (jamilaMaster && "buildings" in jamilaMaster && jamilaMaster.buildings) {
      expect(jamilaMaster.buildings.some((b) => b.id === "M")).toBe(false);
    }
  });
});