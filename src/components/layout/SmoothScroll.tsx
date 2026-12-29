"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Global MotionConfig (honors prefers-reduced-motion without SSR hydration mismatches)
 * plus Lenis inertial smooth scrolling (disabled post-mount when reduced motion is active).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenisEnabled, setLenisEnabled] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLenisEnabled(!mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 1, smoothWheel: lenisEnabled }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

