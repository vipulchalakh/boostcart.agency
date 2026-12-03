import type { CSSProperties } from "react";
import { homeProcessSteps as STEPS } from "@content/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * An animated GIF made by scripts/make-process-gifs.mjs, with a still frame for visitors who prefer reduced motion.
 * Decorative: the text beside it carries the meaning.
 */
function Gif({ name, width, height, className, style }: { name: string; width: number; height: number; className?: string; style?: CSSProperties }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/gifs/process/${name}.png`} />
      <img src={`/gifs/process/${name}.gif`} alt="" width={width} height={height} loading="lazy" decoding="async" className={cn("block h-auto", className)} style={style} />
    </picture>
  );
}

/* ---------- Centre hub ---------- */

/** Wires from three cards that merge into one line at the hub. Drawn for the left side and mirrored for the right. */
function Wires({ side }: { side: "left" | "right" }) {
  const line = "absolute border-accent/60";
  return (
    // --gap is the space between a card column and the hub; the shared trunk sits halfway across it.
    <div className={cn("absolute inset-y-0 z-10 hidden w-[var(--gap)] lg:block", side === "left" ? "left-0" : "right-0 -scale-x-100")}>
      <span className={cn(line, "left-0 top-[16.667%] h-[calc(33.333%-16px)] w-1/2 rounded-tr-lg border-r-2 border-t-2")} />
      <span className={cn(line, "bottom-[16.667%] left-0 h-[calc(33.333%-16px)] w-1/2 rounded-br-lg border-b-2 border-r-2")} />
      <span className={cn(line, "left-[calc(50%-2px)] top-[calc(50%-16px)] h-[17px] w-4 rounded-bl-lg border-b-2 border-l-2")} />
      <span className={cn(line, "left-[calc(50%-2px)] top-[calc(50%-1px)] h-[17px] w-4 rounded-tl-lg border-l-2 border-t-2")} />
      <span className={cn(line, "left-0 top-[calc(50%-1px)] w-full border-t-2")} />
      <span className="absolute -right-2 top-1/2 z-10 size-4 -translate-y-1/2 rounded-full border-4 border-white bg-accent shadow-md" />
    </div>
  );
}

/*
 * The GIF is 504×584 around a 440px circle. It is opaque, so the mask keeps only the circle and the label on top,
 * leaving the background grid visible around them.
 */
const HUB_MASK: CSSProperties = {
  maskImage: "radial-gradient(circle closest-side, #000 99.5%, transparent), linear-gradient(#000, #000)",
  maskSize: "100% 100%, 44% 9%",
  maskPosition: "center, top",
  maskRepeat: "no-repeat",
};

function Hub() {
  return (
    <div aria-hidden className="@container relative h-full">
      {/* --hub is the circle's width, --gap the space between it and each card column. */}
      <div className="flex h-full items-center justify-center [--hub:min(340px,87cqw)] lg:[--gap:calc((100cqw-var(--hub))/2)] lg:[--hub:min(440px,100cqw-112px)]">
        <Wires side="left" />
        <Wires side="right" />
        <div className="w-[calc(var(--hub)*504/440)] flex-none">
          <Gif name="hub" width={504} height={584} className="w-full" style={HUB_MASK} />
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
                  <div className="lift flex h-full flex-col overflow-hidden rounded-lg border border-ink-10 bg-[linear-gradient(180deg,#fff_65%,rgb(223_55_167/.06))] shadow-md">
                    <Gif name={String(i + 1)} width={336} height={132} className="w-full" />
                    <div className="px-5 pb-5 pt-4">
                      <h3 className="flex items-baseline gap-2.5 font-display text-lg font-bold tracking-[-0.02em]">
                        {/* Decorative: the ordered list already numbers the steps. */}
                        <span aria-hidden className="font-mono text-xs font-medium text-accent-strong">0{i + 1}</span>
                        {st.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[21px] text-ink-68">{st.tagline}</p>
                    </div>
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
