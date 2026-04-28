"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

const reviews = [
  {
    quote:
      "They felt invisible on the day — every candid is gold. Our film made half the room cry.",
    name: "A & R",
    role: "Wedding · 2025",
  },
  {
    quote:
      "Editorial but warm. The gallery nailed both our families and the late-night chaos.",
    name: "S. Mehta",
    role: "Pre-wedding + Reception",
  },
  {
    quote:
      "Fast turnaround, insane color consistency. Already referred two friends.",
    name: "K. Joseph",
    role: "Branding + Portraits",
  },
];

export function SocialProof() {
  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
              Social proof
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              Loved on Instagram & in real life
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">
              Embed the official Instagram widget or Basic Display API feed in
              production. Here we deep-link to your profile.
            </p>
            <Link
              href={`https://instagram.com/${SITE.instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink-300 px-5 py-3 text-sm font-semibold dark:border-ink-600"
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80"
                  alt=""
                  fill
                  className="object-cover"
                />
              </span>
              @{SITE.instagramHandle}
            </Link>
            <div className="mt-10 flex items-center gap-2">
              <span className="text-3xl font-display text-ink-900 dark:text-white">4.9</span>
              <span className="text-sm text-ink-500">/ 5 · 120+ projects</span>
            </div>
          </div>
          <div className="space-y-6">
            {reviews.map((r, i) => (
              <motion.blockquote
                key={r.name}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-ink-200 bg-white p-6 dark:border-ink-800 dark:bg-ink-900"
              >
                <p className="text-lg text-ink-800 dark:text-ink-100">&ldquo;{r.quote}&rdquo;</p>
                <footer className="mt-4 text-sm text-ink-500">
                  — {r.name} · {r.role}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
