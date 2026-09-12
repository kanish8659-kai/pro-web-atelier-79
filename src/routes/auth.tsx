import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — KAI" },
      {
        name: "description",
        content: "Sign in to KAI to save your study plans and pick up every conversation where you left off.",
      },
      { property: "og:title", content: "Sign in — KAI" },
      { property: "og:description", content: "Access your saved adaptive study plans." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate({ to: "/chat" });
  }, [loading, session, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/chat` },
        });
        if (error) throw error;

        // Supabase returns a user with no identities when the email already exists.
        if (data.user && (data.user.identities?.length ?? 0) === 0) {
          setMode("signin");
          toast.error("That email already has an account. Sign in instead, or use Continue with Google.");
          return;
        }

        if (!data.session) {
          const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
          if (signInError) {
            toast.success("Account created — check your inbox to confirm, then sign in.");
            setMode("signin");
            return;
          }
        }
        toast.success("Account created. Welcome aboard!");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (error.message.toLowerCase().includes("invalid login")) {
            toast.error(
              "Email or password doesn't match. If you joined with Google, use Continue with Google.",
            );
            return;
          }
          throw error;
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }


  async function withGoogle() {
    try {
      // Remember where to go once Google sends the browser back to the homepage.
      sessionStorage.setItem("kai_post_auth", "/chat");
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) {
        sessionStorage.removeItem("kai_post_auth");
        toast.error(result.error.message || "Google sign-in failed");
        return;
      }
      if (result.redirected) return; // full-page redirect; homepage handles the return
      sessionStorage.removeItem("kai_post_auth");
      navigate({ to: "/chat" });
    } catch (err) {
      sessionStorage.removeItem("kai_post_auth");
      toast.error(err instanceof Error ? err.message : "Google sign-in failed");
    }
  }

  return (
    <div className="min-h-screen bg-background grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-panel border-r border-line">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="size-7 rounded-lg bg-accent/15 grid place-items-center text-accent font-mono font-semibold text-sm ring-1 ring-accent/25">
            SP
          </div>
          <span className="font-sans font-semibold text-ink text-[15px] tracking-tight">KAI</span>
        </Link>
        <div>
          <h2 className="font-display text-3xl text-ink max-w-[18ch] leading-tight">
            Plans that re-route the moment life interferes.
          </h2>
          <p className="font-sans text-ink/55 mt-4 max-w-[42ch]">
            Save every conversation, revisit any plan, and let KAI rebuild the week around what actually
            happened.
          </p>
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/35">Free tier forever</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl text-ink">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="font-sans text-sm text-ink/55 mt-2">
            {mode === "signup"
              ? "Start planning in under a minute — no card required."
              : "Sign in to reopen your saved plans."}
          </p>

          <button
            onClick={withGoogle}
            className="mt-7 w-full font-sans text-sm font-medium text-ink px-4 py-2.5 rounded-[10px] ring-1 ring-ink/15 hover:bg-panel transition-colors"
          >
            Continue with Google
          </button>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-line" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/35">or</span>
            <div className="h-px flex-1 bg-line" />
          </div>

          <form onSubmit={onSubmit} className="space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@school.edu"
              className="w-full font-sans text-sm px-3.5 py-2.5 rounded-[10px] bg-panel ring-1 ring-ink/10 text-ink placeholder:text-ink/35 focus:outline-none focus:ring-accent/50"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full font-sans text-sm px-3.5 py-2.5 rounded-[10px] bg-panel ring-1 ring-ink/10 text-ink placeholder:text-ink/35 focus:outline-none focus:ring-accent/50"
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full font-sans text-sm font-medium text-ink bg-accent px-4 py-2.5 rounded-[10px] ring-1 ring-accent/40 disabled:opacity-60"
            >
              {busy ? "Working…" : mode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="font-sans text-sm text-ink/50 mt-5">
            {mode === "signup" ? "Already have an account?" : "New to KAI?"}{" "}
            <button
              className="text-ink underline underline-offset-4"
              onClick={() => setMode(mode === "signup" ? "signin" : "signup")}
            >
              {mode === "signup" ? "Sign in" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
