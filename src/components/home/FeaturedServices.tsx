"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/services";

const card = {
  hidden: { opacity: 0, y: 28 },
  show: (n: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: n * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function FeaturedServices() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Services
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl md:text-5xl">
          Every chapter, beautifully told
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, n) => (
            <motion.article
              key={s.slug}
              custom={n}
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-900"
            >
              <Link href={`/services/${s.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80 transition group-hover:opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-xl text-white">{s.title}</h3>
                    <p className="mt-1 text-sm text-white/80">{s.short}</p>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
