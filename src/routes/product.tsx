import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PlanBoard, EngineSection, ClosingCta } from "@/components/sections";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — StudyPilot AI scheduling engine" },
      {
        name: "description",
        content:
          "Inside StudyPilot AI: adaptive re-planning, weak-topic prioritization, spaced revision timing and progress analytics.",
      },
      { property: "og:title", content: "Product — StudyPilot AI scheduling engine" },
      {
        property: "og:description",
        content: "Adaptive re-planning, weak-topic prioritization and spaced revision, in one instrument panel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">01 · Product</p>
          <h1 className="font-display font-medium text-ink text-balance max-w-[24ch] text-4xl sm:text-5xl leading-[1.05]">
            One panel for the whole week
          </h1>
          <p className="font-sans text-pretty text-ink/60 text-base sm:text-lg mt-5 max-w-[52ch]">
            Every block is scored by deadline, difficulty and your last confidence rating. Miss one and the rest of the
            week shifts around it, inside the daily limit you set.
          </p>
          <div className="mt-10">
            <PlanBoard />
          </div>
        </section>
        <EngineSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
