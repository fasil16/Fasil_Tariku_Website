"use client";

import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { gsap } from "@/lib/gsap";

interface HardwareSplitSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel: string;
  caption?: string;
}

/**
 * Tactile before/after hardware reveal slider powered by GSAP `quickTo`.
 * Supports pointer drag, touch drag, and keyboard left/right arrow keys.
 */
export default function HardwareSplitSlider({
  beforeSrc,
  beforeAlt,
  beforeLabel,
  afterSrc,
  afterAlt,
  afterLabel,
  caption,
}: HardwareSplitSliderProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);
  const quickClipRef = useRef<((v: number) => void) | null>(null);
  const draggingRef = useRef(false);
  const [pct, setPct] = useState(50);

  useEffect(() => {
    const clip = clipRef.current;
    const handle = handleRef.current;
    if (!clip || !handle) return;

    const proxy = { v: 50 };
    const apply = (val: number) => {
      const clamped = Math.max(4, Math.min(96, val));
      clip.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      handle.style.left = `${clamped}%`;
    };
    apply(50);

    const tweenTo = gsap.quickTo(proxy, "v", {
      duration: 0.24,
      ease: "power3.out",
      onUpdate: () => apply(proxy.v),
    });

    quickClipRef.current = (target: number) => {
      const clamped = Math.max(4, Math.min(96, target));
      setPct(Math.round(clamped));
      tweenTo(clamped);
    };

    return () => {
      quickClipRef.current = null;
    };
  }, [beforeSrc, afterSrc]);

  const setFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    quickClipRef.current?.(ratio);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      quickClipRef.current?.(pct - 6);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      quickClipRef.current?.(pct + 6);
    }
  };

  return (
    <figure className="overflow-hidden rounded-2xl border border-hairline bg-card">
      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={pct}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden bg-obsidian cursor-ew-resize"
      >
        {/* Right / After base layer */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterSrc}
          alt={afterAlt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain object-center p-2"
        />

        {/* Left / Before clipped layer */}
        <div
          ref={clipRef}
          className="absolute inset-0 flex items-center justify-center bg-obsidian"
          style={{ clipPath: "inset(0 50% 0 0)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={beforeAlt}
            draggable={false}
            className="h-full w-full object-contain object-center p-2"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-snow backdrop-blur-xs">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-teal-bright/40 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-teal-bright backdrop-blur-xs">
          {afterLabel}
        </span>

        {/* Split divider handle */}
        <div
          ref={handleRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-teal-bright shadow-[0_0_12px_rgba(45,212,191,0.7)]"
          style={{ left: "50%" }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-teal-bright bg-obsidian/95 text-teal-bright shadow-xl">
            <MoveHorizontal className="h-4 w-4" />
          </span>
        </div>
      </div>

      {caption && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-card px-4 py-3 font-mono text-[10.5px] text-muted">
          <span>{caption}</span>
          <span className="tabular-nums text-teal">{pct}% / {100 - pct}%</span>
        </figcaption>
      )}
    </figure>
  );
}
