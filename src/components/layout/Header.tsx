"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { whatsappHref } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#video", label: "Films" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Journal" },
];

export function Header() {
  const { theme, toggle } = useTheme();

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-ink-200/60 bg-ink-50/80 backdrop-blur-md dark:border-ink-800/60 dark:bg-ink-950/80"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-medium tracking-tight text-ink-900 dark:text-ink-50"
        >
          PhotoRoots
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-600 transition hover:text-ink-900 dark:text-ink-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-accent hover:text-ink-900 dark:border-ink-700 dark:text-ink-200 dark:hover:border-accent dark:hover:text-white"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 sm:inline-flex"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </motion.header>
  );
}
