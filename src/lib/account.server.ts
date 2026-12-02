import { supabaseAdmin } from "@/integrations/supabase/client.server";

/** Permanently removes a person's saved progress and then their account. */
export async function deleteAccountAndData(userId: string) {
  const { error: progressError } = await supabaseAdmin.from("user_progress").delete().eq("user_id", userId);
  if (progressError) {
    console.error("delete account: progress removal failed", progressError.message);
    throw new Error("Could not delete the account");
  }
  const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
  if (error) {
    console.error("delete account: user removal failed", error.message);
    throw new Error("Could not delete the account");
  }
}
