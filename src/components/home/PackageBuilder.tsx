"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { whatsappHref } from "@/lib/site";

const BASE = 45000;
const addOns = [
  { id: "second", label: "Second photographer", price: 12000 },
  { id: "drone", label: "Aerial / drone highlights", price: 8000 },
  { id: "album", label: "Fine-art album (20 spreads)", price: 18000 },
  { id: "film", label: "Same-day highlight film", price: 15000 },
] as const;

export function PackageBuilder() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const total = useMemo(() => {
    let t = BASE;
    addOns.forEach((a) => {
      if (selected.has(a.id)) t += a.price;
    });
    return t;
  }, [selected]);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const msg = `Hi, I used your package builder. Base + add-ons (approx ₹${total.toLocaleString("en-IN")}). Let's discuss.`;

  return (
    <section id="package" className="scroll-mt-24 border-y border-ink-200 bg-white px-4 py-24 dark:border-ink-800 dark:bg-ink-950 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Interactive
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900 dark:text-white sm:text-4xl">
            Build your shoot package
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            Toggle add-ons to estimate investment. Final quotes are always
            tailored on WhatsApp.
          </p>
        </div>
        <motion.div
          layout
          className="rounded-2xl border border-ink-200 p-6 dark:border-ink-800 dark:bg-ink-900"
        >
          <p className="text-sm text-ink-500 dark:text-ink-400">Starting from</p>
          <p className="font-display text-4xl text-ink-900 dark:text-white">
            ₹{BASE.toLocaleString("en-IN")}
            <span className="text-lg font-normal text-ink-500"> + GST</span>
          </p>
          <ul className="mt-8 space-y-3">
            {addOns.map((a) => (
              <li key={a.id}>
                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-ink-200 px-4 py-3 transition hover:border-accent dark:border-ink-700">
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selected.has(a.id)}
                      onChange={() => toggle(a.id)}
                      className="h-4 w-4 rounded border-ink-300 accent-accent"
                    />
                    <span className="text-sm font-medium text-ink-800 dark:text-ink-100">
                      {a.label}
                    </span>
                  </span>
                  <span className="text-sm text-ink-600 dark:text-ink-400">
                    +₹{a.price.toLocaleString("en-IN")}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center justify-between border-t border-ink-200 pt-6 dark:border-ink-700">
            <span className="text-sm font-medium text-ink-600 dark:text-ink-300">
              Indicative total
            </span>
            <span className="font-display text-2xl text-ink-900 dark:text-white">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>
          <a
            href={whatsappHref(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block w-full rounded-full bg-[#25D366] py-3 text-center text-sm font-semibold text-white transition hover:brightness-110"
          >
            Send this build on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
