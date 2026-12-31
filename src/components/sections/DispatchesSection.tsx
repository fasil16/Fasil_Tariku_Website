"use client";

import { ArrowRight, Radio } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Dispatch } from "@/lib/dispatches";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import MagneticButton from "@/components/layout/MagneticButton";
import DispatchCard from "@/components/ui/DispatchCard";

interface DispatchesSectionProps {
  items: Dispatch[];
}

/**
 * Homepage Lab Dispatches (`#updates`) section showcasing the latest 3 published updates.
 */
export default function DispatchesSection({ items }: DispatchesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    return () => ctx.revert();
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section
      id="updates"
      ref={sectionRef}
      aria-labelledby="updates-heading"
      className="bg-paper pb-20 pt-4 text-ink sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="micro flex items-center gap-2 text-teal">
              <Radio className="h-3.5 w-3.5 text-amber" />
              Lab Dispatches · Live Field Notes
            </p>
            <h2
              id="updates-heading"
              className="display-tight mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold text-ink"
            >
              Latest Updates &amp; News
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              SiT lab milestones, awards, and field notes from Addis Ababa.
            </p>
          </div>

          <MagneticButton
            href="/updates"
            strength={0.28}
            fillClassName="bg-teal"
            className="self-start border border-hairline bg-card px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-white sm:self-auto"
          >
            View All Updates
            <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <div
          className={
            items.length === 1
              ? "mt-10 grid grid-cols-1 gap-6"
              : items.length === 2
                ? "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
                : "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          {items.map((item, idx) => (
            <div key={item.id} data-reveal data-reveal-delay={idx * 0.05} className="h-full">
              <DispatchCard dispatch={item} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
