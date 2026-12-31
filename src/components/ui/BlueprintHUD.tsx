"use client";

import { useEffect, useState } from "react";
import { useStudio } from "@/components/providers/StudioProvider";

/**
 * Global CAD Blueprint / X-Ray overlay shown ONLY when Blueprint Mode (`Shift+B`) is active.
 * Renders a crisp 1px drafting grid + bottom-left live coordinate telemetry chip.
 */
export default function BlueprintHUD() {
  const { blueprintMode, toggleBlueprintMode } = useStudio();
  const [metrics, setMetrics] = useState({ w: 0, h: 0, y: 0 });

  useEffect(() => {
    if (!blueprintMode) return;
    const sync = () =>
      setMetrics({
        w: window.innerWidth,
        h: window.innerHeight,
        y: Math.round(window.scrollY),
      });
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [blueprintMode]);

  if (!blueprintMode) return null;

  return (
    <>
      {/* Subtle 1px CAD drafting grid across viewport */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[45] print:hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(13,148,136,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,148,136,0.09) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Corner registration crosshairs */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-3 top-3 z-[46] h-5 w-5 border-l border-t border-teal/70 print:hidden"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed right-3 top-3 z-[46] h-5 w-5 border-r border-t border-teal/70 print:hidden"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-3 right-3 z-[46] h-5 w-5 border-b border-r border-teal/70 print:hidden"
      />

      {/* Live coordinate telemetry pill */}
      <button
        type="button"
        onClick={toggleBlueprintMode}
        title="Exit CAD Blueprint Mode (Shift+B)"
        className="fixed bottom-4 left-4 z-[65] inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-teal-bright/50 bg-obsidian/92 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-snow shadow-xl backdrop-blur-sm transition-colors hover:border-amber print:hidden"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-bright" />
        <span className="text-teal-bright">CAD X-RAY</span>
        <span className="hidden text-line-dark sm:inline">|</span>
        <span className="hidden tabular-nums text-mist sm:inline">
          VP {metrics.w}×{metrics.h}
        </span>
        <span className="text-line-dark">|</span>
        <span className="tabular-nums text-snow/90">Y {metrics.y}px</span>
        <span className="rounded border border-line-dark px-1.5 py-0.5 text-[8.5px] text-mist">
          Shift+B
        </span>
      </button>
    </>
  );
}
