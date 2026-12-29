"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type ReactNode, type PointerEvent, type MouseEvent } from "react";
import { cn } from "@/lib/client-utils";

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
 * Snellenberg-style magnetic button: the shell drifts toward the cursor while the
 * label drifts further, giving a tactile parallax. A circular fill wipes up on hover.
 * Fully static for touch and reduced-motion users.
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
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });
  const lx = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const ly = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
    lx.set(dx * strength * 0.45);
    ly.set(dy * strength * 0.45);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
    lx.set(0);
    ly.set(0);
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
      <motion.span style={{ x: lx, y: ly }} className="relative z-10 inline-flex items-center gap-2">
        {children}
      </motion.span>
    </>
  );

  const shared = {
    ref: ref as never,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    style: { x: sx, y: sy },
    "aria-label": ariaLabel,
    className: cn(
      "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full will-change-transform",
      className,
    ),
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        onClick={onClick}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type="button" onClick={onClick}>
      {inner}
    </motion.button>
  );
}
