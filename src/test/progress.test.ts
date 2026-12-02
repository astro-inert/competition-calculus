import { describe, expect, it } from "vitest";

import { modules } from "@/lib/curriculum";
import { defaultModuleId, resolveModuleId, validateModuleSearch } from "@/lib/module-selection";
import { PROGRESS_KEY, createProgressStore, parseProgress } from "@/lib/progress";

function memoryStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(PROGRESS_KEY, initial);
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("module selection in the URL", () => {
  it("opens the module the link names, for every module", () => {
    for (const m of modules) expect(resolveModuleId(validateModuleSearch({ module: m.id }).module)).toBe(m.id);
  });

  it("falls back to the first module when the link names none or an unknown one", () => {
    expect(defaultModuleId).toBe(modules[0]?.id);
    expect(resolveModuleId(validateModuleSearch({}).module)).toBe(defaultModuleId);
    expect(resolveModuleId(validateModuleSearch({ module: "no-such-module" }).module)).toBe(defaultModuleId);
    expect(resolveModuleId(validateModuleSearch({ module: 7 }).module)).toBe(defaultModuleId);
  });
});

describe("saved progress", () => {
  it("keeps progress saved under the existing key and id format", () => {
    expect(PROGRESS_KEY).toBe("competition-calculus-complete-v1");
    const saved = JSON.stringify(["lesson:limits:s01", "practice:M1.01", "official:smt25-1"]);
    const store = createProgressStore(() => memoryStorage(saved));
    expect(store.getSnapshot()).toEqual({ ids: ["lesson:limits:s01", "practice:M1.01", "official:smt25-1"], saveFailed: false });
  });

  it("ignores damaged, duplicate and non-text entries", () => {
    expect(parseProgress('["a","a",3,null,"b"]')).toEqual(["a", "b"]);
    expect(parseProgress("not json")).toEqual([]);
    expect(parseProgress('{"a":1}')).toEqual([]);
    expect(parseProgress(null)).toEqual([]);
  });

  it("marks an item complete, saves it, and unmarks it again", () => {
    const storage = memoryStorage('["practice:M1.01"]');
    const store = createProgressStore(() => storage);
    store.toggle("lesson:limits:s01");
    expect(store.getSnapshot().ids).toEqual(["practice:M1.01", "lesson:limits:s01"]);
    expect(storage.data.get(PROGRESS_KEY)).toBe('["practice:M1.01","lesson:limits:s01"]');
    store.toggle("practice:M1.01");
    expect(store.getSnapshot().ids).toEqual(["lesson:limits:s01"]);
    expect(storage.data.get(PROGRESS_KEY)).toBe('["lesson:limits:s01"]');
  });

  it("follows a change made in another tab", () => {
    const store = createProgressStore(() => memoryStorage());
    let notified = 0;
    const unsubscribe = store.subscribe(() => notified++);
    window.dispatchEvent(new StorageEvent("storage", { key: PROGRESS_KEY, newValue: '["official:smt25-1"]' }));
    expect(store.getSnapshot().ids).toEqual(["official:smt25-1"]);
    window.dispatchEvent(new StorageEvent("storage", { key: "something-else", newValue: "[]" }));
    expect(store.getSnapshot().ids).toEqual(["official:smt25-1"]);
    expect(notified).toBe(1);
    unsubscribe();
  });

  it("stays usable and reports the problem when the browser refuses to save", () => {
    const blocked = createProgressStore(() => {
      throw new Error("storage blocked");
    });
    expect(blocked.getSnapshot()).toEqual({ ids: [], saveFailed: true });
    blocked.toggle("practice:M1.01");
    expect(blocked.getSnapshot()).toEqual({ ids: ["practice:M1.01"], saveFailed: true });

    const full = createProgressStore(() => ({
      getItem: () => '["practice:M1.01"]',
      setItem: () => {
        throw new Error("quota exceeded");
      },
    }));
    expect(full.getSnapshot().saveFailed).toBe(false);
    full.toggle("practice:M1.02");
    expect(full.getSnapshot()).toEqual({ ids: ["practice:M1.01", "practice:M1.02"], saveFailed: true });
  });
});
