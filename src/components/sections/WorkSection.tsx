"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Camera, ChevronDown, FlaskConical, Sparkles, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import {
  currentProjects,
  futurePathway,
  projects,
  trajectoryFilters,
  type CurrentProject,
  type FutureMilestone,
  type Project,
  type TrajectoryFilter,
} from "@/data/portfolio";
import type { EvidenceItem } from "@/data/evidence";
import { useCanHover } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/client-utils";
import { gsap, prefersReducedMotion, setupScrollReveals } from "@/lib/gsap";
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";
import ProjectSpecDrawer from "@/components/ui/ProjectSpecDrawer";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";
import HardwareSplitSlider from "@/components/ui/HardwareSplitSlider";
import OvsiEnvelopeSandbox from "@/components/sandboxes/OvsiEnvelopeSandbox";
import MagneticButton from "@/components/layout/MagneticButton";
import { playDetent } from "@/lib/soundEngine";

interface WorkSectionProps {
  /** Map of project id -> whether a real image exists in /public/images/projects/. */
  projectPhotos: Record<string, boolean>;
}

function buildActiveEvidence(build: CurrentProject): EvidenceItem {
  return {
    id: `build-${build.id}`,
    kind: "Active Lab Build",
    status: "verified-summary",
    title: build.title,
    issuer: "SiT Lab · Addis Ababa, Ethiopia",
    period: build.period,
    summary: build.summary,
    details: [
      { label: "Build Code", value: build.code },
      { label: "Status", value: `${build.status} (${build.progress}%)` },
      { label: "Domain", value: build.domain },
      { label: "Next Milestone", value: build.nextMilestone },
      { label: "Tools", value: build.tools.join(" · ") },
    ],
    verificationNote:
      "Active in-progress laboratory initiative supervised by Fasil at SiT. Public photos and bench-test outcomes will be added once milestones are cleared.",
    ...(build.detailHref
      ? { links: [{ label: "Open System Architecture", url: build.detailHref, external: false }] }
      : {}),
  };
}

function buildFutureEvidence(milestone: FutureMilestone): EvidenceItem {
  return {
    id: `future-${milestone.id}`,
    kind: "Future Horizon",
    status: "verified-summary",
    title: milestone.title,
    issuer: "Roadmap · Fasil Tariku Wondafrash",
    period: milestone.tag,
    summary: milestone.summary,
    details: [
      { label: "Horizon Code", value: milestone.code },
      ...(milestone.featured ? [{ label: "Tier", value: "Upcoming Flagship Mega Project" }] : []),
      { label: "Stage", value: milestone.tag },
      { label: "Domain", value: milestone.domain },
      ...(milestone.specsNote ? [{ label: "Validation Status", value: milestone.specsNote }] : []),
      ...(milestone.tags ? [{ label: "Scope", value: milestone.tags.join(" · ") }] : []),
    ],
    verificationNote:
      milestone.specsNote ??
      "Strategic future direction rather than a completed build. As work begins, it graduates to Chapter 02 (Building Now) and then Chapter 01 (Built).",
    ...(milestone.detailHref
      ? { links: [{ label: "Explore Flagship Architecture", url: milestone.detailHref, external: false }] }
      : {}),
  };
}

function ActiveBuildCard({
  build,
  onInspect,
}: {
  build: CurrentProject;
  onInspect: (item: EvidenceItem) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article data-reveal className="relative">
      {/* Active pulsing beacon node on rail */}
      <span
        aria-hidden
        className="absolute -left-5 top-8 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-paper sm:-left-7"
      >
        <span className="absolute h-4 w-4 animate-ping rounded-full bg-teal/35" />
        <span className="relative h-2.5 w-2.5 rounded-full border-2 border-teal bg-card" />
      </span>

      <div className="overflow-hidden rounded-2xl border border-teal/30 bg-card transition-colors duration-300 hover:border-teal/65">
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="font-semibold text-teal">{build.code}</span>
              <span aria-hidden className="text-hairline">
                ·
              </span>
              <span className="text-muted">{build.period}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal/[0.06] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {build.status}
            </span>
          </div>

          <h4 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {build.title}
          </h4>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            {build.domain}
          </p>
          <p className="mt-3 line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted">
            {build.summary}
          </p>

          {/* Animated progress indicator */}
          <div className="mt-6">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span>Build Progress</span>
              <span className="text-teal">{build.progress}%</span>
            </div>
            <div className="mt-1.5 h-[2px] w-full overflow-hidden bg-hairline">
              <div
                data-progress-fill
                style={{ width: `${build.progress}%`, transformOrigin: "left center" }}
                className="h-full bg-teal will-change-transform"
              />
            </div>
          </div>

          {/* Tools + actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
            <div className="flex flex-wrap gap-1.5">
              {build.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-hairline bg-paper px-2.5 py-1 font-mono text-[10px] text-ink/80"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {build.detailHref && (
                <Link
                  href={build.detailHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-teal"
                >
                  <span>Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-teal" />
                </Link>
              )}

              <button
                type="button"
                onClick={() => onInspect(buildActiveEvidence(build))}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80 transition-colors hover:text-teal"
              >
                <span>Build Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-teal" />
              </button>

              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-teal transition-colors hover:text-ink"
              >
                <span>{expanded ? "Hide Details" : "Lab Notes"}</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-300",
                    expanded && "rotate-180",
                  )}
                />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-hairline bg-paper/70"
            >
              <div className="grid gap-5 p-6 sm:grid-cols-12 sm:p-8">
                <div className="sm:col-span-8">
                  <p className="micro text-muted">Active Engineering Focus</p>
                  <ul className="mt-3 space-y-2">
                    {build.focus.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-hairline bg-card p-4 sm:col-span-4">
                  <p className="micro text-teal">Next Milestone</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {build.nextMilestone}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

/**
 * Continuous Engineering Trajectory Timeline (Snellenberg index + GSAP `quickTo` preview):
 *   Chapter 1 — Built & Deployed (100% solid rail, filled nodes, cursor preview + Spec Drawer)
 *   Chapter 2 — Building Now (active SiT lab builds)
 *   Chapter 3 — Future Pathway (dashed fading rail, quiet legible translucent horizon cards)
 */
export default function WorkSection({ projectPhotos }: WorkSectionProps) {
  const [filter, setFilter] = useState<TrajectoryFilter>("All Trajectory");
  const [hovered, setHovered] = useState<Project | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [evidence, setEvidence] = useState<EvidenceItem | null>(null);
  const [revealTab, setRevealTab] = useState<"ovsi-hx" | "ovsi-psa" | "delta">("ovsi-hx");
  const [showEnvelope, setShowEnvelope] = useState(false);
  const canHover = useCanHover();

  const sectionRef = useRef<HTMLElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const lastXRef = useRef<number>(0);
  const tiltTimerRef = useRef<number | null>(null);
  const quickRef = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    rotate: gsap.QuickToFunc;
  } | null>(null);

  const showBuilt = filter === "All Trajectory" || filter === "Built";
  const showBuilding = filter === "All Trajectory" || filter === "Building Now";
  const showFuture = filter === "All Trajectory" || filter === "Future Path";

  // Scroll-safe GSAP reveals + live-drawing vertical rails + animated progress bars
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);

      if (!prefersReducedMotion()) {
        gsap.utils.toArray<HTMLElement>("[data-rail-draw]", root).forEach((rail) => {
          gsap.fromTo(
            rail,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: rail,
                start: "top 85%",
                end: "bottom 55%",
                scrub: 0.45,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-progress-fill]", root).forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.05,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: bar,
                start: "top 92%",
                once: true,
              },
            },
          );
        });
      }
    }, root);
    return () => ctx.revert();
  }, [filter]);

  // Persistent GSAP `quickTo` cursor-tracking preview frame with velocity tilt
  useEffect(() => {
    const el = previewRef.current;
    if (!el || !canHover || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.set(el, {
        autoAlpha: 0,
        scale: 0.88,
        rotate: 0,
        clipPath: "inset(6% 6% 6% 6% round 12px)",
      });
      quickRef.current = {
        x: gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" }),
        rotate: gsap.quickTo(el, "rotate", { duration: 0.35, ease: "power2.out" }),
      };
    }, el);
    return () => {
      if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
      quickRef.current = null;
      ctx.revert();
    };
  }, [canHover]);

  // Show / hide floating preview smoothly via GSAP
  useEffect(() => {
    const el = previewRef.current;
    if (!el || !canHover) return;
    const active = Boolean(hovered && !selected);
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: active ? 1 : 0, scale: 1 });
      return;
    }
    if (active) {
      gsap.to(el, {
        autoAlpha: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0% round 12px)",
        duration: 0.34,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(el, {
        autoAlpha: 0,
        scale: 0.9,
        clipPath: "inset(6% 6% 6% 6% round 12px)",
        duration: 0.24,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [hovered, selected, canHover]);

  const onListMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover || prefersReducedMotion() || !quickRef.current) return;
    const cardW = 368;
    const cardH = 282;
    const maxX = window.innerWidth - cardW - 24;
    const targetX = Math.min(e.clientX + 28, maxX);
    const targetY = Math.max(24, Math.min(e.clientY - cardH / 2, window.innerHeight - cardH - 24));
    const dx = lastXRef.current ? e.clientX - lastXRef.current : 0;
    lastXRef.current = e.clientX;
    const tilt = Math.max(-4, Math.min(4, dx * 0.22));
    quickRef.current.x(targetX);
    quickRef.current.y(targetY);
    quickRef.current.rotate(tilt);
    if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
    tiltTimerRef.current = window.setTimeout(() => {
      quickRef.current?.rotate(0);
    }, 90);
  };

  const handleNavigate = useCallback(
    (direction: "prev" | "next") => {
      if (!selected) return;
      const idx = projects.findIndex((p) => p.id === selected.id);
      if (idx === -1) return;
      const nextIdx =
        direction === "next"
          ? (idx + 1) % projects.length
          : (idx - 1 + projects.length) % projects.length;
      setSelected(projects[nextIdx]);
    },
    [selected],
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-paper py-20 text-ink sm:py-28 lg:py-36"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Trajectory Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="micro text-teal">Engineering Trajectory · Built → Now → Next</p>
            <h2
              id="work-heading"
              className="display-tight mt-3 text-[clamp(2.25rem,4.8vw,4.15rem)] font-semibold text-ink"
            >
              Past Impact, Active Lab &amp; Horizon
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              <span className="hidden md:inline">
                Deployed hardware, active SiT builds, and next horizons. Hover to preview; click
                for specs.
              </span>
              <span className="md:hidden">
                Deployed hardware, active SiT builds, and next horizons. Tap any card for specs.
              </span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter engineering trajectory"
            className="flex shrink-0 flex-wrap gap-2 lg:flex-nowrap"
          >
            {trajectoryFilters.map((item) => {
              const active = filter === item;
              return (
                <MagneticButton
                  key={item}
                  showFill={false}
                  strength={0.22}
                  role="tab"
                  ariaSelected={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "whitespace-nowrap border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors sm:text-[11px]",
                    active
                      ? "border-obsidian bg-obsidian text-snow"
                      : "border-hairline bg-card text-muted hover:border-ink hover:text-ink",
                  )}
                >
                  {item}
                </MagneticButton>
              );
            })}
          </div>
        </div>

        {/* Continuous Vertical Trajectory Timeline */}
        <div className="mt-16 sm:mt-20">
          {/* ── CHAPTER 1: BUILT & DEPLOYED ── */}
          {showBuilt && (
            <div className="relative pl-7 sm:pl-9">
              <div
                data-rail-draw
                aria-hidden
                className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-ink/70 via-ink/40 to-teal will-change-transform"
              />

              <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
                <span
                  aria-hidden
                  className="absolute -left-5 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-ink ring-4 ring-paper sm:-left-7"
                />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                    Chapter 01 · Built &amp; Deployed
                  </span>
                  <span className="rounded-full border border-hairline bg-card px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    6 Flagship Projects
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  2020 — Present
                </span>
              </div>

              {/* Desktop full-width Snellenberg index rows */}
              <div
                className="hidden border-t border-hairline md:block"
                onPointerMove={onListMove}
                onPointerLeave={() => {
                  lastXRef.current = 0;
                  quickRef.current?.rotate(0);
                  setHovered(null);
                }}
              >
                {projects.map((project) => {
                  const isHovered = hovered?.id === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelected(project)}
                      onPointerEnter={() => setHovered(project)}
                      onFocus={() => setHovered(project)}
                      onBlur={() => setHovered(null)}
                      className="group relative grid w-full cursor-pointer grid-cols-12 items-center gap-6 border-b border-hairline py-8 text-left transition-colors duration-300 hover:bg-card/70 lg:py-10"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -left-7 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300",
                          isHovered ? "scale-150 border-teal bg-teal" : "border-ink bg-ink",
                        )}
                      />

                      <span className="col-span-1 font-mono text-xs font-medium tracking-[0.14em] text-muted transition-colors group-hover:text-teal">
                        {project.index}
                      </span>

                      <div className="col-span-6 flex items-center gap-3">
                        <span
                          className={cn(
                            "text-xl font-medium tracking-tight text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[1.65rem] xl:text-[1.9rem]",
                            isHovered && "translate-x-2.5",
                          )}
                        >
                          {project.title}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "h-5 w-5 shrink-0 text-teal opacity-0 transition-all duration-300",
                            isHovered && "-translate-y-0.5 translate-x-1 opacity-100",
                          )}
                        />
                      </div>

                      <div className="col-span-3 flex flex-col gap-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-teal">
                          {project.keyMetric}
                        </span>
                        {project.gallery && project.gallery.length > 0 && (
                          <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full border border-hairline bg-card px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                            <Camera className="h-2.5 w-2.5 text-teal" />
                            {project.gallery.length} Photos
                          </span>
                        )}
                      </div>

                      <div className="col-span-2 flex flex-col items-end gap-1 text-right font-mono text-[11px] text-muted">
                        <span>{project.period}</span>
                        <span className="text-[10px] uppercase tracking-[0.12em]">
                          {project.collaboratorLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile / Tablet tappable hardware cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:hidden">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelected(project)}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-card text-left transition-colors active:scale-[0.99]"
                  >
                    <div className="relative overflow-hidden border-b border-hairline bg-obsidian">
                      {projectPhotos[project.id] ? (
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 50vw"
                            className="object-contain p-1.5"
                          />
                        </div>
                      ) : (
                        <ProjectBlueprint kind={project.blueprint} tone="dark" />
                      )}
                      {project.gallery && project.gallery.length > 0 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-snow backdrop-blur-xs">
                          <Camera className="h-2.5 w-2.5 text-teal-bright" />
                          {project.gallery.length} Photos
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        <span className="text-teal">
                          {project.index} · {project.category}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] text-muted">{project.period}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px]">
                        <span className="text-ink/80">{project.keyMetric}</span>
                        <span className="inline-flex items-center gap-1 text-teal">
                          Specs <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── CHAPTER 2: BUILDING NOW — IN THE LAB ── */}
          {showBuilding && (
            <div className={cn("relative pl-7 sm:pl-9", showBuilt ? "pt-16 sm:pt-24" : "")}>
              <div
                data-rail-draw
                aria-hidden
                className={cn(
                  "absolute left-[7px] w-px origin-top bg-gradient-to-b from-teal via-teal-bright to-teal/40 will-change-transform",
                  showBuilt ? "top-0" : "top-2",
                  showFuture ? "bottom-0" : "bottom-4",
                )}
              />

              <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3">
                <span
                  aria-hidden
                  className="absolute -left-5 top-0.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-paper sm:-left-7"
                >
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-amber/40" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-teal ring-2 ring-teal/25" />
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                    <FlaskConical className="h-3.5 w-3.5" />
                    Chapter 02 · Building Now — In the Lab
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                    In Progress · SiT Lab, Addis Ababa
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {currentProjects.map((build) => (
                  <ActiveBuildCard key={build.id} build={build} onInspect={setEvidence} />
                ))}
              </div>
            </div>
          )}

          {/* ── CHAPTER 3: FUTURE PATHWAY — ON THE HORIZON (QUIET, LEGIBLE LOW OPACITY) ── */}
          {showFuture && (
            <div
              className={cn(
                "relative pb-8 pl-7 sm:pl-9",
                showBuilt || showBuilding ? "pt-16 sm:pt-24" : "",
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-0 left-[7px] top-0 w-0 border-l border-dashed border-ink/45"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.12) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.12) 100%)",
                }}
              />

              <div className="relative mb-8 flex flex-wrap items-center gap-3">
                <span
                  aria-hidden
                  className="absolute -left-5 top-0.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-dashed border-muted bg-paper sm:-left-7"
                />
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-teal" />
                  Chapter 03 · Future Pathway — On the Horizon
                </span>
              </div>

              <div className="space-y-5">
                {futurePathway
                  .filter((m) => m.featured)
                  .map((milestone) => (
                    <article key={milestone.id} data-reveal className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-5 top-8 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-paper sm:-left-7"
                      >
                        <span className="absolute h-4 w-4 animate-ping rounded-full bg-amber/35" />
                        <span className="relative h-2.5 w-2.5 rounded-full border-2 border-amber bg-obsidian" />
                      </span>

                      <div className="group overflow-hidden rounded-2xl border border-dashed border-amber/55 bg-obsidian text-snow opacity-[0.92] transition-all duration-300 hover:border-amber hover:opacity-100">
                        <div className="grid grid-cols-1 lg:grid-cols-12">
                          <div className="border-b border-line-dark bg-[#0A0D12] lg:col-span-5 lg:border-b-0 lg:border-r">
                            <ProjectBlueprint
                              kind={milestone.blueprint ?? "evkart"}
                              tone="dark"
                              hideHeader
                            />
                          </div>

                          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-amber">
                                  <Zap className="h-3.5 w-3.5" />
                                  {milestone.code} · {milestone.tag}
                                </span>
                                <span className="rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 text-[9px] text-amber">
                                  In Sizing
                                </span>
                              </div>

                              <h4 className="mt-4 text-2xl font-semibold tracking-tight text-snow transition-colors group-hover:text-teal-bright sm:text-[1.75rem]">
                                {milestone.title}
                              </h4>

                              <p className="mt-3 text-sm leading-relaxed text-mist">
                                {milestone.summary}
                              </p>

                              {milestone.specsNote && (
                                <p className="mt-4 rounded-xl border border-dashed border-amber/35 bg-amber/[0.06] px-3.5 py-2 font-mono text-[10px] text-snow/80">
                                  {milestone.specsNote}
                                </p>
                              )}

                              {milestone.tags && (
                                <div className="mt-4 flex flex-wrap gap-1.5">
                                  {milestone.tags.map((t) => (
                                    <span
                                      key={t}
                                      className="rounded-full border border-line-dark bg-elevated px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-snow/80"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line-dark pt-4">
                              {milestone.detailHref && (
                                <MagneticButton
                                  href={milestone.detailHref}
                                  strength={0.26}
                                  fillClassName="bg-amber"
                                  className="bg-teal px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-obsidian"
                                >
                                  <span>Full Architecture</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </MagneticButton>
                              )}
                              <MagneticButton
                                showFill={false}
                                strength={0.24}
                                onClick={() => setEvidence(buildFutureEvidence(milestone))}
                                className="border border-line-dark bg-elevated px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-snow transition-colors hover:border-teal-bright hover:text-teal-bright"
                              >
                                <span>Build Brief</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </MagneticButton>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                  {futurePathway
                    .filter((m) => !m.featured)
                    .map((milestone, idx) => {
                      const restOpacity =
                        idx === 0 ? "opacity-[0.72]" : idx === 1 ? "opacity-[0.68]" : "opacity-[0.64]";
                      return (
                        <article key={milestone.id} data-reveal className="relative">
                          {idx === 0 && (
                            <span
                              aria-hidden
                              className="absolute -left-5 top-7 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-dashed border-muted bg-paper sm:-left-7"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => setEvidence(buildFutureEvidence(milestone))}
                            className={cn(
                              "group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-dashed border-ink/25 bg-card/80 p-6 text-left transition-all duration-300 hover:border-teal/60 hover:bg-card hover:opacity-100 focus-visible:opacity-100",
                              restOpacity,
                            )}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                <span>{milestone.code}</span>
                                <span className="rounded-full border border-dashed border-ink/20 px-2.5 py-0.5 text-[9px] tracking-[0.14em] text-ink/75">
                                  {milestone.tag}
                                </span>
                              </div>
                              <h4 className="mt-4 text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                                {milestone.title}
                              </h4>
                              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
                                {milestone.summary}
                              </p>
                            </div>
                            <div className="mt-5 flex items-center justify-between border-t border-dashed border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                              <span>{milestone.domain}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-teal opacity-70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </div>
                          </button>
                        </article>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* ── INTERACTIVE HARDWARE REVEAL (Split-Curtain Comparisons) ── */}
          <div className="mt-16 rounded-2xl border border-hairline bg-card p-5 sm:mt-20 sm:p-8" data-reveal>
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="micro text-teal">Interactive Hardware Reveal · Drag Divider</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Exterior ↔ Internals &amp; Sketch ↔ Built Hardware
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "ovsi-hx" as const, label: "OVSI: Heat Exchanger" },
                  { id: "ovsi-psa" as const, label: "OVSI: PSA Sieve Beds" },
                  { id: "delta" as const, label: "Delta: Sketch → Build" },
                ].map((tab) => (
                  <MagneticButton
                    key={tab.id}
                    showFill={false}
                    strength={0.22}
                    onClick={() => setRevealTab(tab.id)}
                    className={cn(
                      "border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors",
                      revealTab === tab.id
                        ? "border-obsidian bg-obsidian text-snow"
                        : "border-hairline bg-paper text-muted hover:border-teal hover:text-ink",
                    )}
                  >
                    {tab.label}
                  </MagneticButton>
                ))}
              </div>
            </div>

            <div className="mx-auto max-w-4xl">
            {revealTab === "ovsi-hx" && (
              <HardwareSplitSlider
                beforeSrc="/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg"
                beforeAlt="OVSI exterior sheet-metal enclosure and oxygen flowmeter"
                beforeLabel="Exterior Enclosure"
                afterSrc="/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg"
                afterAlt="OVSI open rear assembly showing blue surge tank and copper heat exchanger"
                afterLabel="Heat Exchanger & Tank"
                caption="OVSI Oxygen Concentrator — drag divider to inspect inside the sheet-metal chassis."
              />
            )}
            {revealTab === "ovsi-psa" && (
              <HardwareSplitSlider
                beforeSrc="/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg"
                beforeAlt="OVSI exterior sheet-metal enclosure and oxygen flowmeter"
                beforeLabel="Exterior Enclosure"
                afterSrc="/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg"
                afterAlt="OVSI internal twin aluminum PSA sieve columns and pneumatic manifold"
                afterLabel="PSA Sieve Beds"
                caption="OVSI Oxygen Concentrator — twin aluminum pressure swing adsorption (PSA) columns."
              />
            )}
            {revealTab === "delta" && (
              <HardwareSplitSlider
                beforeSrc="/images/projects/delta-3d-printer/delta-kinematics-design-sketch.jpg"
                beforeAlt="Original hand-drawn Delta printer kinematics calculation notebook"
                beforeLabel="Hand Sketch"
                afterSrc="/images/projects/delta-3d-printer/delta-standalone-frame.jpg"
                afterAlt="Fabricated standalone Delta 3D printer structural frame"
                afterLabel="Fabricated Delta"
                caption="Delta-Type 3D Printer — original geometry calculations vs. built campus hardware."
              />
            )}
            </div>

            {revealTab.startsWith("ovsi") && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    playDetent();
                    setShowEnvelope((v) => !v);
                  }}
                  className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.12em] text-teal underline decoration-teal/40 underline-offset-4 hover:text-ink"
                >
                  {showEnvelope
                    ? "Hide OVSI Operating Envelope Explorer"
                    : "Open OVSI Operating Envelope Explorer →"}
                </button>
                {showEnvelope && (
                  <div className="mt-4">
                    <OvsiEnvelopeSandbox />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Persistent floating preview frame tracked via GSAP `quickTo` */}
      {canHover && (
        <div
          ref={previewRef}
          aria-hidden
          style={{ opacity: 0, visibility: "hidden" }}
          className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[368px] overflow-hidden rounded-xl border border-line-dark bg-obsidian shadow-2xl will-change-transform md:block"
        >
          {hovered && (
            <div className="relative">
              {projectPhotos[hovered.id] ? (
                <div className="relative aspect-[4/3] w-full bg-obsidian">
                  <Image
                    src={hovered.image}
                    alt=""
                    fill
                    sizes="368px"
                    className="object-contain p-1.5"
                  />
                </div>
              ) : (
                <ProjectBlueprint kind={hovered.blueprint} tone="dark" />
              )}
              <div className="flex items-center justify-between border-t border-line-dark bg-elevated px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-snow/90">
                <span>
                  {hovered.index} · {hovered.shortTitle}
                </span>
                <span className="text-teal-bright">
                  {hovered.gallery?.length ? `${hovered.gallery.length} Photos →` : "Open Spec →"}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Slide-over Engineering Spec Sheet */}
      <ProjectSpecDrawer
        project={selected}
        hasPhoto={selected ? Boolean(projectPhotos[selected.id]) : false}
        onClose={() => setSelected(null)}
        onNavigate={handleNavigate}
      />

      {/* Evidence & Proof Drawer for Active Builds & Future Horizon milestones */}
      <EvidenceDrawer item={evidence} onClose={() => setEvidence(null)} />
    </section>
  );
}
