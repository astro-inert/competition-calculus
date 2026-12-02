import { supabase } from "@/integrations/supabase/client";

import { mergeProgress, progressStore } from "./progress";

// While someone is signed in, their account holds the progress and this browser keeps a copy.
let accountId: string | null = null;

/** On sign-in: bring the account's progress here and add anything marked on this device before signing in. */
export async function connectProgressAccount(userId: string) {
  accountId = userId;
  const { data, error } = await supabase.from("user_progress").select("item_id").eq("user_id", userId);
  if (accountId !== userId) return;
  if (error) {
    progressStore.markSaveFailed();
    return;
  }
  const saved = data.map((row) => row.item_id);
  const merged = mergeProgress(saved, progressStore.getSnapshot().ids);
  const missing = merged.filter((id) => !saved.includes(id));
  progressStore.replace(merged);
  if (missing.length === 0) return;
  const { error: uploadError } = await supabase
    .from("user_progress")
    .upsert(missing.map((item_id) => ({ user_id: userId, item_id })), { onConflict: "user_id,item_id", ignoreDuplicates: true });
  if (uploadError) progressStore.markSaveFailed();
}

/** On sign-out or account deletion: this device forgets the account's progress. */
export function disconnectProgressAccount() {
  if (accountId === null) return;
  accountId = null;
  progressStore.replace([]);
}

export function toggleProgress(id: string) {
  progressStore.toggle(id);
  const userId = accountId;
  if (userId === null) return;
  const done = progressStore.getSnapshot().ids.includes(id);
  const request = done
    ? supabase.from("user_progress").upsert({ user_id: userId, item_id: id }, { onConflict: "user_id,item_id", ignoreDuplicates: true })
    : supabase.from("user_progress").delete().eq("user_id", userId).eq("item_id", id);
  void request.then(({ error }) => {
    if (error) progressStore.markSaveFailed();
  });
}
