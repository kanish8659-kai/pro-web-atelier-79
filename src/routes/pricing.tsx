import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PricingSection, ClosingCta } from "@/components/sections";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — StudyPilot AI" },
      {
        name: "description",
        content: "StudyPilot AI is free forever for one active plan. Pro adds the AI assistant and full analytics for $9/month.",
      },
      { property: "og:title", content: "Pricing — StudyPilot AI" },
      {
        property: "og:description",
        content: "Free forever for one plan. Pro at $9/month for unlimited plans, the AI assistant and full analytics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-2 text-center">
          <h1 className="font-display font-medium text-ink text-balance max-w-[22ch] mx-auto text-4xl sm:text-5xl leading-[1.05]">
            Pricing that stays out of the way
          </h1>
          <p className="font-sans text-pretty text-ink/60 text-base sm:text-lg mt-5 max-w-[46ch] mx-auto">
            The adaptive engine is free. You only pay when you want the assistant and the full record.
          </p>
        </section>
        <PricingSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
