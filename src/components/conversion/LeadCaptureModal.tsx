"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { whatsappHref } from "@/lib/site";

type Reason = "timer" | "exit";

export function LeadCaptureModal() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<Reason | null>(null);
  const [dismissed, setDismissed] = useState(false);

  const show = useCallback((r: Reason) => {
    if (dismissed) return;
    setReason(r);
    setOpen(true);
  }, [dismissed]);

  useEffect(() => {
    const t = window.setTimeout(() => show("timer"), 10_000);
    return () => window.clearTimeout(t);
  }, [show]);

  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) show("exit");
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, [show]);

  const wa = whatsappHref(
    "Hi, I'd like the best quote for my shoot (came from your site).",
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close dialog backdrop"
            onClick={() => {
              setOpen(false);
              setDismissed(true);
            }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-ink-200 bg-ink-50 p-6 shadow-2xl dark:border-ink-800 dark:bg-ink-900"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-accent">
              {reason === "exit" ? "Before you go" : "Limited consult"}
            </p>
            <h2 id="lead-title" className="mt-2 font-display text-2xl text-ink-900 dark:text-white">
              Get the best quote for your shoot
            </h2>
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
              Tell us your date and event type on WhatsApp — we reply within hours.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                onClick={() => setDismissed(true)}
              >
                WhatsApp quote
              </a>
              <button
                type="button"
                className="rounded-full border border-ink-300 px-4 py-3 text-sm font-medium text-ink-800 dark:border-ink-600 dark:text-ink-100"
                onClick={() => {
                  setOpen(false);
                  setDismissed(true);
                }}
              >
                Not now
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
