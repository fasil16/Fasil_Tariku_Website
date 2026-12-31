import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  engineeringProjects,
  getEngineeringProjectBySlug,
} from "@/data/engineeringProjects";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import ProjectGallery from "@/components/ui/ProjectGallery";
import MagneticButton from "@/components/layout/MagneticButton";
import HardwareCalloutImage from "@/components/ui/HardwareCalloutImage";
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";
import ProjectFloatingPill from "@/components/ui/ProjectFloatingPill";
import CleanSliceSandbox from "@/components/sandboxes/CleanSliceSandbox";
import ColourMixingSandbox from "@/components/sandboxes/ColourMixingSandbox";

const SECTION_NAV = [
  { id: "overview", num: "01", label: "Project Overview" },
  { id: "problem", num: "02", label: "Problem Addressed" },
  { id: "architecture", num: "03", label: "System Architecture" },
  { id: "how-it-works", num: "04", label: "How It Works" },
  { id: "hardware", num: "05", label: "Hardware Components" },
  { id: "software", num: "06", label: "Software & Tech" },
  { id: "features", num: "07", label: "Key Features" },
  { id: "innovation", num: "08", label: "Innovation & Apps" },
  { id: "gallery", num: "09", label: "Project Gallery" },
] as const;

export function generateStaticParams() {
  return engineeringProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getEngineeringProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Technical Case Study`,
    description: project.intro,
    openGraph: {
      title: `${project.title} · ${profile.shortName}`,
      description: project.intro,
    },
  };
}

function ExperimentalBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber/50 bg-amber/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-ink">
      <FlaskConical className="h-2.5 w-2.5 text-amber" />
      Experimental
    </span>
  );
}

function SectionHeader({
  id,
  num,
  title,
}: {
  id: string;
  num: string;
  title: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 border-b border-hairline pb-3">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-teal">
        Section {num}
      </p>
      <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default async function EngineeringProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getEngineeringProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = engineeringProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    engineeringProjects[(currentIdx - 1 + engineeringProjects.length) % engineeringProjects.length];
  const nextProject = engineeringProjects[(currentIdx + 1) % engineeringProjects.length];

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Top Minimal Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href="/#engineering-projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-teal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Engineering Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href="#gallery"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
            >
              <Camera className="h-3.5 w-3.5 text-teal" />
              <span>
                {project.gallery.length > 0
                  ? `Gallery (${project.gallery.length})`
                  : "Build Log · Upcoming"}
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="border-b border-hairline bg-card">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Title & Metadata */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                  Project {project.index} / 0{engineeringProjects.length}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]",
                    project.accent.badgeClass,
                  )}
                >
                  {project.statusBadge ?? project.accent.label}
                </span>
              </div>

              <h1 className="display-tight mt-4 text-[clamp(2.1rem,4.5vw,3.6rem)] font-semibold text-ink">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {project.intro}
              </p>

              {/* Prototype status callout */}
              <div className="mt-6 rounded-xl border border-hairline bg-paper px-4 py-3 font-mono text-[11px] leading-relaxed text-ink/85">
                <span className="font-semibold uppercase tracking-[0.1em] text-teal">
                  Classification:{" "}
                </span>
                {project.classification} — {project.statusNote}
              </div>

              {/* Domain tags */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.domainTags.map((tag) => {
                  const exp = tag.toLowerCase().includes("experimental");
                  return (
                    <li
                      key={tag}
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
                        exp
                          ? "border-amber/50 bg-amber/15 font-semibold text-ink"
                          : "border-hairline bg-paper text-ink/85",
                      )}
                    >
                      {tag}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton
                  href="#architecture"
                  strength={0.28}
                  fillClassName="bg-teal"
                  className="bg-obsidian px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-snow transition-colors"
                >
                  System Architecture
                </MagneticButton>
                <MagneticButton
                  href="#gallery"
                  strength={0.28}
                  showFill={false}
                  className="border border-hairline bg-paper px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
                >
                  <Camera className="h-3.5 w-3.5 text-teal" />
                  {project.gallery.length > 0
                    ? `View All ${project.gallery.length} Photos`
                    : "Architecture & Build Log"}
                </MagneticButton>
              </div>
            </div>

            {/* Hero Hardware Photograph or CAD Architecture Blueprint */}
            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-hairline bg-obsidian shadow-[0_24px_60px_-24px_rgba(17,19,23,0.3)]">
                {project.heroImage ? (
                  <>
                    <div className="flex aspect-[4/3] w-full items-center justify-center p-3">
                      <HardwareCalloutImage
                        src={project.heroImage.src}
                        alt={project.heroImage.alt}
                        loading="eager"
                      />
                    </div>
                    <figcaption className="border-t border-line-dark bg-elevated px-4 py-3 font-mono text-[10.5px] leading-relaxed text-mist">
                      {project.heroImage.caption}
                    </figcaption>
                  </>
                ) : (
                  <>
                    <ProjectBlueprint kind={project.blueprint ?? "evkart"} tone="dark" />
                    <figcaption className="border-t border-line-dark bg-elevated px-4 py-3 font-mono text-[10.5px] leading-relaxed text-mist">
                      {project.galleryNotice ??
                        "System architecture schematic — fabrication photos will be added once bench milestones complete."}
                    </figcaption>
                  </>
                )}
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Main 9-Section Technical Body + Sticky Desktop Jump-Nav */}
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        {/* Compact Mobile/Tablet Collapsible Jump-Nav */}
        <details className="mb-10 rounded-2xl border border-hairline bg-card p-4 lg:hidden">
          <summary className="cursor-pointer font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
            Jump to Technical Section (01 — 09)
          </summary>
          <nav aria-label="Technical sections" className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SECTION_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-2.5 rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-[11px] text-ink/85 hover:border-teal hover:text-teal"
              >
                <span className="text-teal">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </details>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Sidebar Jump-Nav */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-2xl border border-hairline bg-card p-5">
              <p className="micro border-b border-hairline pb-3 text-muted">
                Case Study Sections
              </p>
              <nav aria-label="Case study sections" className="mt-3 space-y-1">
                {SECTION_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-xs text-muted transition-colors hover:bg-paper hover:text-ink"
                  >
                    <span className="font-mono text-[10.5px] font-semibold text-teal">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* 9 Mandatory Technical Sections in Exact Order */}
          <main className="space-y-16 lg:col-span-9">
            {/* 1. Project Overview */}
            <section aria-labelledby="overview">
              <SectionHeader id="overview" num="01" title="Project Overview" />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                {project.overview.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 2. Problem Addressed */}
            <section aria-labelledby="problem">
              <SectionHeader id="problem" num="02" title="Problem Addressed" />
              <div className="mt-6 space-y-4 rounded-2xl border border-hairline bg-card p-6 text-sm leading-relaxed text-ink/85 sm:p-7 sm:text-base">
                {project.problemAddressed.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 3. System Architecture */}
            <section aria-labelledby="architecture">
              <SectionHeader id="architecture" num="03" title="System Architecture" />
              <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
                {project.systemArchitecture.summary}
              </p>

              {/* Clean structured signal/data-flow diagram */}
              <div className="mt-6 rounded-2xl border border-line-dark bg-obsidian p-5 text-snow sm:p-7">
                <p className="micro mb-5 text-teal-bright">
                  Signal &amp; Subsystem Flow
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.systemArchitecture.flow.map((node, i) => (
                    <div
                      key={node.label}
                      className={cn(
                        "relative flex flex-col justify-between rounded-xl border p-4",
                        node.experimental
                          ? "border-amber/45 bg-amber/[0.08]"
                          : "border-line-dark bg-elevated/80",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-teal-bright">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {node.experimental && (
                          <span className="rounded-full border border-amber/50 bg-amber/20 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-amber">
                            Experimental
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 text-sm font-semibold text-snow">
                        {node.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-mist">
                        {node.role}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Integrated Disciplines */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line-dark pt-5">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
                    Disciplines:
                  </span>
                  {project.systemArchitecture.disciplines.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-teal-bright/30 bg-teal-bright/10 px-3 py-1 font-mono text-[10px] text-teal-bright"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. How It Works */}
            <section aria-labelledby="how-it-works">
              <SectionHeader id="how-it-works" num="04" title="How It Works" />
              <ol className="mt-6 space-y-4">
                {project.howItWorks.map((step) => (
                  <li
                    key={step.step}
                    className={cn(
                      "grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-12 sm:items-start sm:gap-5 sm:p-6",
                      step.experimental
                        ? "border-amber/40 bg-amber/[0.06]"
                        : "border-hairline bg-card",
                    )}
                  >
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-teal sm:col-span-1 sm:pt-0.5">
                      {step.step}
                    </span>
                    <div className="sm:col-span-11">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-semibold tracking-tight text-ink">
                          {step.title}
                        </h3>
                        {step.experimental && <ExperimentalBadge />}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Interactive Conceptual Engineering Sandboxes */}
              {project.slug === "cleanslice-autonomous-cleaning-robot" && (
                <div className="mt-8">
                  <CleanSliceSandbox />
                </div>
              )}
              {project.slug === "ai-colour-mixing-machine" && (
                <div className="mt-8">
                  <ColourMixingSandbox />
                </div>
              )}
            </section>

            {/* 5. Hardware Components */}
            <section aria-labelledby="hardware">
              <SectionHeader id="hardware" num="05" title="Hardware Components" />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.hardwareComponents.map((comp) => (
                  <div
                    key={comp.name}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-5",
                      comp.experimental
                        ? "border-amber/40 bg-amber/[0.06]"
                        : "border-hairline bg-card",
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal">
                          <Cpu className="h-3.5 w-3.5" />
                          {comp.subsystem}
                        </span>
                        {comp.experimental && <ExperimentalBadge />}
                      </div>
                      <h3 className="mt-2.5 text-base font-semibold tracking-tight text-ink">
                        {comp.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {comp.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Software and Technologies */}
            <section aria-labelledby="software">
              <SectionHeader id="software" num="06" title="Software and Technologies" />
              <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-card">
                <dl className="divide-y divide-hairline">
                  {project.softwareAndTech.map((sw) => (
                    <div
                      key={sw.name}
                      className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <dt className="sm:col-span-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink">{sw.name}</span>
                          {sw.experimental && <ExperimentalBadge />}
                        </div>
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-teal">
                          {sw.group}
                        </span>
                      </dt>
                      <dd className="text-sm leading-relaxed text-muted sm:col-span-8">
                        {sw.role}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* 7. Key Features and Capabilities */}
            <section aria-labelledby="features">
              <SectionHeader
                id="features"
                num="07"
                title="Key Features and Capabilities"
              />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.keyFeatures.map((feat) => {
                  const exp = feat.status === "Experimental";
                  return (
                    <div
                      key={feat.title}
                      className={cn(
                        "rounded-2xl border p-5",
                        exp
                          ? "border-amber/45 bg-amber/[0.07]"
                          : "border-hairline bg-card",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {exp ? (
                          <ExperimentalBadge />
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-teal">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Core Prototype
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-base font-semibold tracking-tight text-ink">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 8. Engineering Innovation and Applications */}
            <section aria-labelledby="innovation">
              <SectionHeader
                id="innovation"
                num="08"
                title="Engineering Innovation and Applications"
              />
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-hairline bg-card p-6">
                  <p className="micro flex items-center gap-2 text-teal">
                    <Lightbulb className="h-3.5 w-3.5 text-amber" />
                    Engineering Innovation
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.innovationAndApplications.innovation.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-hairline bg-card p-6">
                  <p className="micro flex items-center gap-2 text-muted">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal" />
                    Target Applications
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.innovationAndApplications.applications.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 9. Project Gallery */}
            <section aria-labelledby="gallery">
              <SectionHeader id="gallery" num="09" title="Project Gallery" />
              {project.gallery.length > 0 ? (
                <>
                  <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">
                    All {project.gallery.length} authentic hardware photographs for this prototype.
                    Click or tap any image to inspect full-frame inside the Lightbox viewer.
                  </p>
                  <ProjectGallery photos={project.gallery} projectTitle={project.title} />
                </>
              ) : (
                <div className="mt-6 overflow-hidden rounded-2xl border border-dashed border-ink/25 bg-card">
                  <div className="grid grid-cols-1 items-center md:grid-cols-12">
                    <div className="bg-obsidian md:col-span-6">
                      <ProjectBlueprint kind={project.blueprint ?? "evkart"} tone="dark" />
                    </div>
                    <div className="space-y-3 p-6 sm:p-8 md:col-span-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/45 bg-amber/12 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-ink">
                        <FlaskConical className="h-3 w-3 text-amber" />
                        {project.statusBadge ?? "Build Log Upcoming"}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {project.tier === "upcoming-flagship"
                          ? "In Sizing / Pre-Bench Validation"
                          : "Active Architecture & MVP Development"}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {project.galleryNotice ??
                          "No fabrication photos yet — build log upcoming."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Prev / Next Case Study Navigation */}
            <nav
              aria-label="Adjacent engineering projects"
              className="grid grid-cols-1 gap-4 border-t border-hairline pt-10 sm:grid-cols-2"
            >
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col gap-1.5 rounded-2xl border border-hairline bg-card p-5 transition-colors hover:border-teal"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous Prototype
                </span>
                <span className="text-base font-semibold tracking-tight text-ink group-hover:text-teal">
                  {prevProject.index} · {prevProject.shortTitle}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-end gap-1.5 rounded-2xl border border-hairline bg-card p-5 text-right transition-colors hover:border-teal"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Next Prototype
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="text-base font-semibold tracking-tight text-ink group-hover:text-teal">
                  {nextProject.index} · {nextProject.shortTitle}
                </span>
              </Link>
            </nav>
          </main>
        </div>
      </div>

      <ProjectFloatingPill
        nextSlug={nextProject.slug}
        nextLabel={`${nextProject.index} · ${nextProject.shortTitle}`}
      />
    </div>
  );
}
