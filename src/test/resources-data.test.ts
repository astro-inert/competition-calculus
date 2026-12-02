import { describe, expect, it } from "vitest";
import { modules } from "@/lib/curriculum";
import { resourceModules, studyResources } from "@/lib/resources-data";

describe("study resources library", () => {
  it("covers the curriculum modules in order", () => {
    expect(resourceModules.map((m) => m.id)).toEqual(modules.map((m) => m.id));
    expect(resourceModules.map((m) => m.title)).toEqual(modules.map((m) => m.title));
  });

  it("maps every technique group to known references with secure links", () => {
    const ids = studyResources.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of studyResources) expect(r.url).toMatch(/^https:\/\//);
    for (const m of resourceModules) {
      expect(new Set(m.topics.map((t) => t.title)).size).toBe(m.topics.length);
      for (const t of m.topics) {
        expect(t.refs.length).toBeGreaterThan(0);
        for (const ref of t.refs) expect(ids).toContain(ref);
      }
    }
  });
});
