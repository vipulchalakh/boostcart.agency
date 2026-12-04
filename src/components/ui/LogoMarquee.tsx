import { getCleanLogo } from "@/components/case-study/clean-logo";
import { sanityFetch } from "@/sanity/lib/client";
import { CLIENT_LOGOS_QUERY } from "@/sanity/lib/queries";
import { MarqueeLoop } from "./MarqueeLoop";

/** Grey marquee of real client logos, taken from the published case studies. All logos share one height. */
export async function LogoMarquee() {
  // A CMS outage must not take down the page: the marquee is left out instead.
  const studies = await sanityFetch({ query: CLIENT_LOGOS_QUERY, tags: ["caseStudy"] }).catch(() => []);
  const logos = (
    await Promise.all(
      studies.map(async (s) => {
        const logo = s.clientLogo?.asset ? await getCleanLogo(s.clientLogo) : null;
        return logo && { ...logo, name: s.clientName ?? "" };
      }),
    )
  ).filter((l) => l !== null);
  if (!logos.length) return null;

  return (
    <MarqueeLoop className="py-2" duration="60s" label="Clients">
      <ul className="flex shrink-0 items-center gap-14 pr-14">
        {logos.map((l) => (
          <li key={l.name} className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- small inline data URL */}
            <img src={l.src} alt={l.name} width={l.width} height={l.height} className="h-8 w-auto max-w-none opacity-60 brightness-[.7] grayscale" />
          </li>
        ))}
      </ul>
    </MarqueeLoop>
  );
}
