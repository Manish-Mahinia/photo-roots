"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-ink-100/60 px-4 py-24 dark:bg-ink-900/50 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80"
            alt="Lead photographer at work behind the camera"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            About
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl md:text-5xl">
            Story-first, technically obsessive
          </h2>
          <p className="mt-6 text-lg text-ink-600 dark:text-ink-300">
            A decade across weddings, editorials, and brand campaigns taught us
            one thing: the best frames are never forced. We build trust fast,
            move quietly, and deliver galleries you&apos;ll reopen for years.
          </p>
          <ul className="mt-8 space-y-3 text-ink-700 dark:text-ink-200">
            <li>· 500+ events & portraits</li>
            <li>· Featured in regional wedding press</li>
            <li>· Hybrid photo + cinema team</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
