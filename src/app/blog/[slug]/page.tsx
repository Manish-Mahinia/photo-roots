import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";

const slugs = ["wedding-timeline-checklist", "best-indoor-venues-light", "pre-wedding-outfits"] as const;

type Slug = (typeof slugs)[number];

const titles: Record<Slug, string> = {
  "wedding-timeline-checklist": "The 12-hour wedding timeline that never feels rushed",
  "best-indoor-venues-light": `How we shoot dark ${SITE.city} venues without harsh flash`,
  "pre-wedding-outfits": "Pre-wedding outfits: three looks that photograph like editorials",
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slugs.includes(slug as Slug)) return {};
  return {
    title: titles[slug as Slug],
    description: `Read on ${SITE.name} — practical photography and planning advice.`,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  if (!slugs.includes(slug as Slug)) notFound();
  const title = titles[slug as Slug];

  return (
    <article className="mx-auto max-w-3xl px-4 py-28 sm:px-8">
      <Link href="/blog" className="text-sm text-accent hover:underline">
        ← Journal
      </Link>
      <h1 className="mt-6 font-display text-4xl text-ink-900 dark:text-white">{title}</h1>
      <p className="mt-8 text-lg leading-relaxed text-ink-700 dark:text-ink-200">
        Replace this stub with MDX content from your CMS or file system. For
        SEO, use one H1, descriptive H2s, internal links to services and
        portfolio categories, and FAQ schema where appropriate.
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: title,
            author: { "@type": "Organization", name: SITE.name },
            datePublished: "2026-04-01",
            mainEntityOfPage: `${SITE.url}/blog/${slug}`,
          }),
        }}
      />
    </article>
  );
}
