import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="size-6 rounded-md bg-accent/15 grid place-items-center text-accent font-mono font-semibold text-xs ring-1 ring-accent/25">
            SP
          </div>
          <span className="font-sans font-semibold text-ink text-sm tracking-tight">StudyPilot</span>
        </div>
        <div className="flex items-center gap-6 font-sans text-sm text-ink/50">
          <Link to="/pricing" className="hover:text-ink">
            Pricing
          </Link>
          <Link to="/how-it-works" className="hover:text-ink">
            How it works
          </Link>
          <span className="font-mono text-[11px] text-ink/35">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
