"use client";

import { motion } from "framer-motion";
import { whatsappHref, WHATSAPP_PREFILL } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappHref(WHATSAPP_PREFILL)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 ring-2 ring-white/30 dark:ring-ink-900/50 sm:bottom-8 sm:right-6 sm:h-16 sm:w-16"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 sm:h-9 sm:w-9"
        fill="currentColor"
        aria-hidden
      >
        <path d="M16.003 3c-6.5 0-11.8 5.3-11.8 11.8 0 2.1.5 4.1 1.5 5.9L3 29l8.5-2.2c1.7.9 3.6 1.4 5.5 1.4h.01c6.5 0 11.8-5.3 11.8-11.8C28.8 8.3 23.5 3 16 3zm0 21.4h-.01c-1.8 0-3.5-.5-5-1.4l-.36-.21-5.5 1.4 1.5-5.3-.23-.38a9.7 9.7 0 01-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 5.4 0 9.8 4.4 9.8 9.8s-4.4 9.8-9.8 9.8zm5.6-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.2-.2.3-.2.4-.4.1-.2.1-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.6-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 1.9 2.9 4.6 4.1.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z" />
      </svg>
    </motion.a>
  );
}
