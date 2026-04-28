"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE, whatsappHref, WHATSAPP_PREFILL } from "@/lib/site";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85",
    alt: "Wedding couple cinematic portrait at venue",
  },
  {
    src: "https://images.unsplash.com/photo-1522673602040-be62ccf37eae?w=1920&q=85",
    alt: "Pre-wedding couple in dramatic landscape light",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=85",
    alt: "Silhouette of couple at golden hour",
  },
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setI((v) => (v + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen-safe overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[i].src}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slides[i].src}
            alt={slides[i].alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex min-h-screen-safe flex-col justify-end px-4 pb-28 pt-32 sm:px-8 sm:pb-36 lg:mx-auto lg:max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="text-xs font-medium uppercase tracking-[0.35em] text-white/80"
        >
          {SITE.name} · {SITE.city}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {SITE.tagline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 max-w-xl text-base text-white/85 sm:text-lg"
        >
          Editorial wedding & lifestyle photography — crafted for emotion,
          light, and legacy.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="/#contact"
            className="inline-flex min-h-[48px] min-w-[140px] items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-ink-950 transition hover:bg-ink-100"
          >
            Book now
          </Link>
          <a
            href={whatsappHref(WHATSAPP_PREFILL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] min-w-[140px] items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Chat on WhatsApp
          </a>
        </motion.div>
        <div className="mt-12 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 flex-1 max-w-12 rounded-full transition ${
                idx === i ? "bg-white" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
