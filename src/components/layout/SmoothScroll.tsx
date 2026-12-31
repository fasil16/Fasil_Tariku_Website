"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, MOTION_EVENT, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

/**
 * Global MotionConfig (synced to the site's explicit `data-motion` toggle),
 * Lenis inertial smooth scrolling driven by GSAP's ticker, and a live 2px
 * MedTech Teal scroll-progress rail along the top edge of the viewport.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [motionReduced, setMotionReduced] = useState(false);

  useEffect(() => {
    const sync = () => setMotionReduced(prefersReducedMotion());
    const raf = window.requestAnimationFrame(sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener(MOTION_EVENT, sync);
    };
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

    // Live 2px teal scroll-progress rail scrubbed across the entire page
    const bar = progressBarRef.current;
    let barTween: gsap.core.Tween | undefined;
    if (bar) {
      if (motionReduced) {
        gsap.set(bar, { scaleX: 0 });
      } else {
        barTween = gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
            },
          },
        );
      }
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });
    document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => {
      if (rafCheck) window.cancelAnimationFrame(rafCheck);
      barTween?.scrollTrigger?.kill();
      barTween?.kill();
      cleanupLenis?.();
      gsap.ticker.remove(update);
      window.removeEventListener("resize", onResize);
    };
  }, [motionReduced]);

  return (
    <MotionConfig reducedMotion={motionReduced ? "always" : "never"}>
      {/* Live 2px MedTech Teal scroll-progress rail */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] print:hidden"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-teal"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <ReactLenis
        root
        ref={lenisRef}
        autoRaf={false}
        options={{ lerp: 0.085, wheelMultiplier: 1, smoothWheel: !motionReduced }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
