"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const beats = [
  {
    title: "Light first",
    body: "We chase direction, softness, and drama — never generic flash.",
  },
  {
    title: "Story second",
    body: "Timeline-driven coverage: details, nerves, laughter, and the quiet in-between.",
  },
  {
    title: "Legacy last",
    body: "Color-graded masters, cinematic films, and albums meant to age well.",
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ink-900 px-4 py-32 text-white sm:px-8"
    >
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Process
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight sm:text-5xl">
          Scroll through how we work
        </h2>
        <div className="mt-24 space-y-32">
          {beats.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 md:grid-cols-2 md:items-end"
            >
              <span className="font-display text-7xl text-white/10 md:text-9xl">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl">{b.title}</h3>
                <p className="mt-4 max-w-md text-lg text-white/75">{b.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
