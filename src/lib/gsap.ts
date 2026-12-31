"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
}

export { gsap, ScrollTrigger, SplitText, Flip };

export const MOTION_STORAGE_KEY = "ftw-motion";
export const MOTION_EVENT = "ftw:motion-change";
export const CURTAIN_EXIT_EVENT = "ftw:curtain-exit";

/**
 * Checks the user's explicit in-site motion preference (`html[data-motion="reduced"]`).
 * Motion is ON by default so users with OS "Animation effects: off" (common on Windows)
 * still experience the full animated portfolio unless they toggle Reduced Motion in the menu.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return document.documentElement.dataset.motion === "reduced";
}

/** Toggle site-wide motion preference and notify listening components. */
export function setReducedMotionPreference(reduced: boolean): void {
  if (typeof window === "undefined") return;
  if (reduced) {
    document.documentElement.dataset.motion = "reduced";
  } else {
    delete document.documentElement.dataset.motion;
  }
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, reduced ? "reduced" : "full");
  } catch {
    // Ignore storage errors in private browsing
  }
  window.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: { reduced } }));
  ScrollTrigger.refresh();
}

/**
 * Bold, unmistakably visible scroll-safe reveal helper designed for `gsap.context()`.
 * Starts elements at `opacity: 0.18, y: 44, scale: 0.98` so motion is crisp and unmistakable
 * while never leaving content permanently invisible on fast scrolls or tall blocks.
 * Also adds a gentle zoom-settle (`scale: 1.07 → 1`) on any `[data-reveal-img]` media inside `root`.
 */
export function setupScrollReveals(
  root: HTMLElement,
  selector = "[data-reveal]",
  options?: { stagger?: number; y?: number; duration?: number },
): void {
  if (prefersReducedMotion()) return;

  const targets = gsap.utils.toArray<HTMLElement>(selector, root);
  const y = options?.y ?? 44;
  const duration = options?.duration ?? 0.82;

  targets.forEach((el) => {
    const delay = Number(el.dataset.revealDelay ?? 0) || 0;
    gsap.fromTo(
      el,
      { opacity: 0.18, y, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
          fastScrollEnd: true,
        },
      },
    );
  });

  const images = gsap.utils.toArray<HTMLElement>("[data-reveal-img]", root);
  images.forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.07 },
      {
        scale: 1,
        duration: 1.05,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: img,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
      },
    );
  });
}
