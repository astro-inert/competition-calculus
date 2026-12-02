import katex from "katex";
import { describe, expect, it } from "vitest";

import { modules, studyGuides } from "@/lib/curriculum";
import { practice } from "@/lib/questions";
import { extraTopics, officialProblems } from "@/lib/tournaments";

const moduleIds = modules.map((m) => m.id);
const texts = [
  ...modules.flatMap((m) => [m.goal, ...m.lessons.flatMap((l) => [l.overview, l.body])]),
  ...practice.flatMap((q) => [q.prompt, q.hint, q.solution]),
  ...officialProblems.flatMap((p) => [p.skills, p.hint ?? ""]),
  ...studyGuides.flatMap((g) => [g.intro, ...g.sections.map((s) => s.body)]),
];

describe("curriculum content", () => {
  it("has ten modules: 15 original problems each in Modules 1–6 and 20 each in Modules 7–10", () => {
    expect(modules.map((m) => m.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(practice).toHaveLength(170);
    for (const m of modules) expect(practice.filter((q) => q.moduleId === m.id)).toHaveLength(m.number <= 6 ? 15 : 20);
    expect(modules.slice(6).map((m) => m.lessons.filter((l) => l.kind === "topic").length)).toEqual([9, 11, 13, 11]);
  });

  it("keeps Modules 7–10 tournament placements as suggestions beside the reviewed topic", () => {
    const suggested = officialProblems.filter((p) => p.proposed !== undefined);
    expect(modules.slice(6).map((m) => suggested.filter((p) => p.proposed === m.id).length)).toEqual([3, 29, 7, 15]);
    for (const p of suggested) expect(moduleIds.slice(0, 6)).not.toContain(p.primary);
  });

  it("gives every lesson and problem a unique id and a known module", () => {
    for (const m of modules) expect(new Set(m.lessons.map((l) => l.id)).size).toBe(m.lessons.length);
    expect(new Set(practice.map((q) => q.id)).size).toBe(practice.length);
    expect(new Set(officialProblems.map((p) => p.id)).size).toBe(officialProblems.length);
    const topicIds = extraTopics.map((x) => x.id);
    for (const p of officialProblems) {
      expect([...moduleIds, ...topicIds]).toContain(p.primary);
      expect([...p.moduleIds, ...p.topics]).toContain(p.primary);
      for (const id of p.moduleIds) expect(moduleIds).toContain(id);
      for (const id of p.topics) expect(topicIds).toContain(id);
    }
  });

  it("indexes all 226 tournament problems with the stated primary topic counts", () => {
    expect(officialProblems).toHaveLength(226);
    const count = (id: string) => officialProblems.filter((p) => p.primary === id).length;
    expect(moduleIds.map(count)).toEqual([30, 28, 64, 28, 10, 8, 0, 0, 0, 0]);
    expect(["optimization", "geometry", "multivariable", "probability", "analysis", "trigonometry", "algebra", "numerical"].map(count)).toEqual([18, 21, 3, 6, 6, 3, 0, 1]);
  });

  it("links every tournament problem to its own official paper", () => {
    const of = (id: string) => officialProblems.find((p) => p.id === id);
    expect(of("smt23-10")?.problemUrl).toBe("https://www.stanfordmathtournament.org/pdfs/smt2023/calculus-problems.pdf");
    expect(of("smt12-tb2")?.problemUrl).toBe("https://www.stanfordmathtournament.org/pdfs/smt2012/calculus-tiebreaker-problems.pdf");
    expect(of("bmt18-4")?.problemUrl).toBe("https://berkeley.mt/archives/bmt-2018/CASP18.pdf");
    expect(of("bmt25-tb1")?.solutionUrl).toBe("https://berkeley.mt/archives/bmt-2025/calculus-tiebreaker-solutions.pdf");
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
