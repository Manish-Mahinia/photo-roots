"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { whatsappHref } from "@/lib/site";

export function GrowthStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border-y border-accent/40 bg-gradient-to-r from-accent/15 via-ink-50 to-accent/15 px-4 py-4 dark:from-accent/10 dark:via-ink-900 dark:to-accent/10 sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm font-medium text-ink-800 dark:text-ink-100">
          <span className="text-accent">Wedding season</span> — 10% off full-day
          packages booked this month. Refer a friend: both get an album credit.
        </p>
        <Link
          href={whatsappHref("Hi, I'd like the seasonal offer + referral details.")}
          className="shrink-0 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-ink-950"
        >
          Claim offer
        </Link>
      </div>
    </motion.div>
  );
}
