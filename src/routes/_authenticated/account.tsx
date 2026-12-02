import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState, type FormEvent } from "react";

import { pageHead } from "@/components/learning-page";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import { deleteMyAccount } from "@/lib/account.functions";
import { DISPLAY_NAME_MAX, cleanDisplayName } from "@/lib/display-name";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => {
    const head = pageHead("Account");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: AccountPage,
});

function AccountPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const removeAccount = useServerFn(deleteMyAccount);
  const [busy, setBusy] = useState<"signout" | "delete" | null>(null);
  const [error, setError] = useState("");
  const { displayName, save } = useProfile();
  const [name, setName] = useState("");
  const [nameNote, setNameNote] = useState<{ ok: boolean; text: string } | null>(null);
  useEffect(() => setName(displayName ?? ""), [displayName]);

  function saveName(event: FormEvent) {
    event.preventDefault();
    const cleaned = cleanDisplayName(name);
    if (cleaned === null) {
      setNameNote({ ok: false, text: `Enter a name of 1 to ${DISPLAY_NAME_MAX} characters.` });
      return;
    }
    setNameNote(null);
    save.mutate(cleaned, {
      onSuccess: () => setNameNote({ ok: true, text: "Saved." }),
      onError: () => setNameNote({ ok: false, text: "Your name could not be saved. Please try again." }),
    });
  }

  async function leave(scope: "global" | "local") {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut({ scope });
    await navigate({ to: "/", replace: true });
  }

  async function signOut() {
    setBusy("signout");
    setError("");
    try {
      await leave("global");
    } catch {
      setError("Signing out didn’t work. Please try again.");
      setBusy(null);
    }
  }

  async function deleteAccount() {
    setBusy("delete");
    setError("");
    try {
      await removeAccount();
    } catch {
      setError("Your account could not be deleted. Nothing was removed — please try again.");
      setBusy(null);
      return;
    }
    // The account no longer exists, so only this browser's sign-in is left to clear.
    await leave("local").catch(() => navigate({ to: "/", replace: true }));
  }

  return (
    <main className="page-content account-page">
      <p className="eyebrow">Your account</p>
      <h1 className="page-heading">Account</h1>
      <section className="account-card">
        <h2>Display name</h2>
        <p>This name is shown at the top of the site while you’re signed in.</p>
        <form className="account-name" onSubmit={saveName}>
          <label htmlFor="display-name">Display name</label>
          <input id="display-name" value={name} maxLength={DISPLAY_NAME_MAX} autoComplete="nickname" onChange={(event) => setName(event.target.value)} />
          <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save name"}</Button>
        </form>
        {nameNote && <p className={nameNote.ok ? "account-saved" : "account-error"} role={nameNote.ok ? "status" : "alert"}>{nameNote.text}</p>}
      </section>
      <section className="account-card">
        <h2>Signed in</h2>
        <p>
          You’re signed in with Google as <strong>{user?.email ?? "your Google account"}</strong>. Lessons and problems you
          mark complete are saved to this account.
        </p>
        <Button variant="outline" onClick={signOut} disabled={busy !== null}>
          {busy === "signout" ? "Signing out…" : "Sign out"}
        </Button>
      </section>
      <section className="account-card account-danger">
        <h2>Delete account</h2>
        <p>This permanently removes your account and all the progress saved to it. It can’t be undone.</p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" disabled={busy !== null}>
              {busy === "delete" ? "Deleting…" : "Delete my account"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete your account?</AlertDialogTitle>
              <AlertDialogDescription>
                Your account and every lesson and problem you marked complete will be removed for good. This can’t be
                undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep my account</AlertDialogCancel>
              <AlertDialogAction className="account-confirm-delete" onClick={deleteAccount}>
                Yes, delete it
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
      {error && (
        <p className="account-error" role="alert">
          {error}
        </p>
      )}
    </main>
  );
}
