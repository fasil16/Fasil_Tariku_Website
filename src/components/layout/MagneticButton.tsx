"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode, type PointerEvent, type MouseEvent } from "react";
import { cn } from "@/lib/client-utils";
import { gsap, MOTION_EVENT, prefersReducedMotion } from "@/lib/gsap";
import { playDetent } from "@/lib/soundEngine";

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
  title?: string;
  ariaPressed?: boolean;
  role?: string;
  ariaSelected?: boolean;
  /** Render the sweeping circular hover fill (disable for clean bordered/icon pills). */
  showFill?: boolean;
  /** Background fill that wipes up on hover */
  fillClassName?: string;
}

/**
 * Snellenberg-style magnetic button powered by standard `gsap.to(..., { overwrite: "auto" })`.
 * Supports buttons, anchors, external links, and internal Next.js `<Link>` routes,
 * with unlimited consecutive hover cycles, scroll-safe bounding rects, and clean resets.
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
  title,
  ariaPressed,
  role,
  ariaSelected,
  showFill = true,
  fillClassName = "bg-teal",
}: MagneticButtonProps) {
  const shellRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const label = labelRef.current;
    if (!shell || !label) return;

    const handleMotionChange = () => {
      if (prefersReducedMotion()) {
        gsap.killTweensOf([shell, label]);
        gsap.set([shell, label], { x: 0, y: 0 });
      }
    };

    window.addEventListener(MOTION_EVENT, handleMotionChange);
    return () => {
      window.removeEventListener(MOTION_EVENT, handleMotionChange);
      gsap.killTweensOf([shell, label]);
      gsap.set([shell, label], { x: 0, y: 0 });
    };
  }, []);

  const resetPosition = () => {
    const shell = shellRef.current;
    const label = labelRef.current;
    if (!shell || !label) return;
    if (prefersReducedMotion()) {
      gsap.set([shell, label], { x: 0, y: 0 });
      return;
    }
    gsap.to(shell, {
      x: 0,
      y: 0,
      duration: 0.85,
      ease: "elastic.out(1, 0.35)",
      overwrite: "auto",
    });
    gsap.to(label, {
      x: 0,
      y: 0,
      duration: 0.75,
      ease: "elastic.out(1, 0.35)",
      overwrite: "auto",
    });
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const shell = shellRef.current;
    const label = labelRef.current;
    if (!shell || !label) return;

    const r = shell.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);

    gsap.to(shell, {
      x: dx * strength,
      y: dy * strength,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to(label, {
      x: dx * strength * 0.45,
      y: dy * strength * 0.45,
      duration: 0.38,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    playDetent();
    onClick?.(e);
  };

  const inner = (
    <>
      {showFill && (
        <span
          aria-hidden
          className={cn(
            "absolute left-1/2 top-full aspect-square w-[160%] -translate-x-1/2 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[78%]",
            fillClassName,
          )}
        />
      )}
      <span
        ref={labelRef}
        className="relative z-10 inline-flex items-center gap-2 will-change-transform"
      >
        {children}
      </span>
    </>
  );

  const shared = {
    ref: shellRef as never,
    onPointerMove: onMove,
    onPointerLeave: resetPosition,
    onPointerCancel: resetPosition,
    onBlur: resetPosition,
    "aria-label": ariaLabel,
    "aria-pressed": ariaPressed,
    role,
    "aria-selected": ariaSelected,
    title,
    className: cn(
      "group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full will-change-transform",
      className,
    ),
  };

  if (href) {
    if (href.startsWith("/") && !external && !download) {
      return (
        <Link {...shared} href={href} onClick={handleClick}>
          {inner}
        </Link>
      );
    }
    return (
      <a
        {...shared}
        href={href}
        onClick={handleClick}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <button {...shared} type="button" onClick={handleClick}>
      {inner}
    </button>
  );
}
