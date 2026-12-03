import { ArrowRight } from "lucide-react";
import { SanityImage } from "@/components/blog-post/SanityImage";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { MarqueeLoop } from "@/components/ui/MarqueeLoop";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { sanityFetch } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import type { POSTS_QUERY_RESULT } from "@/sanity/types";

/** Seconds each card adds to one loop, so the slide speed stays the same as posts are published. */
const SECONDS_PER_CARD = 16;

function PostCard({ p }: { p: POSTS_QUERY_RESULT[number] }) {
  return (
    <article className="group spotlight lift relative flex h-full flex-col overflow-hidden rounded-xl border border-ink-05 bg-white shadow-xs">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-05 bg-ink-05">
        <SanityImage
          image={p.coverImage}
          width={680}
          ratio={16 / 9}
          sizes="340px"
          className="size-full object-cover transition-transform duration-[var(--dur-med)] ease-[var(--ease-out-quart)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase leading-[18px] tracking-[0.04em] text-ink-68">
          {p.category?.title && <span className="text-accent-strong">{p.category.title}</span>}
          {p.category?.title && p.readTime ? " · " : null}
          {p.readTime ? `${p.readTime} min read` : null}
        </p>
        <h3 className="mt-2 line-clamp-2 font-display text-xl font-bold leading-[1.2] tracking-[-0.03em]">{p.title}</h3>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent-strong">
          Read guide <ArrowRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
        </span>
      </div>
      <AppLink href={`/blog/${p.slug}`} aria-label={`Read: ${p.title}`} className="absolute inset-0 rounded-xl" />
    </article>
  );
}

/** Every published blog post, newest first. Refreshes through the /api/revalidate webhook. */
export async function Guides() {
  const posts = (await sanityFetch({ query: POSTS_QUERY, tags: ["post", "author", "category"] })).filter((p) => p.slug && p.title);
  if (!posts.length) return null;

  return (
    <section aria-labelledby="guides-title" className="section-y">
      <div className="container-x">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <Eyebrow>Free guides</Eyebrow>
          <h2 id="guides-title" className="h2 mt-4">Learn how stores win at SEO</h2>
          <p className="lead mt-4">Practical playbooks on technical fixes, category pages, content and links. No fluff, and free to read.</p>
        </Reveal>
      </div>

      <MarqueeLoop className="mt-12 px-1 py-4" duration={`${posts.length * SECONDS_PER_CARD}s`} label="Latest guides">
        <ul className="flex shrink-0 gap-6 pr-6">
          {posts.map((p) => (
            <li key={p._id} className="w-[290px] shrink-0 sm:w-[340px]">
              <PostCard p={p} />
            </li>
          ))}
        </ul>
      </MarqueeLoop>

      <div className="container-x mt-8 flex justify-center">
        <Button href="/blog" variant="secondary" arrow>Read more guides</Button>
      </div>
    </section>
  );
}
