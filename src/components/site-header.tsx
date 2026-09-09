import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="size-7 rounded-lg bg-accent/15 grid place-items-center text-accent font-mono font-semibold text-sm ring-1 ring-accent/25">
          SP
        </div>
        <span className="font-sans font-semibold text-ink text-[15px] tracking-tight">StudyPilot</span>
        <span className="font-mono text-[10px] text-ink/40 tracking-[0.2em] uppercase hidden sm:inline">AI</span>
      </Link>
      <nav className="hidden md:flex items-center gap-8 font-sans text-sm text-ink/55">
        <Link to="/product" className="hover:text-ink" activeProps={{ className: "text-ink" }}>
          Product
        </Link>
        <Link to="/how-it-works" className="hover:text-ink" activeProps={{ className: "text-ink" }}>
          How it works
        </Link>
        <Link to="/pricing" className="hover:text-ink" activeProps={{ className: "text-ink" }}>
          Pricing
        </Link>
      </nav>
      <Link
        to="/pricing"
        className="font-sans text-sm font-medium bg-ink text-paper px-4 py-2 rounded-[10px] ring-1 ring-ink/10"
      >
        Open plan
      </Link>
    </header>
  );
}
