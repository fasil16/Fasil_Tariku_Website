"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Check user's reduced-motion preference safely on the client. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll-safe reveal helper designed to be called inside a `gsap.context()`.
 * Starts elements at a readable `opacity: 0.9` so fast scrolls, tall mobile
 * blocks, or interrupted transitions never leave content stuck invisible.
 */
export function setupScrollReveals(
  root: HTMLElement,
  selector = "[data-reveal]",
  options?: { stagger?: number; y?: number; duration?: number },
): void {
  if (prefersReducedMotion()) return;
  const targets = gsap.utils.toArray<HTMLElement>(selector, root);
  if (!targets.length) return;

  const y = options?.y ?? 18;
  const duration = options?.duration ?? 0.68;

  targets.forEach((el) => {
    const delay = Number(el.dataset.revealDelay ?? 0) || 0;
    gsap.fromTo(
      el,
      { opacity: 0.9, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
      },
    );
  });
}
