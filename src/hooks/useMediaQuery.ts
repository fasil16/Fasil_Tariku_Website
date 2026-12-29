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
 * Small initial hero settle delay. Kept short so skipping or finishing the
 * entrance curtain immediately reveals a crisp, composed Hero.
 */
export function useIntroDelay() {
  return useSyncExternalStore(
    noopSubscribe,
    () => 0.1,
    () => 0.1,
  );
}
