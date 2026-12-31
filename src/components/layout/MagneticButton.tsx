"use client";

import { useEffect, useRef, type ReactNode, type PointerEvent, type MouseEvent } from "react";
import { cn } from "@/lib/client-utils";
import { gsap, MOTION_EVENT, prefersReducedMotion } from "@/lib/gsap";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  className?: string;
  /** Pull strength (0–1). */
  strength?: number;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
  /** Background fill that wipes up on hover */
  fillClassName?: string;
}

/**
 * Snellenberg-style magnetic button powered by GSAP `quickTo`:
 * the shell drifts toward the cursor while the label shifts further for tactile
 * parallax, snapping home with an elastic settle on pointer leave.
 * Completely static on touch devices and when prefers-reduced-motion is active.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  className,
  strength = 0.35,
  external,
  download,
  ariaLabel,
  fillClassName = "bg-teal",
}: MagneticButtonProps) {
  const shellRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const quickRef = useRef<{
    sx: gsap.QuickToFunc;
    sy: gsap.QuickToFunc;
    lx: gsap.QuickToFunc;
    ly: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const label = labelRef.current;
    if (!shell || !label) return;

    let ctx: gsap.Context | null = null;
    const bind = () => {
      ctx?.revert();
      quickRef.current = null;
      if (prefersReducedMotion()) {
        gsap.set([shell, label], { x: 0, y: 0 });
        return;
      }
      ctx = gsap.context(() => {
        quickRef.current = {
          sx: gsap.quickTo(shell, "x", { duration: 0.65, ease: "power3.out" }),
          sy: gsap.quickTo(shell, "y", { duration: 0.65, ease: "power3.out" }),
          lx: gsap.quickTo(label, "x", { duration: 0.55, ease: "power3.out" }),
          ly: gsap.quickTo(label, "y", { duration: 0.55, ease: "power3.out" }),
        };
      }, shell);
    };

    bind();
    window.addEventListener(MOTION_EVENT, bind);
    return () => {
      window.removeEventListener(MOTION_EVENT, bind);
      quickRef.current = null;
      ctx?.revert();
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion() || !shellRef.current) return;
    const q = quickRef.current;
    if (!q) return;
    const r = shellRef.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    q.sx(dx * strength);
    q.sy(dy * strength);
    q.lx(dx * strength * 0.45);
    q.ly(dy * strength * 0.45);
  };

  const onLeave = () => {
    const shell = shellRef.current;
    const label = labelRef.current;
    if (!shell || !label || prefersReducedMotion()) return;
    gsap.to(shell, { x: 0, y: 0, duration: 0.85, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
    gsap.to(label, { x: 0, y: 0, duration: 0.75, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
  };

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute left-1/2 top-full aspect-square w-[160%] -translate-x-1/2 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[78%]",
          fillClassName,
        )}
      />
      <span ref={labelRef} className="relative z-10 inline-flex items-center gap-2 will-change-transform">
        {children}
      </span>
    </>
  );

  const shared = {
    ref: shellRef as never,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    "aria-label": ariaLabel,
    className: cn(
      "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full will-change-transform",
      className,
    ),
  };

  if (href) {
    return (
      <a
        {...shared}
        href={href}
        onClick={onClick}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <button {...shared} type="button" onClick={onClick}>
      {inner}
    </button>
  );
}
