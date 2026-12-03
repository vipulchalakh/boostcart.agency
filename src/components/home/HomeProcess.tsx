import { FileText, LayoutTemplate, Link2, RefreshCw, Search, ShoppingBag, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { homeProcessSteps as STEPS } from "@content/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/* ---------- Card visuals (all decorative) ---------- */

function Radar() {
  return (
    <div className="relative mx-auto size-[112px]">
      {[0, 18, 36].map((inset) => (
        <span key={inset} className="absolute rounded-full border border-dashed border-ink-20" style={{ inset }} />
      ))}
      <span className="absolute inset-0 animate-[spin_5s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_285deg,rgb(223_55_167/.4))] motion-reduce:animate-none" />
      <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" />
      <span className="absolute right-4 top-8 size-2 animate-pulse-dot rounded-full bg-accent-strong motion-reduce:animate-none" />
    </div>
  );
}

const CURVE = "M4 98 C22 98 22 76 40 76 S56 90 72 86 S92 52 110 52 S132 66 148 62 S168 26 184 28 S204 52 218 46 S238 10 252 8";

function LineChart() {
  return (
    <svg viewBox="0 0 260 112" preserveAspectRatio="none" className="h-[112px] w-full overflow-visible">
      <defs>
        <linearGradient id="hp-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.2" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${CURVE} L252 112 L4 112 Z`} fill="url(#hp-area)" />
      <path d={CURVE} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx="252" cy="8" r="4" fill="var(--accent-strong)" />
    </svg>
  );
}

function Bars() {
  return (
    <div className="flex h-[112px] items-end justify-between px-1">
      {[34, 56, 42, 54, 92, 30, 58, 76, 62].map((h, i) => (
        <span key={i} className="w-[7%] rounded-t-xs bg-[linear-gradient(180deg,var(--accent),rgb(223_55_167/.04))]" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

/** Icon header, perforated divider, then a row of five marks with the finished ones lit. */
function Tracker({ head: Head, mark: Mark, lit }: { head: LucideIcon; mark: LucideIcon; lit: number[] }) {
  return (
    <div className="flex h-[112px] flex-col justify-between">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-md bg-ink text-white">
          <Head className="size-5" strokeWidth={1.75} />
        </span>
        <span className="h-2.5 w-2/5 rounded-full bg-ink-10" />
      </div>
      <span className="-mx-5 h-1.5 bg-[radial-gradient(circle,var(--ink-20)_2.5px,transparent_3px)] bg-[length:18px_6px] bg-repeat-x" />
      <div className="flex justify-between px-1 pb-1">
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("grid size-8 place-items-center rounded-full", lit.includes(n) ? "bg-accent-soft text-accent-strong" : "bg-ink-05 text-ink-32")}>
            <Mark className="size-4" strokeWidth={2} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** One visual per step, in step order. */
const VISUALS = [
  <Radar key="radar" />,
  <LineChart key="line" />,
  <Bars key="bars" />,
  <Tracker key="pages" head={LayoutTemplate} mark={ShoppingBag} lit={[0, 1]} />,
  <Tracker key="content" head={FileText} mark={Link2} lit={[3]} />,
  <Tracker key="loop" head={RefreshCw} mark={TrendingUp} lit={[2, 4]} />,
];

/* ---------- Centre hub ---------- */

/** Wires from three cards that merge into one line at the hub. Drawn for the left side and mirrored for the right. */
function Wires({ side }: { side: "left" | "right" }) {
  const line = "absolute border-accent/60";
  return (
    // --gap is the space between a card column and the hub; the shared trunk sits halfway across it.
    <div className={cn("absolute inset-y-0 hidden w-[var(--gap)] lg:block", side === "left" ? "left-0" : "right-0 -scale-x-100")}>
      <span className={cn(line, "left-0 top-[16.667%] h-[calc(33.333%-16px)] w-1/2 rounded-tr-lg border-r-2 border-t-2")} />
      <span className={cn(line, "bottom-[16.667%] left-0 h-[calc(33.333%-16px)] w-1/2 rounded-br-lg border-b-2 border-r-2")} />
      <span className={cn(line, "left-[calc(50%-2px)] top-[calc(50%-16px)] h-[17px] w-4 rounded-bl-lg border-b-2 border-l-2")} />
      <span className={cn(line, "left-[calc(50%-2px)] top-[calc(50%-1px)] h-[17px] w-4 rounded-tl-lg border-l-2 border-t-2")} />
      <span className={cn(line, "left-0 top-[calc(50%-1px)] w-full border-t-2")} />
      <span className="absolute -right-2 top-1/2 z-10 size-4 -translate-y-1/2 rounded-full border-4 border-white bg-accent shadow-md" />
    </div>
  );
}

/** The channels the work feeds, placed on the hub's inner orbit. */
const SATELLITES: { icon: LucideIcon; pos: string }[] = [
  { icon: Search, pos: "left-1/2 top-[14%]" },
  { icon: Sparkles, pos: "left-[86%] top-1/2" },
  { icon: ShoppingBag, pos: "left-1/2 top-[86%]" },
  { icon: Link2, pos: "left-[14%] top-1/2" },
];

function Hub() {
  return (
    <div aria-hidden className="@container relative h-full">
      <div className="flex h-full flex-col items-center justify-center [--hub:min(340px,100cqw)] lg:[--gap:calc((100cqw-var(--hub))/2)] lg:[--hub:min(440px,100cqw-112px)]">
        <Wires side="left" />
        <Wires side="right" />

        <p className="mb-6 inline-flex items-center gap-2 rounded-md bg-yellow px-4 py-2.5 font-display text-base font-bold tracking-[-0.02em] shadow-md lg:absolute lg:bottom-[calc(50%+var(--hub)/2+24px)] lg:mb-0 xl:text-lg">
          <Sparkles className="size-5" strokeWidth={2} />
          Organic revenue
        </p>

        <div className="relative size-[var(--hub)]">
          <span className="absolute -inset-8 hidden animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-ink-10 motion-reduce:animate-none lg:block" />
          <span className="absolute inset-0 rounded-full border border-accent/30 bg-[radial-gradient(closest-side,rgb(223_55_167/.02)_45%,rgb(223_55_167/.14))]" />
          <span className="absolute inset-[14%] animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-ink-20 motion-reduce:animate-none" />
          <span className="absolute inset-[24%] rounded-full border-[1.5px] border-accent bg-[radial-gradient(closest-side,#fff_55%,rgb(249_249_6/.28))]" />
          <span className="absolute inset-[34%] grid place-items-center rounded-full border border-ink-10 bg-white text-accent shadow-lg">
            <TrendingUp className="size-2/5" strokeWidth={2.25} />
          </span>
          {SATELLITES.map(({ icon: Icon, pos }) => (
            <span key={pos} className={cn("absolute grid size-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg border border-ink-10 bg-white text-ink shadow-md", pos)}>
              <Icon className="size-2/5" strokeWidth={1.75} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Homepage "How we work": six step cards, three each side, wired into a central growth hub. */
export function HomeProcess() {
  return (
    <section aria-labelledby="process-title" className="section-y relative isolate overflow-hidden">
      {/* Faint square grid that fades out toward the edges. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--ink-05)_1px,transparent_1px),linear-gradient(90deg,var(--ink-05)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_75%)]" />

      <div className="container-x">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <Eyebrow>How we work</Eyebrow>
          <h2 id="process-title" className="h2 mt-4">From audit to compounding growth</h2>
          <p className="lead mt-4">Six steps that turn organic demand into orders, then feed every result back into the next cycle.</p>
        </Reveal>

        <div className="relative mt-12 [--card:272px] xl:[--card:336px]">
          {/* Above the cards on small screens, in the gap between the two columns on desktop. */}
          <Reveal className="mb-10 lg:absolute lg:inset-y-0 lg:left-[var(--card)] lg:right-[var(--card)] lg:mb-0">
            <Hub />
          </Reveal>

          <ol className="grid gap-5 sm:grid-cols-2 lg:auto-rows-fr lg:grid-flow-col lg:grid-cols-[repeat(2,var(--card))] lg:grid-rows-3 lg:justify-between lg:gap-0">
            {STEPS.map((st, i) => (
              <li key={st.name} className="lg:py-3">
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="lift flex h-full flex-col overflow-hidden rounded-lg border border-ink-10 bg-[linear-gradient(180deg,#fff_65%,rgb(223_55_167/.06))] p-5 shadow-md">
                    <div aria-hidden>{VISUALS[i]}</div>
                    <h3 className="mt-5 flex items-baseline gap-2.5 font-display text-lg font-bold tracking-[-0.02em]">
                      {/* Decorative: the ordered list already numbers the steps. */}
                      <span aria-hidden className="font-mono text-xs font-medium text-accent-strong">0{i + 1}</span>
                      {st.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[21px] text-ink-68">{st.tagline}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
