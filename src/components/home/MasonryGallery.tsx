"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { GALLERY, type GalleryItem, type GalleryMood } from "@/lib/gallery";
import { whatsappHref } from "@/lib/site";

const categories = ["All", ...Array.from(new Set(GALLERY.map((g) => g.category)))];

export function MasonryGallery() {
  const [cat, setCat] = useState("All");
  const [mood, setMood] = useState<GalleryMood | "all">("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    return GALLERY.filter((g) => {
      const c = cat === "All" || g.category === cat;
      const m = mood === "all" || g.mood === mood;
      return c && m;
    });
  }, [cat, mood]);

  return (
    <section id="gallery" className="scroll-mt-24 bg-ink-100/50 px-4 py-24 dark:bg-ink-900/40 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Portfolio
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl md:text-5xl">
          Frames that breathe
        </h2>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  cat === c
                    ? "bg-ink-900 text-white dark:bg-white dark:text-ink-950"
                    : "bg-white text-ink-700 ring-1 ring-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(["all", "romantic", "cinematic", "candid"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                  mood === m
                    ? "bg-accent text-ink-950"
                    : "text-ink-500 dark:text-ink-400"
                }`}
              >
                {m === "all" ? "All moods" : m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-ink-200 dark:bg-ink-800"
            >
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default"
              aria-label="Close"
              onClick={() => setLightbox(null)}
            />
            <motion.figure
              className="relative z-10 max-h-[90vh] max-w-4xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
            >
              <div className="relative aspect-[3/4] w-full max-w-2xl overflow-hidden rounded-lg sm:aspect-video">
                <Image
                  src={lightbox.src}
                  alt={lightbox.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-white/90">
                <span>{lightbox.alt}</span>
                <a
                  href={whatsappHref(
                    `Hi, I loved your ${lightbox.category} work — I'd like to book.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white"
                >
                  Book this style
                </a>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
