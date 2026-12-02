import { useSyncExternalStore } from "react";

import { progressStore } from "@/lib/progress";
import { toggleProgress } from "@/lib/progress-sync";

/** Completed lesson and problem ids, shared by every page and kept in sync across tabs. */
export function useProgress() {
  const state = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    progressStore.getServerSnapshot,
  );
  return { ids: state.ids, saveFailed: state.saveFailed, toggle: toggleProgress };
}
