import Link from "next/link";
import { SITE, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50 px-4 py-16 dark:border-ink-800 dark:bg-ink-950 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-xl text-ink-900 dark:text-white">{SITE.name}</p>
          <p className="mt-2 max-w-xs text-sm text-ink-600 dark:text-ink-400">
            {SITE.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-10 text-sm">
          <div>
            <p className="font-semibold text-ink-900 dark:text-white">Explore</p>
            <ul className="mt-3 space-y-2 text-ink-600 dark:text-ink-400">
              <li>
                <Link href="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link href="/blog">Journal</Link>
              </li>
              <li>
                <Link href="/#services">Services</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink-900 dark:text-white">Contact</p>
            <ul className="mt-3 space-y-2 text-ink-600 dark:text-ink-400">
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${SITE.instagramHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-center text-xs text-ink-500">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </p>
    </footer>
  );
}
