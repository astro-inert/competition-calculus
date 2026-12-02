import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

/** The signed-in person's display name; null when signed out or not chosen yet. */
export function useProfile() {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();
  const key = ["profile", userId ?? null];

  const query = useQuery({
    queryKey: key,
    enabled: userId !== undefined,
    queryFn: async () => {
      if (userId === undefined) return null;
      const { data, error } = await supabase.from("profiles").select("display_name").eq("id", userId).maybeSingle();
      if (error) throw new Error(error.message);
      return data?.display_name ?? null;
    },
  });

  const save = useMutation({
    mutationFn: async (displayName: string) => {
      if (userId === undefined) throw new Error("Not signed in");
      const { error } = await supabase
        .from("profiles")
        .upsert({ id: userId, display_name: displayName, updated_at: new Date().toISOString() }, { onConflict: "id" });
      if (error) throw new Error(error.message);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });

  return { displayName: userId === undefined ? null : (query.data ?? null), loading: query.isPending && userId !== undefined, save };
}
