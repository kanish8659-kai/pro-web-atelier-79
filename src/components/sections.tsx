import { Link } from "@tanstack/react-router";

export function PlanBoard() {
  return (
    <div className="rounded-[20px] bg-gradient-to-b from-card to-panel ring-1 ring-ink/8 p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">Week 12 · Physics</div>
        <span className="font-mono text-[10px] px-2 py-1 rounded-full bg-accent/12 text-accent ring-1 ring-accent/25">
          Re-planned · 2h recovered
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 mb-3">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div
            key={d}
            className={`font-mono text-[10px] text-center py-1 ${d === "Sat" ? "text-rose/60" : "text-ink/35"}`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        <div className="space-y-2">
          <div className="rounded-[12px] bg-accent/12 ring-1 ring-accent/20 px-2.5 py-2.5 hover:ring-accent/40 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Thermodynamics</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">90m · 09:00</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-card ring-1 ring-ink/8 px-2.5 py-2.5 hover:ring-ink/20 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Problem set 4</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">60m · 18:00</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-amber/12 ring-1 ring-amber/25 px-2.5 py-2.5 hover:ring-amber/40 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Weak topic: Fields</div>
            <div className="font-mono text-[10px] text-amber mt-1">45m · 08:00</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-card ring-1 ring-ink/8 px-2.5 py-2.5 hover:ring-ink/20 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Optics review</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">60m · 17:30</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-rose/12 ring-1 ring-rose/25 px-2.5 py-2.5">
            <div className="font-sans text-xs font-medium text-rose line-through decoration-rose/50 leading-tight">
              Lab report
            </div>
            <div className="font-mono text-[10px] text-rose mt-1">40m · missed</div>
          </div>
          <div className="rounded-[12px] bg-card ring-1 ring-dashed ring-ink/12 px-2.5 py-2.5">
            <div className="font-sans text-xs font-medium text-ink/40 leading-tight">Moved to Sun</div>
            <div className="font-mono text-[10px] text-ink/30 mt-1">re-routed</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-card ring-1 ring-ink/8 px-2.5 py-2.5 hover:ring-ink/20 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Flashcards</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">30m · 20:00</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-[12px] bg-accent/12 ring-1 ring-accent/20 px-2.5 py-2.5 hover:ring-accent/40 transition-transform hover:-translate-y-0.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Lab report</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">40m · 10:00</div>
          </div>
          <div className="rounded-[12px] bg-card ring-1 ring-ink/8 px-2.5 py-2.5">
            <div className="font-sans text-xs font-medium text-ink leading-tight">Mock exam</div>
            <div className="font-mono text-[10px] text-ink/40 mt-1">90m · 14:00</div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-5 pt-4 border-t border-line font-mono text-[10px] text-ink/40">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-accent/40" />
          On track
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-amber/50" />
          Weak topic
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-rose/50" />
          Re-planned
        </span>
        <span className="ml-auto">Confidence 82%</span>
      </div>
    </div>
  );
}

export function EngineSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">02 · The engine</p>
        <h2 className="font-display font-medium text-ink text-balance max-w-[40ch] text-3xl sm:text-4xl leading-tight">
          Instruments, not guesswork
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="rounded-[20px] bg-card ring-1 ring-ink/8 p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">Scheduling engine</p>
          <h3 className="font-display font-medium text-ink text-xl mb-2">It re-routes around real life</h3>
          <p className="font-sans text-sm text-ink/55 mb-5">
            Miss a session and the plan quietly absorbs the change — resurfacing the gap exactly where your energy and
            calendar allow.
          </p>
          <div className="rounded-[12px] bg-panel ring-1 ring-ink/8 p-4">
            <div className="flex items-start gap-3">
              <div className="size-7 shrink-0 rounded-full bg-rose/15 ring-1 ring-rose/25 grid place-items-center text-rose font-mono text-xs">
                !
              </div>
              <div>
                <p className="font-sans text-sm text-ink/80">Sat 19:00 session missed</p>
                <p className="font-mono text-[11px] text-ink/40 mt-0.5">Re-planning 6 downstream blocks</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-ink/8">
                <div className="h-full w-[40%] rounded-full bg-ink/30" />
              </div>
              <div className="flex-1 h-1.5 rounded-full bg-ink/8">
                <div className="h-full w-[70%] rounded-full bg-accent" />
              </div>
              <div className="flex-1 h-1.5 rounded-full bg-ink/8">
                <div className="h-full w-[55%] rounded-full bg-accent" />
              </div>
            </div>
            <p className="font-mono text-[11px] text-accent mt-3">2h recovered → Sun 10:00</p>
          </div>
        </div>

        <div className="rounded-[20px] bg-ink text-paper p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">Weak-topic map</p>
          <h3 className="font-display font-medium text-paper text-xl mb-2">Your weakest comes first</h3>
          <p className="font-sans text-sm text-paper/55 mb-5">
            Every block is prioritized by where you're actually losing marks — the plan leans into the gaps, not the
            comfortable stuff.
          </p>
          <div className="space-y-3">
            {[
              { name: "Fields & forces", value: 40, tone: "amber" },
              { name: "Thermodynamics", value: 64, tone: "accent" },
              { name: "Optics", value: 88, tone: "accent" },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between">
                <span className="font-sans text-sm text-paper/80">{row.name}</span>
                <div className="flex items-center gap-2 flex-1 max-w-[160px] ml-4">
                  <div className="flex-1 h-1.5 rounded-full bg-paper/10">
                    <div
                      className={`h-full rounded-full ${row.tone === "amber" ? "bg-amber" : "bg-accent"}`}
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                  <span className={`font-mono text-[11px] ${row.tone === "amber" ? "text-amber" : "text-accent"}`}>
                    {row.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[20px] bg-card ring-1 ring-ink/8 p-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-3">Spaced revision</p>
          <h3 className="font-display font-medium text-ink text-xl mb-2">Revisits land on time</h3>
          <p className="font-sans text-sm text-ink/55">
            Timing is the whole point. StudyPilot spaces each revisit to the exact moment before you'd forget, so effort
            compounds instead of piling up.
          </p>
        </div>
        <div className="rounded-[12px] bg-panel ring-1 ring-ink/8 p-4">
          <div className="flex items-end justify-between gap-1.5 h-24">
            {[
              [45, "bg-accent/25"],
              [60, "bg-accent/40"],
              [72, "bg-accent/55"],
              [84, "bg-accent/75"],
              [96, "bg-accent"],
            ].map(([h, cls]) => (
              <div key={String(h)} className={`flex-1 rounded-t-md ${cls}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-ink/40 mt-2">
            <span>D+1</span>
            <span>D+3</span>
            <span>D+7</span>
            <span>D+14</span>
            <span>D+30</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    {
      n: "01",
      title: "Set the goal",
      body: "Exam date, subjects, and how many honest hours you actually have.",
    },
    {
      n: "02",
      title: "It builds the route",
      body: "A week mapped by topic, difficulty, and the revision timing your memory needs.",
    },
    {
      n: "03",
      title: "Log, and let it adapt",
      body: "Tap a session done. StudyPilot re-plans the rest before you've even asked.",
    },
  ];
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">03 · How it works</p>
        <h2 className="font-display font-medium text-ink text-balance text-3xl sm:text-4xl leading-tight">
          Three moves, then it runs itself
        </h2>
      </div>
      <div className="grid sm:grid-cols-3 gap-6">
        {steps.map((s) => (
          <div key={s.n} className="rounded-[20px] bg-card ring-1 ring-ink/8 p-6">
            <span className="font-mono text-sm text-accent">{s.n}</span>
            <h3 className="font-display font-medium text-ink text-lg mt-3 mb-2">{s.title}</h3>
            <p className="font-sans text-sm text-ink/55">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">04 · Pricing</p>
        <h2 className="font-display font-medium text-ink text-balance text-3xl sm:text-4xl leading-tight">
          Start free, go Pro when the stakes rise
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <div className="rounded-[20px] bg-card ring-1 ring-ink/8 p-7 flex flex-col">
          <h3 className="font-sans font-semibold text-ink text-lg">Free</h3>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-display font-medium text-ink text-4xl">$0</span>
            <span className="font-mono text-xs text-ink/40">/ forever</span>
          </div>
          <p className="font-sans text-sm text-ink/55 mt-2">The full adaptive engine, for as long as you want.</p>
          <ul className="font-sans text-sm text-ink/70 mt-6 space-y-3 flex-1">
            {["One active plan", "Adaptive re-planning", "Spaced revision timing", "30-day analytics"].map((f) => (
              <li key={f} className="flex gap-2.5">
                <span className="text-accent font-mono">—</span>
                {f}
              </li>
            ))}
          </ul>
          <Link
            to="/chat"
            className="mt-8 font-sans text-sm font-medium text-ink/70 text-center px-5 py-2.5 rounded-[10px] ring-1 ring-ink/10 hover:text-ink"
          >
            Start free
          </Link>
        </div>
        <div className="relative rounded-[20px] bg-ink text-paper p-7 flex flex-col ring-1 ring-ink/10">
          <span className="absolute top-0 right-6 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.16em] bg-accent text-ink px-2.5 py-1 rounded-full">
            Most chosen
          </span>
          <h3 className="font-sans font-semibold text-paper text-lg">Pro</h3>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-display font-medium text-paper text-4xl">$9</span>
            <span className="font-mono text-xs text-paper/40">/ month</span>
          </div>
          <p className="font-sans text-sm text-paper/55 mt-2">Everything free, plus the assistant and the full record.</p>
          <ul className="font-sans text-sm text-paper/75 mt-6 space-y-3 flex-1">
            {[
              "Unlimited plans & subjects",
              "AI study assistant",
              "Weak-topic prioritization",
              "Full analytics & export",
            ].map((f) => (
              <li key={f} className="flex gap-2.5">
                <span className="text-accent font-mono">—</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-8 font-sans text-sm font-medium text-ink bg-accent text-center px-5 py-2.5 rounded-[10px] ring-1 ring-accent/40"
          >
            Go Pro
          </a>
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-24">
      <div className="rounded-[28px] bg-gradient-to-br from-accent/15 via-panel to-amber/10 ring-1 ring-ink/8 px-8 py-14 text-center">
        <h2 className="font-display font-medium text-ink text-balance max-w-[30ch] mx-auto text-3xl sm:text-[40px] leading-tight">
          The plan that keeps up with you
        </h2>
        <p className="font-sans text-pretty text-ink/60 text-base sm:text-lg mt-4 max-w-[44ch] mx-auto">
          Set the goal once. StudyPilot handles the re-routing, the timing, and the proof.
        </p>
        <Link
          to="/chat"
          className="inline-block mt-8 font-sans text-sm font-medium bg-ink text-paper px-6 py-3 rounded-[10px] ring-1 ring-ink/10"
        >
          Start free — no card
        </Link>
      </div>
    </section>
  );
}
