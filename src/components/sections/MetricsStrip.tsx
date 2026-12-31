"use client";

import NumberFlow from "@number-flow/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { metrics } from "@/data/portfolio";
import { evidenceById, type EvidenceItem } from "@/data/evidence";
import { cn } from "@/lib/client-utils";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import { playDetent } from "@/lib/soundEngine";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";

const KPI_EVIDENCE_IDS = ["kpi-oxygen", "kpi-ppe", "kpi-bruh", "kpi-msc"] as const;

function AnimatedKpiValue({ index, active, fallback }: { index: number; active: boolean; fallback: string }) {
  if (index === 0) {
    return (
      <span className="inline-flex flex-wrap items-baseline gap-x-1.5 tabular-nums">
        <NumberFlow value={active ? 10 : 0} />
        <span>LPM /</span>
        <NumberFlow value={active ? 90 : 0} />
        <span>±3%</span>
      </span>
    );
  }
  if (index === 1) {
    return (
      <span className="inline-flex items-baseline tabular-nums">
        <NumberFlow value={active ? 2000 : 0} />
        <span>+</span>
      </span>
    );
  }
  if (index === 2) {
    return (
      <span className="inline-flex items-baseline gap-x-1 tabular-nums">
        <span>$</span>
        <NumberFlow value={active ? 5000 : 0} />
        <span className="text-xl sm:text-2xl">USD</span>
      </span>
    );
  }
  if (index === 3) {
    return (
      <span className="inline-flex items-baseline gap-x-1.5 tabular-nums">
        <NumberFlow
          value={active ? 3.93 : 0}
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        />
        <span className="text-muted">/ 4.00</span>
      </span>
    );
  }
  return <span>{fallback}</span>;
}

/** High-contrast clickable monospaced proof & impact KPI strip with rolling digits. */
export default function MetricsStrip() {
  const [selected, setSelected] = useState<EvidenceItem | null>(null);
  const [counted, setCounted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCounted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key impact metrics"
      className="border-b border-hairline bg-card text-ink"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {metrics.map((m, i) => {
          const evId = KPI_EVIDENCE_IDS[i];
          const hasEvidence = Boolean(evId && evidenceById[evId]);
          const isDocOrMedia =
            hasEvidence && evidenceById[evId].status !== "verified-summary";

          return (
            <button
              key={m.value}
              type="button"
              data-reveal
              data-reveal-delay={i * 0.05}
              onClick={() => {
                if (hasEvidence) {
                  playDetent();
                  setSelected(evidenceById[evId]);
                }
              }}
              className={cn(
                "group relative flex w-full cursor-pointer flex-col justify-between gap-5 px-5 py-9 text-left transition-colors hover:bg-paper/70 sm:px-8 sm:py-11",
                i % 2 === 1 && "sm:border-l sm:border-hairline lg:border-l-0",
                i >= 2 && "sm:border-t sm:border-hairline lg:border-t-0",
              )}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>KPI · 0{i + 1}</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[9px] text-teal opacity-80 transition-opacity group-hover:opacity-100">
                    {isDocOrMedia ? "Proof" : "Details"}
                  </span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125",
                      m.highlight ? "bg-amber" : "bg-teal",
                    )}
                  />
                </span>
              </div>

              <div>
                <p className="font-mono text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-teal sm:text-3xl">
                  <AnimatedKpiValue index={i} active={counted} fallback={m.value} />
                </p>
                <div className="mt-2.5 flex items-end justify-between gap-2">
                  <p className="text-xs leading-relaxed text-muted sm:text-[13px]">{m.label}</p>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-teal opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <EvidenceDrawer item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
