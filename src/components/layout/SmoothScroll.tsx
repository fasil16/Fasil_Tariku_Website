"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Global MotionConfig (honors prefers-reduced-motion for Framer Motion drawers/modals)
 * plus Lenis inertial smooth scrolling synchronized directly to GSAP's ticker
 * and ScrollTrigger updates for rock-solid 60fps choreography.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef | null>(null);
  const [lenisEnabled, setLenisEnabled] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLenisEnabled(!mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    let cleanupLenis: (() => void) | undefined;
    let rafCheck = 0;

    const bindScrollTrigger = () => {
      const lenis = lenisRef.current?.lenis;
      if (!lenis) {
        rafCheck = window.requestAnimationFrame(bindScrollTrigger);
        return;
      }
      lenis.on("scroll", ScrollTrigger.update);
      cleanupLenis = () => {
        lenis.off("scroll", ScrollTrigger.update);
      };
      ScrollTrigger.refresh();
    };
    bindScrollTrigger();

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });
    document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => {
      if (rafCheck) window.cancelAnimationFrame(rafCheck);
      cleanupLenis?.();
      gsap.ticker.remove(update);
      window.removeEventListener("resize", onResize);
    };
  }, [lenisEnabled]);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        ref={lenisRef}
        autoRaf={false}
        options={{ lerp: 0.085, wheelMultiplier: 1, smoothWheel: lenisEnabled }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
