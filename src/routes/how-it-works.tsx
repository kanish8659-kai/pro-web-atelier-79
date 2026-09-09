import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HowItWorksSection, ClosingCta } from "@/components/sections";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — StudyPilot AI" },
      {
        name: "description",
        content:
          "Set your exams and honest hours, let StudyPilot draft the route, then log sessions and watch the plan adapt.",
      },
      { property: "og:title", content: "How it works — StudyPilot AI" },
      {
        property: "og:description",
        content: "Three moves: set the goal, get the route, log sessions while the plan adapts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">Onboarding</p>
          <h1 className="font-display font-medium text-ink text-balance max-w-[24ch] text-4xl sm:text-5xl leading-[1.05]">
            From blank week to a plan in six answers
          </h1>
          <p className="font-sans text-pretty text-ink/60 text-base sm:text-lg mt-5 max-w-[52ch]">
            Subjects and topics, difficulty and confidence, exam dates, available days and hours, preferred study time,
            and how you like to learn. That's the whole setup.
          </p>
        </section>
        <HowItWorksSection />
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="rounded-[20px] bg-ink text-paper p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">After a missed session</p>
            <h2 className="font-display font-medium text-paper text-2xl mb-3 max-w-[28ch]">
              Redistributed, never dumped on tomorrow
            </h2>
            <p className="font-sans text-sm text-paper/60 max-w-[60ch]">
              Missed work is spread across several upcoming slots, kept inside your daily maximum, and you're told
              exactly what moved and why — "Moved 45 min of Physics to Wednesday".
            </p>
          </div>
        </section>
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
