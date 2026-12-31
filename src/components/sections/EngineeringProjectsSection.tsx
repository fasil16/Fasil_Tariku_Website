"use client";

import { ArrowRight, Camera, Cpu, FlaskConical, LayoutGrid, List, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { engineeringProjects, type EngineeringProject } from "@/data/engineeringProjects";
import { cn } from "@/lib/client-utils";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import { useStudio } from "@/components/providers/StudioProvider";
import MagneticButton from "@/components/layout/MagneticButton";
import HardwareCalloutImage from "@/components/ui/HardwareCalloutImage";
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";

function ProjectTags({ project, dark = false }: { project: EngineeringProject; dark?: boolean }) {
  const experimental = project.domainTags.filter((t) =>
    t.toLowerCase().includes("experimental"),
  );
  const standard = project.domainTags.filter(
    (t) => !t.toLowerCase().includes("experimental"),
  );
  const limit = project.featured ? 5 : 4;
  const displayTags = [
    ...standard.slice(0, Math.max(0, limit - experimental.length)),
    ...experimental,
  ].slice(0, limit);

  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {displayTags.map((tag) => {
        const isExperimental = tag.toLowerCase().includes("experimental");
        return (
          <li
            key={tag}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em]",
              isExperimental
                ? "border-amber/45 bg-amber/12 font-medium text-ink"
                : dark
                  ? "border-line-dark bg-elevated text-snow/85"
                  : "border-hairline bg-paper text-ink/80",
            )}
          >
            {tag}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Flagship Engineering Projects showcase supporting Editorial Cards,
 * standout Upcoming Flagship & Active MVP Architecture tier, Swiss Index rows
 * (`Shift+X`), and Blueprint Mode (`Shift+B`) hardware callout pins.
 */
export default function EngineeringProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const { indexMode, toggleIndexMode } = useStudio();
  const prevModeRef = useRef(indexMode);

  const builtPrototypes = engineeringProjects.filter(
    (p) => !p.tier || p.tier === "prototype",
  );
  const activeOrUpcoming = engineeringProjects.filter(
    (p) => p.tier === "in-development" || p.tier === "upcoming-flagship",
  );

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (prevModeRef.current !== indexMode) {
      prevModeRef.current = indexMode;
      const cards = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      gsap.fromTo(
        cards,
        { opacity: 0.65, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );
      return;
    }
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    return () => ctx.revert();
  }, [indexMode]);

  return (
    <section
      id="engineering-projects"
      ref={sectionRef}
      aria-labelledby="engineering-projects-heading"
      className="border-b border-hairline bg-paper py-20 text-ink sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="micro flex items-center gap-2 text-teal">
              <FlaskConical className="h-3.5 w-3.5 text-amber" />
              Flagship R&amp;D Systems · 01 — 0{engineeringProjects.length}
            </p>
            <h2
              id="engineering-projects-heading"
              className="display-tight mt-3 text-[clamp(2.25rem,4.8vw,4.15rem)] font-semibold text-ink"
            >
              Engineering Projects
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Built R&amp;D prototypes with authentic hardware photography alongside active MVP and
              upcoming flagship architectures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <MagneticButton
              showFill={false}
              strength={0.25}
              onClick={toggleIndexMode}
              title="Toggle Editorial / Swiss Index (Shift+X)"
              className="border border-hairline bg-card px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
            >
              {indexMode === "swiss" ? (
                <>
                  <LayoutGrid className="h-3.5 w-3.5 text-teal" />
                  Editorial View
                </>
              ) : (
                <>
                  <List className="h-3.5 w-3.5 text-teal" />
                  Swiss Index
                </>
              )}
            </MagneticButton>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              R&amp;D Prototypes · Active &amp; Upcoming
            </span>
          </div>
        </div>

        {/* Content: Editorial Cards OR Swiss Index Table */}
        <div ref={gridRef} className="mt-14">
          {indexMode === "swiss" ? (
            <div className="overflow-x-auto border-t border-hairline">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <th className="py-3 pr-4 font-normal">ID</th>
                    <th className="py-3 pr-4 font-normal">Project Title</th>
                    <th className="py-3 pr-4 font-normal">Status</th>
                    <th className="py-3 pr-4 font-normal">Key Stack</th>
                    <th className="py-3 pr-4 font-normal">Media</th>
                    <th className="py-3 text-right font-normal">Case Study</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {engineeringProjects.map((project) => (
                    <tr
                      key={project.slug}
                      data-flip-item
                      className={cn(
                        "group transition-colors hover:bg-card",
                        project.featured && "bg-amber/[0.05]",
                      )}
                    >
                      <td className="py-5 pr-4 font-mono text-xs text-teal">{project.index}</td>
                      <td className="py-5 pr-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-teal"
                        >
                          {project.title}
                        </Link>
                      </td>
                      <td className="py-5 pr-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                        <span className={cn(project.featured && "font-semibold text-amber")}>
                          {project.statusBadge ?? project.accent.label}
                        </span>
                      </td>
                      <td className="py-5 pr-4 font-mono text-[10.5px] text-ink/80">
                        {project.domainTags.slice(0, 3).join(" · ")}
                      </td>
                      <td className="py-5 pr-4 font-mono text-[10.5px] text-muted">
                        {project.gallery.length > 0
                          ? `${project.gallery.length} Photos`
                          : "Blueprint / Upcoming"}
                      </td>
                      <td className="py-5 text-right">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-teal hover:underline"
                        >
                          Open <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-7">
              {/* Row 1: Built Hardware Prototypes (01–03) */}
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {builtPrototypes.map((project, idx) => (
                  <article
                    key={project.slug}
                    data-reveal
                    data-flip-item
                    data-reveal-delay={idx * 0.06}
                    className={cn(
                      "group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-card transition-colors duration-300",
                      project.accent.borderHoverClass,
                    )}
                  >
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-hairline bg-obsidian p-2.5">
                      <Link href={`/projects/${project.slug}`} className="block h-full w-full">
                        {project.heroImage ? (
                          <HardwareCalloutImage
                            src={project.heroImage.src}
                            alt={project.heroImage.alt}
                            revealImg
                            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          />
                        ) : (
                          <ProjectBlueprint
                            kind={project.blueprint ?? "evkart"}
                            tone="dark"
                            hideHeader
                          />
                        )}
                      </Link>

                      <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-snow backdrop-blur-xs">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: project.accent.dotColor }}
                        />
                        Prototype {project.index}
                      </span>

                      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-snow/90 backdrop-blur-xs">
                        <Camera className="h-3 w-3 text-teal-bright" />
                        {project.gallery.length} Photos
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between bg-card p-6 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink/80">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: project.accent.dotColor }}
                            />
                            {project.accent.label}
                          </span>
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                            R&amp;D Prototype
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                        </h3>

                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                          {project.intro}
                        </p>

                        <ProjectTags project={project} />
                      </div>

                      <div className="mt-6 border-t border-hairline pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex w-full items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-teal"
                        >
                          <span>Explore Technical Case Study</span>
                          <ArrowRight className="h-4 w-4 text-teal transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Row 2: Active MVP Architecture (04 · NEXASENSE) & Standout Upcoming Flagship (05 · Electric Kart) */}
              {activeOrUpcoming.length > 0 && (
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                  {activeOrUpcoming.map((project) => {
                    const isFlagship = Boolean(project.featured);

                    if (isFlagship) {
                      return (
                        <article
                          key={project.slug}
                          data-reveal
                          data-flip-item
                          className="group flex flex-col overflow-hidden rounded-2xl border border-amber/40 bg-obsidian text-snow transition-colors duration-300 hover:border-amber/75 lg:col-span-7"
                        >
                          <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
                            <div className="relative flex flex-col justify-center overflow-hidden border-b border-line-dark bg-[#0A0D12] md:col-span-6 md:border-b-0 md:border-r">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="block w-full"
                              >
                                <ProjectBlueprint
                                  kind={project.blueprint ?? "evkart"}
                                  tone="dark"
                                  hideHeader
                                  className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                                />
                              </Link>
                              <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-amber/50 bg-obsidian/90 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-amber backdrop-blur-xs">
                                <Zap className="h-3 w-3" />
                                {project.statusBadge ?? "Upcoming Flagship"}
                              </span>
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 md:col-span-6">
                              <div>
                                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                                  <span className="font-semibold text-teal-bright">
                                    Project {project.index} · Mega Project
                                  </span>
                                  <span className="text-amber">In Sizing</span>
                                </div>

                                <h3 className="mt-3.5 text-2xl font-semibold leading-tight tracking-tight text-snow transition-colors group-hover:text-teal-bright">
                                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-mist">
                                  {project.intro}
                                </p>

                                <p className="mt-4 rounded-xl border border-dashed border-amber/35 bg-amber/[0.06] px-3 py-2 font-mono text-[10px] leading-relaxed text-snow/80">
                                  In Sizing / Pre-Bench Validation · No fabrication photos yet —
                                  build log upcoming.
                                </p>

                                <ProjectTags project={project} dark />
                              </div>

                              <div className="mt-6 border-t border-line-dark pt-4">
                                <MagneticButton
                                  href={`/projects/${project.slug}`}
                                  strength={0.26}
                                  fillClassName="bg-amber"
                                  className="w-full justify-between border border-teal-bright/40 bg-teal px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors"
                                >
                                  <span>Explore Flagship Architecture</span>
                                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </MagneticButton>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    }

                    return (
                      <article
                        key={project.slug}
                        data-reveal
                        data-flip-item
                        className={cn(
                          "group flex flex-col overflow-hidden rounded-2xl border border-teal/30 bg-card transition-colors duration-300 lg:col-span-5",
                          project.accent.borderHoverClass,
                        )}
                      >
                        <div className="relative overflow-hidden border-b border-hairline bg-obsidian">
                          <Link href={`/projects/${project.slug}`} className="block w-full">
                            <ProjectBlueprint
                              kind={project.blueprint ?? "nexasense"}
                              tone="dark"
                              hideHeader
                              className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                            />
                          </Link>
                          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-teal-bright/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-teal-bright backdrop-blur-xs">
                            <Cpu className="h-3 w-3" />
                            {project.statusBadge ?? "In Development"}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                          <div>
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                              <span className="text-teal">
                                Project {project.index} · {project.accent.label}
                              </span>
                              <span className="text-muted">MVP Build</span>
                            </div>

                            <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                            </h3>

                            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                              {project.intro}
                            </p>

                            <ProjectTags project={project} />
                          </div>

                          <div className="mt-6 border-t border-hairline pt-4">
                            <MagneticButton
                              href={`/projects/${project.slug}`}
                              showFill={false}
                              strength={0.22}
                              className="w-full justify-between border border-hairline bg-paper px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
                            >
                              <span>Explore System Architecture</span>
                              <ArrowRight className="h-4 w-4 text-teal transition-transform duration-300 group-hover:translate-x-1" />
                            </MagneticButton>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
