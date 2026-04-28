"use client";

import { FormEvent, useState } from "react";
import { whatsappHref } from "@/lib/site";

export function QuickContact() {
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `Hi, I'm ${name || "—"}. Event: ${eventType || "—"}. Date: ${date || "TBD"}. I'd like to book a shoot.`;
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="scroll-mt-24 px-4 pb-32 pt-8 sm:px-8">
      <div className="mx-auto max-w-xl rounded-3xl border border-ink-200 bg-white p-8 shadow-lg dark:border-ink-800 dark:bg-ink-900">
        <h2 className="font-display text-2xl text-ink-900 dark:text-white">
          Quick book
        </h2>
        <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
          We&apos;ll open WhatsApp with your details pre-filled.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="name" className="text-xs font-semibold uppercase text-ink-500">
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 dark:border-ink-700 dark:bg-ink-950 dark:text-white"
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="event" className="text-xs font-semibold uppercase text-ink-500">
              Event type
            </label>
            <input
              id="event"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              placeholder="Wedding / pre-wedding / …"
              className="mt-1 w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 dark:border-ink-700 dark:bg-ink-950 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="date" className="text-xs font-semibold uppercase text-ink-500">
              Preferred date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 dark:border-ink-700 dark:bg-ink-950 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-ink-900 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink-950"
          >
            Continue on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
