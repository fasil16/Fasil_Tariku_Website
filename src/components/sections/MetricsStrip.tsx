"use client";

import { motion } from "framer-motion";
import { metrics } from "@/data/portfolio";
import { cn } from "@/lib/client-utils";

/** High-contrast monospaced proof & impact KPI strip. */
export default function MetricsStrip() {
  return (
    <section
      aria-label="Key impact metrics"
      className="border-b border-hairline bg-card text-ink"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {metrics.map((m, i) => (
          <motion.div
            key={m.value}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "group relative flex flex-col justify-between gap-4 px-5 py-8 transition-colors hover:bg-paper/70 sm:px-8 sm:py-10",
              // 2-col borders on tablet
              i % 2 === 1 && "sm:border-l sm:border-hairline lg:border-l-0",
              i >= 2 && "sm:border-t sm:border-hairline lg:border-t-0",
            )}
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span>KPI · 0{i + 1}</span>
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125",
                  m.highlight ? "bg-amber" : "bg-teal",
                )}
              />
            </div>

            <div>
              <p
                className={cn(
                  "font-mono text-2xl font-semibold tracking-tight sm:text-3xl",
                  m.highlight ? "text-ink" : "text-ink",
                )}
              >
                {m.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">{m.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
