import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal",
  description: `SEO articles and stories from ${SITE.name} — planning tips, trends, and local guides.`,
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    slug: "wedding-timeline-checklist",
    title: "The 12-hour wedding timeline that never feels rushed",
    date: "2026-04-01",
  },
  {
    slug: "best-indoor-venues-light",
    title: `How we shoot dark ${SITE.city} venues without harsh flash`,
    date: "2026-03-12",
  },
  {
    slug: "pre-wedding-outfits",
    title: "Pre-wedding outfits: three looks that photograph like editorials",
    date: "2026-02-20",
  },
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-28 sm:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">Journal</p>
      <h1 className="mt-3 font-display text-4xl text-ink-900 dark:text-white">
        Stories for search & couples
      </h1>
      <p className="mt-4 text-ink-600 dark:text-ink-300">
        Wire these slugs to MDX or a CMS. Each long-form post targets a keyword
        cluster (venue, season, outfit, culture-specific rituals).
      </p>
      <ul className="mt-12 space-y-6">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className="group block rounded-2xl border border-ink-200 p-6 transition hover:border-accent dark:border-ink-800"
            >
              <time className="text-xs text-ink-500">{p.date}</time>
              <h2 className="mt-2 font-display text-xl text-ink-900 group-hover:text-accent dark:text-white">
                {p.title}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
