import { petClients } from "@content/data";
import { getCleanLogo } from "@/components/case-study/clean-logo";
import { AppLink } from "@/components/ui/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { sanityFetch } from "@/sanity/lib/client";
import { CLIENT_LOGOS_QUERY } from "@/sanity/lib/queries";

type Cell = { name: string; src: string; width: number; height: number; href?: string };

// CMS logos are transparent, so they are also darkened; repo logos may have a white box, which darkening would turn grey.
const logoClass =
  "max-h-10 w-auto max-w-[72%] object-contain opacity-55 grayscale transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0";

/** Every client logo in one hairline grid. Brands with a published case study carry a label and link to it. */
export async function ClientLogoGrid() {
  // A CMS outage must not take down the page: only the logos stored in the repo are shown then.
  const studies = await sanityFetch({ query: CLIENT_LOGOS_QUERY, tags: ["caseStudy"] }).catch(() => []);
  const withStudy = (
    await Promise.all(
      studies.map(async (s): Promise<Cell | null> => {
        const logo = s.clientLogo?.asset ? await getCleanLogo(s.clientLogo) : null;
        return logo && { ...logo, name: s.clientName ?? "", href: s.slug ? `/case-studies/${s.slug}` : undefined };
      }),
    )
  ).filter((c) => c !== null);
  const cells: Cell[] = [...withStudy, ...petClients];

  return (
    <section aria-labelledby="client-logos-title" className="section-y">
      <div className="container-x">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <Eyebrow>Our clients</Eyebrow>
          <h2 id="client-logos-title" className="h2 mt-4">Ecommerce brands we&rsquo;ve worked with</h2>
          <p className="lead mt-4">From pet supplies to fitness and beauty. Pick any logo marked &ldquo;Case study&rdquo; to read the story behind it.</p>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="grid grid-cols-2 border-l border-t border-ink-05 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
            {cells.map((c) => {
              // eslint-disable-next-line @next/next/no-img-element -- inline data URL or small local PNG
              const img = <img src={c.src} alt={c.name} width={c.width} height={c.height} loading="lazy" className={cn(logoClass, c.href && "brightness-[.8] group-hover:brightness-100")} />;
              return (
                <li key={c.name} className="relative h-[84px] border-b border-r border-ink-05 bg-white">
                  {c.href ? (
                    <AppLink href={c.href} aria-label={`${c.name} case study`} className="group grid size-full place-items-center transition-colors duration-200 hover:bg-ink-02">
                      <span aria-hidden className="absolute left-0 top-0 bg-ink-05 px-2 py-1 font-mono text-[10px] uppercase leading-4 tracking-[0.04em] text-ink-68">
                        Case study
                      </span>
                      {img}
                    </AppLink>
                  ) : (
                    <div className="group grid size-full place-items-center">{img}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
