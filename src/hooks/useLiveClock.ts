"use client";

import { useSyncExternalStore } from "react";

function subscribeSecond(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getFormatter(timeZone: string, withSeconds: boolean) {
  const key = `${timeZone}-${withSeconds}`;
  let f = formatterCache.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: withSeconds ? "2-digit" : undefined,
      hour12: false,
    });
    formatterCache.set(key, f);
  }
  return f;
}

/** Live wall-clock for a given IANA timezone. Hydration-safe (renders a placeholder on the server). */
export function useLiveClock(timeZone = "Africa/Addis_Ababa", withSeconds = true) {
  return useSyncExternalStore(
    subscribeSecond,
    () => getFormatter(timeZone, withSeconds).format(new Date()),
    () => (withSeconds ? "--:--:--" : "--:--"),
  );
}
