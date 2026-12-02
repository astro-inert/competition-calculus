// Completion progress, saved in this browser. The key and the id formats
// (`lesson:<module>:<lesson>`, `practice:<id>`, `official:<id>`) must stay stable:
// visitors' saved progress depends on them.
export const PROGRESS_KEY = "competition-calculus-complete-v1";

export type ProgressState = { ids: readonly string[]; saveFailed: boolean };
type ProgressStorage = Pick<Storage, "getItem" | "setItem">;

const SERVER_STATE: ProgressState = { ids: [], saveFailed: false };

/** Reads a stored value, keeping only unique text ids; anything unreadable counts as no progress. */
export function parseProgress(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((x): x is string => typeof x === "string"))];
  } catch {
    return [];
  }
}

export function toggleId(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

/** Combines the account's saved items with the ones marked on this device, without repeats. */
export function mergeProgress(account: readonly string[], device: readonly string[]): string[] {
  return [...new Set([...account, ...device])];
}

export function createProgressStore(getStorage: () => ProgressStorage) {
  let state: ProgressState | undefined;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());

  function load(): ProgressState {
    try {
      return { ids: parseProgress(getStorage().getItem(PROGRESS_KEY)), saveFailed: false };
    } catch {
      return { ids: [], saveFailed: true };
    }
  }

  // Another tab changed the saved progress: follow it so both tabs agree.
  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== PROGRESS_KEY) return;
    state = { ids: parseProgress(event.newValue), saveFailed: false };
    emit();
  }

  function save(ids: string[]) {
    let saveFailed = false;
    try {
      getStorage().setItem(PROGRESS_KEY, JSON.stringify(ids));
    } catch {
      // Keep working for this visit, and say that it was not saved.
      saveFailed = true;
    }
    state = { ids, saveFailed };
    emit();
  }

  return {
    getSnapshot: (): ProgressState => (state ??= load()),
    getServerSnapshot: (): ProgressState => SERVER_STATE,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (listeners.size === 1) window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
    toggle(id: string) {
      save(toggleId((state ??= load()).ids, id));
    },
    /** Replaces everything, e.g. with the account's progress on sign-in or with nothing on sign-out. */
    replace(ids: readonly string[]) {
      save([...new Set(ids)]);
    },
    /** The account copy could not be updated: keep the item on screen and say so. */
    markSaveFailed() {
      state = { ids: (state ??= load()).ids, saveFailed: true };
      emit();
    },
  };
}

export const progressStore = createProgressStore(() => window.localStorage);
