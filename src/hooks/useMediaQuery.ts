"use client";

import { useSyncExternalStore } from "react";

/** Subscribe to a CSS media query. Returns `serverFallback` during SSR. */
export function useMediaQuery(query: string, serverFallback = false) {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}

/** True on desktop-class devices with a precise, hover-capable pointer. */
export function useCanHover() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

const noopSubscribe = () => () => {};

/**
 * Seconds to delay hero entrance animations so they play after the preloader curtain.
 * Returns 0 for returning visitors / reduced-motion users (curtain skipped).
 */
export function useIntroDelay() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (document.documentElement.dataset.greeted ? 0.1 : 1.05),
    () => 0.1,
  );
}
