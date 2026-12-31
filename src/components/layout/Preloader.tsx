"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CURTAIN_EXIT_EVENT, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

const WORDS = [
  { text: "Hello.", ethiopic: false },
  { text: "ሰላም.", ethiopic: true },
  { text: "Akkam.", ethiopic: false },
  { text: "Fasil Tariku", ethiopic: false },
];

/**
 * Ultra-crisp session-once GSAP entrance curtain (<1.2s word sequence):
 * Hello. → ሰላም. → Akkam. → Fasil Tariku → elastic concave curve sweep upward.
 * Never gets stuck: uses a hard 2400ms failsafe and unmounts immediately on skip/reduced/sub-route.
 */
export default function Preloader() {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const wordRef = useRef<HTMLParagraphElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const exitingRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [done, setDone] = useState(false);

  const skipRoute =
    pathname?.startsWith("/cv") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/updates") ||
    pathname?.startsWith("/projects");

  const runExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    tlRef.current?.kill();

    // Notify Hero so masked headline entrance syncs cleanly with curtain exit
    window.dispatchEvent(new Event(CURTAIN_EXIT_EVENT));

    const curtain = curtainRef.current;
    const curve = pathRef.current;
    if (!curtain || prefersReducedMotion()) {
      document.documentElement.dataset.greeted = "1";
      setDone(true);
      ScrollTrigger.refresh();
      return;
    }

    const exitTl = gsap.timeline({
      onComplete: () => {
        document.documentElement.dataset.greeted = "1";
        setDone(true);
        ScrollTrigger.refresh();
      },
    });
    exitTl.to(curtain, { yPercent: -100, duration: 0.72, ease: "power4.inOut" }, 0);
    if (curve) {
      exitTl.to(
        curve,
        { attr: { d: "M0 0 L100 0 Q50 0 0 0 Z" }, duration: 0.72, ease: "power4.inOut" },
        0,
      );
    }
  }, []);

  useEffect(() => {
    if (skipRoute || done) return;

    // Never leave the fixed overlay mounted if already greeted or motion is reduced
    if (document.documentElement.dataset.greeted === "1" || prefersReducedMotion()) {
      document.documentElement.dataset.greeted = "1";
      const raf = window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event(CURTAIN_EXIT_EVENT));
        setDone(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const curtain = curtainRef.current;
    const wordEl = wordRef.current;
    const textEl = textRef.current;
    if (!curtain || !wordEl || !textEl) {
      const raf = window.requestAnimationFrame(() => {
        document.documentElement.dataset.greeted = "1";
        window.dispatchEvent(new Event(CURTAIN_EXIT_EVENT));
        setDone(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    // Hard failsafe ensures the curtain can never block the viewport
    const failsafe = window.setTimeout(() => {
      runExit();
    }, 2400);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: runExit });
      tlRef.current = tl;

      WORDS.forEach((word, idx) => {
        tl.call(() => {
          textEl.textContent = word.text;
          wordEl.classList.toggle("font-ethiopic", word.ethiopic);
        });
        if (idx === 0) {
          tl.fromTo(
            wordEl,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" },
          );
          tl.to({}, { duration: 0.16 });
        } else if (idx === WORDS.length - 1) {
          tl.fromTo(
            wordEl,
            { opacity: 0.2, y: 10 },
            { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
          );
          tl.to({}, { duration: 0.22 });
        } else {
          tl.fromTo(
            wordEl,
            { opacity: 0.2, y: 10 },
            { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" },
          );
          tl.to({}, { duration: 0.14 });
        }
      });
    }, curtain);

    return () => {
      window.clearTimeout(failsafe);
      tlRef.current?.kill();
      ctx.revert();
    };
  }, [skipRoute, done, runExit]);

  if (skipRoute || done) return null;

  return (
    <div
      ref={curtainRef}
      className="preloader fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-obsidian text-snow will-change-transform"
      onClick={runExit}
      role="presentation"
      aria-hidden
    >
      <p
        ref={wordRef}
        className="flex items-center gap-3 text-4xl font-medium tracking-tight md:text-6xl"
      >
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal-bright" />
        <span ref={textRef}>{WORDS[0].text}</span>
      </p>
      <span className="pointer-events-none absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.18em] text-mist/60">
        Click anywhere to skip
      </span>
      <svg
        className="pointer-events-none absolute left-0 top-full h-[12vh] w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path ref={pathRef} d="M0 0 L100 0 Q50 100 0 0 Z" fill="var(--color-obsidian)" />
      </svg>
    </div>
  );
}
