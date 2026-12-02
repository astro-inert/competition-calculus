import type { User } from "@supabase/supabase-js";
import { useRouter } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { supabase } from "@/integrations/supabase/client";
import { connectProgressAccount, disconnectProgressAccount } from "@/lib/progress-sync";

// `ready` is false until the browser has reported whether someone is signed in,
// so server-rendered pages never guess.
type AuthState = { user: User | null; ready: boolean };
const AuthContext = createContext<AuthState>({ user: null, ready: false });

/** The site's single sign-in listener. Mount once, in the root route. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({ user: null, ready: false });
  const userId = state.user?.id ?? null;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setState({ user: session?.user ?? null, ready: true });
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") void router.invalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!state.ready) return;
    if (userId) void connectProgressAccount(userId);
    else disconnectProgressAccount();
  }, [state.ready, userId]);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
