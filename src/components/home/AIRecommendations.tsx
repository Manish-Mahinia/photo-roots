"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { GALLERY } from "@/lib/gallery";

/** Heuristic “best shots” ranking — replace with vision API + engagement data in production */
export function AIRecommendations() {
  const top = useMemo(
    () => [...GALLERY].sort((a, b) => b.heroScore - a.heroScore).slice(0, 3),
    [],
  );

  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Curated picks
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          AI-suggested hero frames
        </h2>
        <p className="mt-4 max-w-2xl text-ink-600 dark:text-ink-300">
          Ranked by composition, subject clarity, and emotional peak — a
          preview of how we&apos;ll shortlist your gallery highlights.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {top.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="overflow-hidden rounded-2xl border border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-900"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-ink-500 dark:text-ink-400">
                  Score {(item.heroScore * 100).toFixed(0)} / 100
                </p>
                <p className="mt-1 text-sm font-medium text-ink-900 dark:text-white">
                  {item.category} · {item.mood}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
