import { BrandLogo } from "@/components/brand-logo";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Disclaimer } from "@/components/primitives";
import { trackLogin, trackSignUp } from "@/lib/analytics";
import { clearOAuthIntent, markOAuthIntent } from "@/lib/consent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "@/hooks/use-session";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { safeNext } from "@/lib/auth-next";

type AuthMode = "signin" | "signup" | "forgot" | "reset";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): { next?: string; mode?: AuthMode } => {
    const next = safeNext(s["next"]);
    const mode =
      s["mode"] === "signup" ||
      s["mode"] === "signin" ||
      s["mode"] === "forgot" ||
      s["mode"] === "reset"
        ? s["mode"]
        : undefined;
    return { ...(next ? { next } : {}), ...(mode ? { mode } : {}) };
  },
  head: () => ({
    meta: [
      { title: "Sign in — MarginMap" },
      { name: "description", content: "Sign in to your MarginMap product intelligence workspace." },
      { property: "og:title", content: "Sign in — MarginMap" },
      { property: "og:description", content: "Access buyer and reseller product intelligence." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { next, mode: initialMode } = Route.useSearch();
  const { session, loading } = useSession();
  // A pending OAuth consent (or any other same-origin destination) wins over
  // the default workspace landing, so an agent connection completes in one go.
  const afterSignIn = () => {
    if (next) window.location.href = next;
    else navigate({ to: "/app" });
  };
  const [mode, setMode] = useState<AuthMode>(initialMode ?? "signin");
  const [pendingVerification, setPendingVerification] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState<"google" | "apple" | null>(null);

  useEffect(() => {
    document.title =
      mode === "signup"
        ? "Create account — MarginMap"
        : mode === "forgot" || mode === "reset"
          ? "Reset password — MarginMap"
          : "Sign in — MarginMap";
  }, [mode]);

  const signInWith = async (provider: "google" | "apple") => {
    setOauthBusy(provider);
    markOAuthIntent(provider);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: next ? `${window.location.origin}${next}` : window.location.origin,
      });
      if ("redirected" in result && result.redirected) return;
      if (result.error) {
        clearOAuthIntent();
        toast.error(result.error.message ?? "Sign-in failed.");
        return;
      }
      // Popup flow finished in-page: the root listener settles the intent.
      afterSignIn();
    } catch (e) {
      clearOAuthIntent();
      toast.error(e instanceof Error ? e.message : "Sign-in failed.");
    } finally {
      setOauthBusy(null);
    }
  };

  useEffect(() => {
    // A password-recovery link creates a session; never bounce it to /app
    // before the new password is set.
    if (mode === "reset" || mode === "forgot") return;
    if (!loading && session) {
      if (next) window.location.href = next;
      else navigate({ to: "/app" });
    }
  }, [loading, session, navigate, next, mode]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // An email flow must never be attributed to a stale OAuth attempt.
    clearOAuthIntent();
    setBusy(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth?mode=reset`,
        });
        if (error) {
          toast.error(error.message);
          return;
        }
        // Same message whether or not the account exists.
        setResetNotice(
          "If an account exists for that email, a password-reset link is on its way. Open it promptly — a newer link replaces an older one.",
        );
        return;
      }
      if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) {
          toast.error(error.message);
          return;
        }
        setPassword("");
        toast.success("Password updated. You're signed in.");
        afterSignIn();
        return;
      }
      const fn =
        mode === "signin"
          ? supabase.auth.signInWithPassword({ email, password })
          : supabase.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: next
                  ? `${window.location.origin}${next}`
                  : `${window.location.origin}/app`,
              },
            });
      const { data, error } = await fn;
      if (error) {
        toast.error(error.message);
        return;
      }
      if (mode === "signup") {
        trackSignUp("email");
        if (!data.session) {
          // Email confirmation is on: there is no session yet, so /app would
          // bounce straight back here. Tell the visitor what to do instead.
          setPendingVerification(email);
          toast.success("Check your inbox to confirm your email.");
          return;
        }
        toast.success("Account created. You're signed in.");
      } else {
        trackLogin("email");
      }
      afterSignIn();
    } finally {
      setBusy(false);
    }
  };

  if (pendingVerification) {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-4">
        <div className="w-full max-w-sm">
          <BrandLogo size={36} priority />
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">Confirm your email</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We sent a confirmation link to{" "}
            <span className="text-foreground">{pendingVerification}</span>. Open it and you&apos;ll
            land straight in your workspace. No email after a minute? Check spam, or try again.
          </p>
          <Button
            variant="outline"
            className="mt-6 w-full"
            onClick={() => setPendingVerification(null)}
          >
            Back to sign in
          </Button>
          <Disclaimer className="mt-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <div className="w-full max-w-sm">
        <BrandLogo size={36} priority />

        <h1 className="mt-5 text-2xl font-semibold tracking-tight">
          {mode === "signin"
            ? "Sign in to MarginMap"
            : mode === "signup"
              ? "Create your workspace"
              : mode === "forgot"
                ? "Reset your password"
                : "Set a new password"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "forgot"
            ? "Enter your account email and we will send a password-reset link."
            : mode === "reset"
              ? "Choose a new password for your account."
              : mode === "signup"
                ? "Free early access. No card, no charge today."
                : "Watchlists, deal evaluations and research reports are private to your account."}
        </p>

        {resetNotice ? (
          <p className="mt-4 rounded-md border border-border bg-surface p-3 text-sm text-muted-foreground">
            {resetNotice}
          </p>
        ) : null}

        {mode === "reset" && !loading && !session ? (
          <p className="mt-4 rounded-md border border-border bg-surface p-3 text-sm text-muted-foreground">
            This reset link is missing or expired. Request a new one below.
          </p>
        ) : null}

        {mode === "signin" || mode === "signup" ? (
          <>
            <div className="mt-6 space-y-2">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={oauthBusy !== null}
                onClick={() => signInWith("google")}
              >
                {oauthBusy === "google" ? "Opening Google…" : "Continue with Google"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={oauthBusy !== null}
                onClick={() => signInWith("apple")}
              >
                {oauthBusy === "apple" ? "Opening Apple…" : "Continue with Apple"}
              </Button>
            </div>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="label-meta">or continue with email</span>
              <span className="h-px flex-1 bg-border" />
            </div>
          </>
        ) : null}

        <form onSubmit={submit} className="mt-6 space-y-3">
          {mode !== "reset" ? (
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          ) : null}
          {mode !== "forgot" ? (
            <div>
              <Label htmlFor="password">{mode === "reset" ? "New password" : "Password"}</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
              {mode !== "signin" ? (
                <p className="mt-1 text-xs text-muted-foreground">Use at least 8 characters.</p>
              ) : null}
            </div>
          ) : null}
          <Button
            type="submit"
            className="w-full"
            disabled={busy || (mode === "reset" && !loading && !session)}
          >
            {busy
              ? "Working…"
              : mode === "signin"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : mode === "forgot"
                    ? "Send reset link"
                    : "Set new password"}
          </Button>
        </form>

        <div className="mt-4 flex flex-col items-start gap-2">
          {mode === "signin" ? (
            <>
              <button
                type="button"
                className="text-sm text-primary underline"
                onClick={() => {
                  setResetNotice(null);
                  setMode("forgot");
                }}
              >
                Forgot password?
              </button>
              <button
                type="button"
                className="text-sm text-primary underline"
                onClick={() => setMode("signup")}
              >
                Need an account? Sign up
              </button>
            </>
          ) : (
            <button
              type="button"
              className="text-sm text-primary underline"
              onClick={() => {
                setResetNotice(null);
                setMode("signin");
              }}
            >
              Back to sign in
            </button>
          )}
        </div>

        {mode === "signup" ? (
          <p className="mt-4 text-xs text-muted-foreground">
            By creating an account you agree to the{" "}
            <Link to="/terms" className="text-primary underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary underline">
              Privacy
            </Link>
            .
          </p>
        ) : null}
        <Disclaimer className="mt-8" />
      </div>
    </div>
  );
}
