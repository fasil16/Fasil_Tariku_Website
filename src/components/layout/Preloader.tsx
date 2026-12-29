"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const WORDS = [
  { text: "Hello.", ethiopic: false },
  { text: "ሰላም.", ethiopic: true },
  { text: "Akkam.", ethiopic: false },
  { text: "Fasil Tariku", ethiopic: false },
];

const WORD_MS = 1000;

/**
 * Typographic entrance curtain (1.0s per greeting):
 * Hello. → ሰላም. → Akkam. → Fasil Tariku → sweep up.
 * Runs once per session. Returning visitors and reduced-motion users never see it
 * (the <head> script sets html[data-greeted] before first paint → CSS hides it).
 * Click / tap anywhere to skip instantly.
 */
export default function Preloader() {
  const pathname = usePathname();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const skipRoute =
    pathname?.startsWith("/cv") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/updates") ||
    pathname?.startsWith("/projects");

  useEffect(() => {
    if (skipRoute) return;
    if (index < WORDS.length - 1) {
      const t = window.setTimeout(() => setIndex((i) => i + 1), WORD_MS);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setDone(true), WORD_MS + 80);
    return () => window.clearTimeout(t);
  }, [index, skipRoute]);

  if (skipRoute) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-obsidian text-snow"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          onClick={() => setDone(true)}
          role="presentation"
          aria-hidden
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={WORDS[index].text}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`flex items-center gap-3 text-4xl font-medium tracking-tight md:text-6xl ${WORDS[index].ethiopic ? "font-ethiopic" : ""}`}
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal-bright" />
              {WORDS[index].text}
            </motion.p>
          </AnimatePresence>
          <span className="pointer-events-none absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.18em] text-mist/60">
            Click anywhere to skip
          </span>
          {/* Curved bottom edge that trails the curtain as it sweeps up */}
          <svg
            className="pointer-events-none absolute left-0 top-full h-[12vh] w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d="M0 0 L100 0 Q50 100 0 0 Z" fill="var(--color-obsidian)" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
