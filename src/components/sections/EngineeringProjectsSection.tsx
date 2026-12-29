"use client";

import { motion } from "framer-motion";
import { ArrowRight, Camera, FlaskConical } from "lucide-react";
import Link from "next/link";
import { engineeringProjects } from "@/data/engineeringProjects";
import { cn } from "@/lib/client-utils";

/**
 * Dedicated Flagship Engineering Projects showcase featuring authentic hardware
 * photography, domain accents, prototype badges, photo counts, and direct links
 * to the 9-section technical case-study pages (`/projects/[slug]`).
 */
export default function EngineeringProjectsSection() {
  return (
    <section
      id="engineering-projects"
      aria-labelledby="engineering-projects-heading"
      className="border-b border-hairline bg-paper py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="micro flex items-center gap-2 text-teal">
              <FlaskConical className="h-3.5 w-3.5 text-amber" />
              Flagship R&amp;D Prototypes · 01 — 03
            </p>
            <h2
              id="engineering-projects-heading"
              className="display-tight mt-3 text-[clamp(2.25rem,4.8vw,4rem)] font-semibold text-ink"
            >
              Engineering Projects
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Documented functional prototypes across automated pigment dosing, AI-assisted mobile
              surveillance, and CAD/CAM-inspired autonomous cleaning. Every photograph shows the
              actual built hardware.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start rounded-full border border-hairline bg-card px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted lg:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            R&amp;D Prototypes · Not Retail Products
          </span>
        </div>

        {/* 3-Column Showcase Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {engineeringProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0.92, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(17,19,23,0.18)]",
                project.accent.borderHoverClass,
              )}
            >
              {/* Primary hardware photograph with uncropped aspect preservation */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-hairline bg-obsidian p-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.heroImage.src}
                  alt={project.heroImage.alt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />

                {/* Top-left prototype index & accent dot */}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-snow backdrop-blur-xs">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: project.accent.dotColor }}
                  />
                  Prototype {project.index}
                </span>

                {/* Bottom-right photo count badge */}
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-snow/90 backdrop-blur-xs">
                  <Camera className="h-3 w-3 text-teal-bright" />
                  {project.gallery.length} Photos
                </span>
              </Link>

              {/* Card Body */}
              <div
                className="flex flex-1 flex-col justify-between p-6"
                style={{ backgroundImage: project.accent.softGradient }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]",
                        project.accent.badgeClass,
                      )}
                    >
                      {project.accent.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      R&amp;D Prototype
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                    {project.intro}
                  </p>

                  {/* Domain & Technology Tags */}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.domainTags.map((tag) => {
                      const isExperimental = tag.toLowerCase().includes("experimental");
                      return (
                        <li
                          key={tag}
                          className={cn(
                            "rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em]",
                            isExperimental
                              ? "border-amber/45 bg-amber/15 font-medium text-ink"
                              : "border-hairline bg-card/85 text-ink/85",
                          )}
                        >
                          {tag}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-hairline/80 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex w-full items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-teal"
                  >
                    <span>Explore Technical Case Study</span>
                    <ArrowRight className="h-4 w-4 text-teal transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
