import katex from "katex";
import { describe, expect, it } from "vitest";

import { modules, studyGuides } from "@/lib/curriculum";
import { practice } from "@/lib/questions";
import { officialProblems } from "@/lib/tournaments";

const moduleIds = modules.map((m) => m.id);
const texts = [
  ...modules.flatMap((m) => [m.goal, ...m.lessons.flatMap((l) => [l.overview, l.body])]),
  ...practice.flatMap((q) => [q.prompt, q.hint, q.solution]),
  ...officialProblems.flatMap((p) => [p.skills, p.hint]),
  ...studyGuides.flatMap((g) => [g.intro, ...g.sections.map((s) => s.body)]),
];

describe("curriculum content", () => {
  it("has six modules with 15 original problems each", () => {
    expect(modules).toHaveLength(6);
    expect(practice).toHaveLength(90);
    for (const id of moduleIds) expect(practice.filter((q) => q.moduleId === id)).toHaveLength(15);
  });

  it("gives every lesson and problem a unique id and a known module", () => {
    for (const m of modules) expect(new Set(m.lessons.map((l) => l.id)).size).toBe(m.lessons.length);
    expect(new Set(practice.map((q) => q.id)).size).toBe(practice.length);
    expect(new Set(officialProblems.map((p) => p.id)).size).toBe(officialProblems.length);
    for (const p of officialProblems) {
      expect(p.moduleIds.length).toBeGreaterThan(0);
      for (const id of p.moduleIds) expect(moduleIds).toContain(id);
    }
  });

  it("contains only formulas KaTeX can render", () => {
    const bad: string[] = [];
    for (const text of texts) {
      for (const m of text.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)) {
        const tex = m[1] ?? m[2] ?? "";
        try {
          katex.renderToString(tex, { throwOnError: true, strict: "ignore", displayMode: m[1] !== undefined });
        } catch (e) {
          bad.push(tex + " :: " + String(e));
        }
      }
      expect((text.replace(/\$\$[\s\S]+?\$\$/g, "").match(/\$/g) ?? []).length % 2).toBe(0);
    }
    expect(bad).toEqual([]);
  });
});
