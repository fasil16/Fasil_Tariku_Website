"use client";

import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useStudio } from "@/components/providers/StudioProvider";
import MagneticButton from "@/components/layout/MagneticButton";
import { playDetent } from "@/lib/soundEngine";

interface ProjectFloatingPillProps {
  nextSlug: string;
  nextLabel: string;
}

/**
 * Context-aware floating obsidian pill for `/projects/[slug]` case studies:
 * circular SVG scroll-progress ring, back-to-index link, ⌘K trigger, and Next Project link.
 */
export default function ProjectFloatingPill({ nextSlug, nextLabel }: ProjectFloatingPillProps) {
  const { setCommandOpen } = useStudio();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 11;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - progress);

  return (
    <nav
      aria-label="Case study quick navigation"
      className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-snow/15 bg-obsidian/94 p-1.5 text-snow shadow-2xl backdrop-blur-md print:hidden"
    >
      {/* Circular scroll-progress ring */}
      <span
        aria-hidden
        className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-elevated"
      >
        <svg viewBox="0 0 28 28" className="h-7 w-7 -rotate-90">
          <circle cx="14" cy="14" r={radius} stroke="rgba(148,163,184,0.22)" strokeWidth="2.5" fill="none" />
          <circle
            cx="14"
            cy="14"
            r={radius}
            stroke="#2DD4BF"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="absolute font-mono text-[7px] tabular-nums text-snow/80">
          {Math.round(progress * 100)}
        </span>
      </span>

      <Link
        href="/#engineering-projects"
        onClick={() => playDetent()}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-snow/90 transition-colors hover:bg-elevated hover:text-teal-bright"
      >
        <ArrowLeft className="h-3 w-3" />
        Index
      </Link>

      <button
        type="button"
        onClick={() => {
          playDetent();
          setCommandOpen(true);
        }}
        aria-label="Open command palette"
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-elevated text-mist transition-colors hover:text-teal-bright"
      >
        <Search className="h-3.5 w-3.5" />
      </button>

      <MagneticButton
        href={`/projects/${nextSlug}`}
        showFill={false}
        strength={0.22}
        className="whitespace-nowrap bg-teal px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-obsidian transition-colors hover:bg-teal-bright"
      >
        <span className="hidden max-w-[140px] truncate sm:inline">{nextLabel}</span>
        <span className="sm:hidden">Next</span>
        <ArrowRight className="h-3 w-3" />
      </MagneticButton>
    </nav>
  );
}
