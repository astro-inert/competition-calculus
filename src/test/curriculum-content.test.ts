import katex from "katex";
import { describe, expect, it } from "vitest";

import { modules } from "@/lib/curriculum";
import { studyGuides } from "@/lib/resource-study-materials";
import { practice } from "@/lib/questions";
import { extraTopics, officialProblems } from "@/lib/tournaments";

const moduleIds = modules.map((m) => m.id);
const texts = [
  ...modules.flatMap((m) => [m.goal, ...m.lessons.flatMap((l) => [l.overview, l.body])]),
  ...practice.flatMap((q) => [q.prompt, q.hint, q.solution]),
  ...officialProblems.flatMap((p) => [p.skills, p.hint ?? "", p.note ?? ""]),
  ...studyGuides.flatMap((g) => [g.intro, ...g.sections.map((s) => s.body)]),
];

describe("curriculum content", () => {
  it("has ten modules: 15 original problems each in Modules 1–6 and 20 each in Modules 7–10", () => {
    expect(modules.map((m) => m.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(practice).toHaveLength(170);
    for (const m of modules) expect(practice.filter((q) => q.moduleId === m.id)).toHaveLength(m.number <= 6 ? 15 : 20);
    expect(modules.slice(6).map((m) => m.lessons.filter((l) => l.kind === "topic").length)).toEqual([9, 11, 13, 11]);
  });

  it("places every tournament problem in a reviewed module with a lesson, none under review", () => {
    for (const p of officialProblems) {
      expect(p.proposed).toBeUndefined();
      expect(moduleIds).toContain(p.primary);
      expect(p.moduleIds[0]).toBe(p.primary);
      expect(p.lesson).toBeTruthy();
    }
    const primary = (id: string) => officialProblems.find((p) => p.id === id)?.primary;
    expect(primary("smt19-4")).toBe("series");
    expect(primary("smt19-9")).toBe("m8-geometric");
    expect(primary("smt19-tb1")).toBe("series");
    expect(primary("smt13-8")).toBe("m10-optimization");
  });

  it("flags the two BMT 2018 tiebreaker answers that conflict with the printed integrals", () => {
    expect(officialProblems.filter((p) => p.note !== undefined).map((p) => p.id)).toEqual(["bmt18-tb1", "bmt18-tb2"]);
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
    expect(moduleIds.map(count)).toEqual([31, 28, 67, 30, 6, 8, 1, 33, 8, 14]);
    expect(["optimization", "geometry", "multivariable", "probability", "analysis", "trigonometry", "algebra", "numerical"].map(count)).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("links every tournament problem to its own official paper", () => {
    const of = (id: string) => officialProblems.find((p) => p.id === id);
    expect(of("smt23-10")?.problemUrl).toBe("https://www.stanfordmathtournament.org/pdfs/smt2023/calculus-problems.pdf");
    expect(of("smt12-tb2")?.problemUrl).toBe("https://www.stanfordmathtournament.org/pdfs/smt2012/calculus-tiebreaker-problems.pdf");
    expect(of("bmt18-4")?.problemUrl).toBe("https://berkeley.mt/archives/bmt-2018/CASP18.pdf");
    expect(of("bmt25-tb1")?.solutionUrl).toBe("https://berkeley.mt/archives/bmt-2025/calculus-tiebreaker-solutions.pdf");
  });

  it("shows the revised reference tools once each on the Resources sheets", () => {
    const titles = studyGuides.find((g) => g.id === "sheets")?.sections.map((s) => s.title) ?? [];
    expect(new Set(titles).size).toBe(titles.length);
    expect(titles.slice(-5)).toEqual(["Master rigor and error-prevention checklist", "One-page technique selector", "Memorize", "Mistake-prevention audit", "Recommended study sequence"]);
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
