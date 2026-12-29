"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";

/** Clean 4-column architectural grid on light surface showcasing Fasil's multidisciplinary stack. */
export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="border-b border-hairline bg-paper py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="micro text-teal">Capabilities &amp; Tools</p>
            <h2
              id="toolkit-heading"
              className="display-tight mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold text-ink"
            >
              Multidisciplinary Toolkit
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Mechanical engineering, digital fabrication, visual communication and venture building
            under one roof.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col p-6 sm:p-7 ${
                idx % 2 === 1 ? "sm:border-l sm:border-hairline lg:border-l-0" : ""
              } ${idx >= 2 ? "sm:border-t sm:border-hairline lg:border-t-0" : ""}`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span>{group.code}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-teal/70" />
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{group.title}</h3>
              <ul className="mb-6 mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <span className="inline-block rounded-full border border-hairline bg-paper px-3 py-1.5 text-xs text-ink/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal hover:bg-teal hover:text-white">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-hairline/70 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {group.skills.length} capabilities
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
