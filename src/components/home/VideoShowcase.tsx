"use client";

import { motion } from "framer-motion";

const VIDEO_ID = process.env.NEXT_PUBLIC_YOUTUBE_SHOWREEL_ID ?? "";

export function VideoShowcase() {
  return (
    <section id="video" className="scroll-mt-24 px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Films
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl md:text-5xl">
          Highlight reels
        </h2>
        <p className="mt-4 max-w-2xl text-ink-600 dark:text-ink-300">
          Set <code className="rounded bg-ink-200 px-1 dark:bg-ink-800">NEXT_PUBLIC_YOUTUBE_SHOWREEL_ID</code>{" "}
          to your YouTube video ID. Uses youtube-nocookie for lighter tracking.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative mt-12 aspect-video overflow-hidden rounded-2xl border border-ink-200 bg-black shadow-xl dark:border-ink-800"
        >
          {VIDEO_ID ? (
            <iframe
              title="Showreel"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-ink-900 p-6 text-center text-sm text-white/80">
              Add your showreel ID to render the embed.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
