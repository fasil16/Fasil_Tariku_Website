"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Camera, ChevronDown, FlaskConical, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useState, type PointerEvent } from "react";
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
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";
import ProjectSpecDrawer from "@/components/ui/ProjectSpecDrawer";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";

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
      { label: "Stage", value: milestone.tag },
      { label: "Domain", value: milestone.domain },
    ],
    verificationNote:
      "Strategic future direction rather than a completed build. As work begins, it graduates to Chapter 02 (Building Now) and then Chapter 01 (Built).",
  };
}

function ActiveBuildCard({
  build,
  idx,
  onInspect,
}: {
  build: CurrentProject;
  idx: number;
  onInspect: (item: EvidenceItem) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0.92, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Active pulsing beacon node on rail */}
      <span
        aria-hidden
        className="absolute -left-5 top-8 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-paper sm:-left-7"
      >
        <span className="absolute h-4 w-4 animate-ping rounded-full bg-teal/40" />
        <span className="relative h-2.5 w-2.5 rounded-full border-2 border-teal bg-card" />
      </span>

      <div className="overflow-hidden rounded-2xl border border-teal/35 bg-card shadow-[0_14px_38px_-22px_rgba(13,148,136,0.28)] transition-all duration-300 hover:border-teal/65">
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="font-semibold text-teal">{build.code}</span>
              <span aria-hidden className="text-hairline">
                ·
              </span>
              <span className="text-muted">{build.period}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/30 bg-teal/[0.08] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
              {build.status}
            </span>
          </div>

          <h4 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {build.title}
          </h4>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            {build.domain}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{build.summary}</p>

          {/* Progress indicator */}
          <div className="mt-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span>Build Progress</span>
              <span className="text-teal">{build.progress}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-paper">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: build.progress / 100 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-teal to-teal-bright"
              />
            </div>
          </div>

          {/* Tools + expand toggle */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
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

            <button
              type="button"
              onClick={() => onInspect(buildActiveEvidence(build))}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80 transition-colors hover:text-teal"
            >
              <span>Build Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-teal" />
            </button>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-teal transition-colors hover:text-ink"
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

        {/* Expandable Lab Notes drawer */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-hairline bg-paper/70"
            >
              <div className="grid gap-5 p-6 sm:grid-cols-12 sm:p-7">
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
    </motion.article>
  );
}

/**
 * Continuous Engineering Trajectory Timeline:
 *   Chapter 1 — Built & Deployed (100% solid rail, filled nodes, cursor preview + Spec Drawer)
 *   Chapter 2 — Building Now (live pulsing teal beacon, active SiT lab builds)
 *   Chapter 3 — Future Pathway (dashed fading rail, hollow nodes, low-transparency horizon cards)
 */
export default function WorkSection({ projectPhotos }: WorkSectionProps) {
  const [filter, setFilter] = useState<TrajectoryFilter>("All Trajectory");
  const [hovered, setHovered] = useState<Project | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [evidence, setEvidence] = useState<EvidenceItem | null>(null);
  const canHover = useCanHover();
  const reduce = useReducedMotion();

  const showBuilt = filter === "All Trajectory" || filter === "Built";
  const showBuilding = filter === "All Trajectory" || filter === "Building Now";
  const showFuture = filter === "All Trajectory" || filter === "Future Path";

  // Smooth spring-tracked floating preview card coordinates
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.5 });
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.5 });

  const onListMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover || reduce) return;
    const cardW = 360;
    const cardH = 270;
    const maxX = window.innerWidth - cardW - 24;
    const targetX = Math.min(e.clientX + 28, maxX);
    const targetY = Math.max(24, Math.min(e.clientY - cardH / 2, window.innerHeight - cardH - 24));
    rawX.set(targetX);
    rawY.set(targetY);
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
      className="relative bg-paper py-20 text-ink sm:py-28 lg:py-32"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Trajectory Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="micro text-teal">Engineering Trajectory · Built → Now → Next</p>
            <h2
              id="work-heading"
              className="display-tight mt-3 text-[clamp(2.25rem,4.8vw,4rem)] font-semibold text-ink"
            >
              Past Impact, Active Lab &amp; Horizon
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              <span className="hidden md:inline">
                Follow the trajectory from deployed hardware to active SiT lab builds and what
                comes next. Hover any built row to preview its schematic; click to open full specs.
              </span>
              <span className="md:hidden">
                Follow the trajectory from deployed hardware to active SiT lab builds and the
                horizon ahead. Tap any built card for full specs.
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
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "relative whitespace-nowrap rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors sm:text-[11px]",
                    active
                      ? "border-obsidian bg-obsidian text-snow"
                      : "border-hairline bg-card text-muted hover:border-ink hover:text-ink",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Vertical Trajectory Timeline */}
        <div className="mt-14 sm:mt-16">
          {/* ── CHAPTER 1: BUILT & DEPLOYED ── */}
          {showBuilt && (
            <div className="relative pl-7 sm:pl-9">
              {/* Solid 2px architectural rail */}
              <div
                aria-hidden
                className="absolute bottom-0 left-[7px] top-2 w-[2px] bg-gradient-to-b from-ink/80 via-ink/60 to-teal"
              />

              {/* Chapter label */}
              <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
                <span
                  aria-hidden
                  className="absolute -left-5 top-1 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-ink ring-4 ring-paper sm:-left-7"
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

              {/* Desktop full-width interactive index rows */}
              <div
                className="hidden border-t border-hairline md:block"
                onPointerMove={onListMove}
                onPointerLeave={() => setHovered(null)}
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
                      className="group relative grid w-full grid-cols-12 items-center gap-6 border-b border-hairline py-8 text-left transition-colors hover:bg-card/65 lg:py-9"
                    >
                      {/* Solid filled node along rail */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -left-7 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300",
                          isHovered
                            ? "scale-125 border-teal bg-teal"
                            : "border-ink bg-ink",
                        )}
                      />

                      <span className="col-span-1 font-mono text-xs font-medium tracking-[0.14em] text-muted transition-colors group-hover:text-teal">
                        {project.index}
                      </span>

                      <div className="col-span-6 flex items-center gap-3">
                        <span
                          className={cn(
                            "text-xl font-medium tracking-tight text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[1.6rem] xl:text-[1.85rem]",
                            isHovered && "translate-x-2.5",
                          )}
                        >
                          {project.title}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "h-5 w-5 shrink-0 text-teal opacity-0 transition-all duration-300",
                            isHovered && "translate-x-1 -translate-y-0.5 opacity-100",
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
                          <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full border border-teal/30 bg-teal/[0.07] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-teal">
                            <Camera className="h-2.5 w-2.5" />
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

              {/* Mobile / Tablet tappable blueprint cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:hidden">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelected(project)}
                    className="group relative overflow-hidden rounded-2xl border border-hairline bg-card text-left transition-all active:scale-[0.99]"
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
            <div className={cn("relative pl-7 sm:pl-9", showBuilt ? "pt-16 sm:pt-20" : "")}>
              {/* Glowing active teal rail */}
              <div
                aria-hidden
                className={cn(
                  "absolute left-[7px] w-[2px]",
                  showBuilt ? "top-0" : "top-2",
                  showFuture ? "bottom-0" : "bottom-4",
                )}
                style={{
                  background:
                    "linear-gradient(to bottom, #0d9488 0%, #2dd4bf 55%, rgba(13,148,136,0.35) 100%)",
                  boxShadow: "0 0 12px rgba(45, 212, 191, 0.35)",
                }}
              />

              {/* Chapter label */}
              <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3">
                <span
                  aria-hidden
                  className="absolute -left-5 top-0.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-paper sm:-left-7"
                >
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-amber/50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-teal ring-2 ring-teal/30" />
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                    <FlaskConical className="h-3.5 w-3.5" />
                    Chapter 02 · Building Now — In the Lab
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                    In Progress · SiT Lab, Addis Ababa
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {currentProjects.map((build, idx) => (
                  <ActiveBuildCard
                    key={build.id}
                    build={build}
                    idx={idx}
                    onInspect={setEvidence}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── CHAPTER 3: FUTURE PATHWAY — ON THE HORIZON (LOW TRANSPARENCY) ── */}
          {showFuture && (
            <div
              className={cn(
                "relative pb-8 pl-7 sm:pl-9",
                showBuilt || showBuilding ? "pt-16 sm:pt-20" : "",
              )}
            >
              {/* Dashed progressively fading vertical rail */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-0 left-[7px] top-0 w-0 border-l-2 border-dashed border-ink/50"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.08) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.08) 100%)",
                }}
              />

              {/* Chapter label */}
              <div className="relative mb-8 flex flex-wrap items-center gap-3 opacity-85">
                <span
                  aria-hidden
                  className="absolute -left-5 top-0.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-dashed border-muted bg-paper sm:-left-7"
                />
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75">
                  <Sparkles className="h-3.5 w-3.5 text-teal" />
                  Chapter 03 · Future Pathway — On the Horizon
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {futurePathway.map((milestone, idx) => {
                  const defaultOpacity =
                    idx === 0 ? "opacity-90" : idx === 1 ? "opacity-85" : "opacity-80";
                  return (
                    <motion.article
                      key={milestone.id}
                      initial={{ opacity: 0.92, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className="relative"
                    >
                      {/* Hollow dashed node on first item */}
                      {idx === 0 && (
                        <span
                          aria-hidden
                          className="absolute -left-5 top-7 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-dashed border-muted bg-paper sm:-left-7"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => setEvidence(buildFutureEvidence(milestone))}
                        className={cn(
                          "group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-dashed border-ink/30 bg-card/75 p-6 text-left backdrop-blur-[2px] transition-all duration-300 hover:border-teal/60 hover:bg-card hover:opacity-100 hover:shadow-[0_16px_36px_-22px_rgba(13,148,136,0.28)]",
                          defaultOpacity,
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            <span>{milestone.code}</span>
                            <span className="rounded-full border border-dashed border-ink/25 bg-paper/70 px-2.5 py-0.5 text-[9px] tracking-[0.14em] text-ink/75">
                              {milestone.tag}
                            </span>
                          </div>
                          <h4 className="mt-4 text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                            {milestone.title}
                          </h4>
                          <p className="mt-2.5 text-sm leading-relaxed text-muted">
                            {milestone.summary}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-dashed border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          <span>{milestone.domain}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-teal opacity-70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating cursor-tracking preview card (desktop hover-capable devices only) */}
      <AnimatePresence>
        {canHover && hovered && !selected && (
          <motion.div
            key="hover-preview"
            aria-hidden
            style={{ x: previewX, y: previewY }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[360px] overflow-hidden rounded-xl border border-line-dark bg-obsidian shadow-2xl md:block"
          >
            <div className="relative">
              {projectPhotos[hovered.id] ? (
                <div className="relative aspect-[4/3] w-full bg-obsidian">
                  <Image
                    src={hovered.image}
                    alt=""
                    fill
                    sizes="360px"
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
          </motion.div>
        )}
      </AnimatePresence>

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
