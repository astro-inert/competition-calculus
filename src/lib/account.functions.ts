import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import { deleteAccountAndData } from "./account.server";

// Deletes only the caller's own account: the id comes from their verified sign-in, never from input.
export const deleteMyAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await deleteAccountAndData(context.userId);
    return { deleted: true };
  });
