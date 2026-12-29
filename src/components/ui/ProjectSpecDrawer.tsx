"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, CheckCircle2, FileCheck2, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { Project } from "@/data/portfolio";
import { certToPhoto, getCertsByIds } from "@/data/certificates";
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";
import ProjectGallery from "@/components/ui/ProjectGallery";

interface Props {
  project: Project | null;
  hasPhoto: boolean;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

/**
 * Slide-over Engineering Specification Sheet triggered when clicking any project row.
 * Presents Challenge, Solution, Hard Technical Specs table, Collaborators and Impact.
 */
export default function ProjectSpecDrawer({ project, hasPhoto, onClose, onNavigate }: Props) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate("next");
      if (e.key === "ArrowLeft") onNavigate("prev");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-drawer-title"
          data-lenis-prevent
        >
          <motion.div
            key="spec-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-xs"
            aria-hidden
          />

          <motion.article
            key="spec-panel"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-paper text-ink shadow-2xl"
          >
            {/* Sticky top bar */}
            <div className="flex items-center justify-between border-b border-hairline bg-paper/95 px-6 py-4 backdrop-blur-xs sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="text-teal font-semibold">SPEC-{project.index}</span>
                <span aria-hidden>·</span>
                <span>{project.period}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specification sheet"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable spec body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              <p className="micro text-teal">{project.categoryLabel}</p>
              <h2
                id="spec-drawer-title"
                className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.summary}</p>

              {/* Visual frame */}
              <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-obsidian">
                {hasPhoto ? (
                  <div className="relative aspect-[4/3] w-full p-2">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-contain p-2"
                    />
                  </div>
                ) : (
                  <ProjectBlueprint kind={project.blueprint} tone="dark" />
                )}
              </div>

              {/* Multi-photo hardware gallery + Lightbox */}
              {project.gallery && project.gallery.length > 0 && (
                <section className="mt-8" aria-labelledby="spec-gallery-heading">
                  <div className="mb-3 flex items-center justify-between">
                    <h3
                      id="spec-gallery-heading"
                      className="micro flex items-center gap-2 text-teal"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      Hardware Gallery ({project.gallery.length} Photos)
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      Click any photo to zoom
                    </span>
                  </div>
                  <ProjectGallery
                    photos={project.gallery}
                    projectTitle={project.title}
                    compact
                  />
                </section>
              )}

              {/* Official Certificates, Confirmations & External Proof */}
              {project.proofCertIds && project.proofCertIds.length > 0 && (
                <section className="mt-8" aria-labelledby="spec-proof-heading">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3
                      id="spec-proof-heading"
                      className="micro flex items-center gap-2 text-teal"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" />
                      Official Proof &amp; Certificates ({project.proofCertIds.length})
                    </h3>
                    {project.proofLinks && project.proofLinks.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.proofLinks.map((pl) => (
                          <a
                            key={pl.url}
                            href={pl.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-teal/40 bg-teal/[0.08] px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-teal transition-colors hover:bg-teal hover:text-white"
                          >
                            {pl.label} <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  <ProjectGallery
                    photos={getCertsByIds(project.proofCertIds).map(certToPhoto)}
                    projectTitle={`${project.shortTitle} — Official Proof`}
                    compact
                  />
                </section>
              )}

              {/* Challenge & Solution */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-card p-5">
                  <p className="micro text-muted">Challenge</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/90">{project.challenge}</p>
                </div>
                <div className="rounded-xl border border-hairline bg-card p-5">
                  <p className="micro text-teal">Engineering Solution</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/90">{project.solution}</p>
                </div>
              </div>

              {/* Hard technical specs table */}
              <section className="mt-8" aria-labelledby="specs-table-heading">
                <div className="flex items-center justify-between">
                  <h3 id="specs-table-heading" className="micro text-muted">
                    Technical Specifications
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                    {project.keyMetric}
                  </span>
                </div>
                <div className="mt-3 overflow-hidden rounded-xl border border-hairline bg-card">
                  <dl className="divide-y divide-hairline">
                    {project.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                          {spec.label}
                        </dt>
                        <dd className="font-mono text-xs font-medium text-ink sm:text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>

              {/* Collaborators */}
              <section className="mt-8">
                <h3 className="micro text-muted">Collaborators & Partners</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.collaborators.map((collab) => (
                    <span
                      key={collab}
                      className="rounded-full border border-hairline bg-card px-3 py-1.5 font-mono text-[11px] text-ink"
                    >
                      {collab}
                    </span>
                  ))}
                </div>
              </section>

              {/* Impact */}
              <section className="mt-8 pb-4">
                <h3 className="micro text-muted">Outcomes & Impact</h3>
                <ul className="mt-3 space-y-2.5">
                  {project.impact.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Bottom next/prev navigation bar */}
            <div className="flex items-center justify-between border-t border-hairline bg-card px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => onNavigate("prev")}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:text-teal"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
              <span className="font-mono text-[11px] text-muted">{project.index} / 06</span>
              <button
                type="button"
                onClick={() => onNavigate("next")}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:text-teal"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
