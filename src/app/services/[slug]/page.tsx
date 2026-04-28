import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, type ServiceSlug } from "@/lib/services";
import { SITE, whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.short} — ${SITE.name}, ${SITE.city}.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

const copy: Partial<Record<ServiceSlug, string>> = {
  wedding:
    "Full-day coverage, two leads, curated color, and a cinematic highlight. Timeline planning included.",
  "pre-wedding":
    "Location scouting, styling consult, and editorial direction — built for save-the-dates and reels.",
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const body =
    copy[s.slug] ??
    "Tailored coverage for your brief. We handle light, posing, and pacing so you stay present.";

  return (
    <article className="pt-20">
      <div className="relative h-[50vh] min-h-[320px] w-full">
        <Image
          src={s.image}
          alt={s.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-12 sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Service
          </p>
          <h1 className="mt-2 font-display text-4xl text-white md:text-5xl">{s.title}</h1>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <p className="text-lg text-ink-700 dark:text-ink-200">{body}</p>
        <p className="mt-6 text-ink-600 dark:text-ink-400">
          Pricing varies by date, hours, and deliverables. Ask for a custom quote
          — typical collections start where you need them to.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsappHref(
              `Hi, I'm interested in ${s.title}. Can we discuss packages?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
          >
            WhatsApp {SITE.whatsappDisplay}
          </a>
          <Link
            href="/portfolio"
            className="rounded-full border border-ink-300 px-6 py-3 text-sm font-semibold dark:border-ink-600"
          >
            View portfolio
          </Link>
        </div>
      </div>
    </article>
  );
}
