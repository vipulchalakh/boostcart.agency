/* Homepage "How we work" diagram. Six steps, in order. */
export type HomeProcessStep = {
  name: string;
  tagline: string;
};

export const homeProcessSteps: HomeProcessStep[] = [
  {
    name: "Leak Audit",
    tagline: "We crawl your store and find exactly where rankings are leaking.",
  },
  {
    name: "Demand & Roadmap",
    tagline: "We map every keyword to a page, then sequence the work by what pays back first.",
  },
  {
    name: "Seal the Leaks",
    tagline: "We fix the template-level issues that bleed rankings.",
  },
  {
    name: "Money Pages",
    tagline: "We rebuild the pages that actually take the order.",
  },
  {
    name: "Content & Authority",
    tagline: "We publish buying guides and earn the links and citations that make rankings stick.",
  },
  {
    name: "Compounding Loop",
    tagline: "We report in plain language and feed every result back in.",
  },
];
