import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { pageHead } from "@/components/learning-page";
import { useAuth } from "@/hooks/use-auth";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => pageHead("Sign in"),
  component: AuthPage,
});

function AuthPage() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function continueWithGoogle() {
    setBusy(true);
    setError("");
    try {
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
      if (result.redirected) return;
      if (result.error) {
        setError("Google sign-in didn’t finish. Please try again.");
        setBusy(false);
        return;
      }
      await navigate({ to: "/", replace: true });
    } catch {
      setError("Google sign-in didn’t finish. Please try again.");
      setBusy(false);
    }
  }

  return (
    <main className="page-content account-page">
      <p className="eyebrow">Your account</p>
      <h1 className="page-heading">Sign in</h1>
      <section className="account-card">
        {ready && user ? (
          <>
            <h2>You’re signed in</h2>
            <p>
              Signed in as <strong>{user.email}</strong>.
            </p>
            <Link className="account-link" to="/account">
              Go to your account
            </Link>
          </>
        ) : (
          <>
            <h2>Keep your progress everywhere</h2>
            <p>
              Sign in or create an account with Google. Lessons and problems you mark complete are saved to your account
              and follow you to any device. Anything you’ve already completed in this browser is added to it.
            </p>
            <button type="button" className="google-button" onClick={continueWithGoogle} disabled={busy}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
              </svg>
              Continue with Google
            </button>
            {error && (
              <p className="account-error" role="alert">
                {error}
              </p>
            )}
            <p className="account-note">You can use the whole site without an account; progress then stays in this browser only.</p>
          </>
        )}
      </section>
    </main>
  );
}
