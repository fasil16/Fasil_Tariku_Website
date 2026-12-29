"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/client-utils";

interface Props {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "footer";
  /** Spotlight radius in px */
  size?: number;
}

/**
 * Brittany-Chiang-style radial cursor spotlight for dark surfaces.
 * Writes CSS variables directly to the DOM (no React re-renders) and is
 * only visible on hover-capable devices.
 */
export default function CursorSpotlight({ children, className, id, as = "section", size = 620 }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const frame = useRef<number | null>(null);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${clientY - rect.top}px`);
      el.style.setProperty("--spot-o", "1");
    });
  };

  const onPointerLeave = () => {
    ref.current?.style.setProperty("--spot-o", "0");
  };

  const Tag = as;

  return (
    <Tag
      id={id}
      ref={ref as never}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("relative isolate", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden transition-opacity duration-500 hover-device:block"
        style={{
          opacity: "var(--spot-o, 0)",
          background: `radial-gradient(${size}px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(45, 212, 191, 0.075), transparent 72%)`,
        }}
      />
      {children}
    </Tag>
  );
}
