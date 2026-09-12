import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  PlanBoard,
  EngineSection,
  HowItWorksSection,
  PricingSection,
  ClosingCta,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KAI — Adaptive study plans that re-route with you" },
      {
        name: "description",
        content:
          "KAI builds an adaptive study plan from your exams, subjects and real hours — then re-routes it when you miss a session.",
      },
      { property: "og:title", content: "KAI — Adaptive study planning" },
      {
        property: "og:description",
        content: "Your AI-powered path from goals to results. Plans that adapt when life interferes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();

  // After Google sign-in redirects back to the homepage, send the user to chat.
  useEffect(() => {
    if (loading) return;
    const dest = sessionStorage.getItem("kai_post_auth");
    if (dest && session) {
      sessionStorage.removeItem("kai_post_auth");
      navigate({ to: "/chat" });
    }
  }, [loading, session, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 mb-6">
              <span className="size-1.5 rounded-full bg-accent" />
              Adaptive study planning
            </div>
            <h1 className="font-display font-medium text-ink text-balance max-w-[20ch] text-[40px] leading-[1.1] sm:text-5xl sm:leading-[1.05] lg:text-[56px]">
              Your AI-powered path from goals to results
            </h1>
            <p className="font-sans text-pretty text-ink/60 text-base sm:text-lg mt-5 max-w-[46ch]">
              KAI reads your sessions, then quietly re-routes the plan around what actually happened — no more
              staring at an empty Sunday.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <Link
                to="/chat"
                className="font-sans text-sm font-medium text-ink bg-accent px-5 py-2.5 rounded-[10px] ring-1 ring-accent/40"
              >
                Start free — no card
              </Link>
              <Link
                to="/product"
                className="font-sans text-sm font-medium text-ink/70 px-4 py-2.5 rounded-[10px] ring-1 ring-ink/10 hover:text-ink"
              >
                See the engine
              </Link>
            </div>
            <div className="flex items-center gap-5 mt-9 font-mono text-[11px] text-ink/45 tracking-wide">
              <span>12,400 plans re-routed this week</span>
              <span>Free tier forever</span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PlanBoard />
          </div>
        </section>

        <EngineSection />
        <HowItWorksSection />
        <PricingSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
