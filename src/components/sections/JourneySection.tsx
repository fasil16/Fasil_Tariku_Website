"use client";

import { ArrowUpRight, Award, FileCheck2, GraduationCap, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  contact,
  education,
  experience,
  fellowships,
  type Experience,
} from "@/data/portfolio";
import { evidenceById, MAKERSPACE_TEAM_PHOTO, type EvidenceItem } from "@/data/evidence";
import { certToPhoto, getCertsByIds } from "@/data/certificates";
import { cn, useScrollTo } from "@/lib/client-utils";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import CursorSpotlight from "@/components/layout/CursorSpotlight";
import MagneticButton from "@/components/layout/MagneticButton";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";
import CredentialsArchiveModal from "@/components/ui/CredentialsArchiveModal";
import { useStudio } from "@/components/providers/StudioProvider";

const SUBSECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "fellowships", label: "Fellowships & Awards" },
  { id: "education", label: "Education" },
] as const;

const FELLOWSHIP_EVIDENCE_IDS = [
  "fellowship-bruh",
  "fellowship-tom",
  "fellowship-ovsi",
  "fellowship-tot",
] as const;

const EDUCATION_EVIDENCE_IDS = ["edu-msc", "edu-bsc", "edu-tvet"] as const;

function buildExperienceEvidence(item: Experience): EvidenceItem {
  const isMakerspace = item.role.toLowerCase().includes("makerspace");
  const isCoach = item.role.toLowerCase().includes("business coach");
  const docs = isMakerspace
    ? getCertsByIds(["bitec-cnc-laser-3d", "abic-giz-lab-supervision", "bitec-ovsi-delta-medtech"]).map(certToPhoto)
    : isCoach
      ? getCertsByIds(["bdu60-startups-mentorship", "seed-cohort5-branding", "fao-un-tot-2023"]).map(certToPhoto)
      : undefined;

  return {
    id: `exp-${item.role}`,
    kind: "Experience",
    status: docs ? "verified-document" : "verified-summary",
    title: item.role,
    issuer: item.org,
    period: item.period,
    summary: item.description,
    details: [
      { label: "Organization", value: item.org },
      { label: "Period", value: item.period },
      ...(item.location ? [{ label: "Location", value: item.location }] : []),
      { label: "Focus Areas", value: item.tags.join(" · ") },
    ],
    ...(isMakerspace ? { photos: [MAKERSPACE_TEAM_PHOTO] } : {}),
    ...(docs ? { documents: docs } : {}),
    links: [
      {
        label: "Verify on LinkedIn",
        url: contact.linkedin,
        external: true,
      },
    ],
    verificationNote: docs
      ? "Supported by official BiTec / BiT-BDU recognition certificates and real Makerspace documentation."
      : "Role summary verified from Fasil's CV and LinkedIn record. Institutional reference letters are available upon direct request.",
  };
}

export default function JourneySection() {
  const [active, setActive] = useState<string>("experience");
  const [evidence, setEvidence] = useState<EvidenceItem | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const { indexMode } = useStudio();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    return () => ctx.revert();
  }, []);

  // Live scroll-spy for sticky left-column nav pills
  useEffect(() => {
    const els = SUBSECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <CursorSpotlight id="journey" as="section" className="bg-obsidian text-snow" size={680}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="micro text-teal-bright">Journey · Addis Ababa &amp; Bahir Dar</p>
              <h2 className="display-tight mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-snow">
                Laboratory, Academic &amp; Venture Leadership
              </h2>
              <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-mist sm:text-[15px]">
                Lab Supervisor at SiT in Addis Ababa. Former BDU lecturer building medical devices,
                open-source fabrication tools, and mentoring ventures.
              </p>

              {/* Scroll-spy nav pills */}
              <nav
                aria-label="Journey sections"
                className="mt-8 flex flex-row flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1.5"
              >
                {SUBSECTIONS.map((s) => {
                  const isActive = active === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollTo(`#${s.id}`)}
                      className={cn(
                        "group inline-flex items-center gap-3 rounded-full py-1.5 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors lg:rounded-none lg:py-2",
                        isActive ? "text-teal-bright" : "text-mist hover:text-snow",
                      )}
                    >
                      <span
                        className={cn(
                          "hidden h-px transition-all duration-300 lg:inline-block",
                          isActive
                            ? "w-12 bg-teal-bright"
                            : "w-5 bg-line-dark group-hover:w-8 group-hover:bg-mist",
                        )}
                      />
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Quick links including Telegram @FA16AD + seamless two-tier Download CV */}
              <div className="mt-10 flex flex-col gap-5 border-t border-line-dark pt-7">
                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={contact.telegram}
                    external
                    showFill={false}
                    strength={0.28}
                    ariaLabel={`Telegram ${contact.telegramHandle}`}
                    className="h-10 border border-line-dark bg-elevated px-3.5 font-mono text-[11px] text-snow/90 transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{contact.telegramHandle}</span>
                  </MagneticButton>
                  <MagneticButton
                    href={contact.linkedin}
                    external
                    showFill={false}
                    strength={0.28}
                    ariaLabel="LinkedIn profile"
                    className="h-10 w-10 border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton
                    href={contact.youtube}
                    external
                    showFill={false}
                    strength={0.28}
                    ariaLabel="YouTube channel"
                    className="h-10 w-10 border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton
                    href={`mailto:${contact.emails[0]}`}
                    showFill={false}
                    strength={0.28}
                    ariaLabel="Send email"
                    className="h-10 w-10 border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <Mail className="h-4 w-4" />
                  </MagneticButton>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <DownloadCvButton />
                  <MagneticButton
                    strength={0.3}
                    fillClassName="bg-teal"
                    onClick={() => setArchiveOpen(true)}
                    className="border border-line-dark bg-elevated px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-snow/90 transition-colors hover:border-teal-bright/60 hover:text-white"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-teal-bright transition-colors group-hover:text-white" />
                    Proof Archive (24)
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Right Column */}
          <div ref={contentRef} className="space-y-24 lg:col-span-8">
            {/* Subsection A: Experience */}
            <div id="experience" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-bright" />
                01 · Experience
              </p>

              {indexMode === "swiss" ? (
                <div className="divide-y divide-line-dark border-t border-line-dark">
                  {experience.map((item) => (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => setEvidence(buildExperienceEvidence(item))}
                      className="group grid w-full cursor-pointer grid-cols-1 gap-2 py-4 text-left transition-colors hover:bg-elevated/60 sm:grid-cols-12 sm:items-center sm:px-2"
                    >
                      <span className="font-mono text-[10.5px] text-mist sm:col-span-3">
                        {item.period}
                      </span>
                      <span className="text-sm font-semibold text-snow transition-colors group-hover:text-teal-bright sm:col-span-5">
                        {item.role}
                      </span>
                      <span className="font-mono text-[10.5px] text-mist sm:col-span-3">
                        {item.location || "Bahir Dar, ET"}
                      </span>
                      <span className="flex justify-end text-teal-bright sm:col-span-1">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
              <div className="group/list space-y-4">
                {experience.map((item, i) => (
                  <button
                    key={item.role}
                    type="button"
                    data-reveal
                    data-reveal-delay={i * 0.04}
                    onClick={() => setEvidence(buildExperienceEvidence(item))}
                    className={cn(
                      "group grid w-full cursor-pointer grid-cols-1 gap-4 rounded-2xl border p-6 text-left transition-all duration-300 hover-device:group-hover/list:opacity-65 hover-device:hover:!opacity-100 sm:grid-cols-12 sm:p-7",
                      item.current
                        ? "border-teal-bright/40 bg-teal-bright/[0.04] hover-device:hover:border-teal-bright/70 hover-device:hover:bg-elevated"
                        : "border-line-dark/70 bg-elevated/40 hover-device:hover:border-teal-bright/35 hover-device:hover:bg-elevated",
                    )}
                  >
                    <div className="space-y-2 sm:col-span-3 sm:pt-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist">
                        {item.period}
                      </p>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                          Current · Addis Ababa
                        </span>
                      )}
                    </div>
                    <div className="sm:col-span-9">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-semibold tracking-tight text-snow transition-colors group-hover:text-teal-bright">
                          {item.role}
                        </h3>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-teal-bright opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </div>
                      <p className="mt-1 font-mono text-xs text-mist">
                        {item.org}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-snow/80">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-teal-bright/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-teal-bright"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              )}
            </div>

            {/* Subsection B: Fellowships, Awards & Global Collaborations */}
            <div id="fellowships" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <Award className="h-3.5 w-3.5 text-amber" />
                02 · Fellowships, Awards &amp; Global Collaborations
              </p>

              <div className="group/list grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fellowships.map((f, i) => {
                  const evId = FELLOWSHIP_EVIDENCE_IDS[i];
                  const ev = evId ? evidenceById[evId] : null;
                  return (
                    <button
                      key={f.title}
                      type="button"
                      data-reveal
                      data-reveal-delay={i * 0.05}
                      onClick={() => ev && setEvidence(ev)}
                      className={cn(
                        "group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 hover-device:group-hover/list:opacity-65 hover-device:hover:!opacity-100",
                        f.highlight
                          ? "border-amber/35 bg-amber/[0.05] hover-device:hover:border-amber/60"
                          : "border-line-dark/70 bg-elevated/40 hover-device:hover:border-teal-bright/35 hover-device:hover:bg-elevated",
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={cn(
                              "font-mono text-[10px] uppercase tracking-[0.14em]",
                              f.highlight ? "text-amber" : "text-teal-bright",
                            )}
                          >
                            {f.meta}
                          </p>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-teal-bright opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </div>
                        <h3 className="mt-2.5 text-base font-semibold leading-snug tracking-tight text-snow transition-colors group-hover:text-teal-bright sm:text-lg">
                          {f.title}
                        </h3>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-mist">
                          {f.description}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {f.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-line-dark bg-obsidian/60 px-2.5 py-0.5 font-mono text-[10px] text-snow/75"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-teal-bright">
                          {ev?.status === "verified-media" || ev?.status === "verified-document"
                            ? "View Proof"
                            : "View Record"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subsection C: Education & Certifications */}
            <div id="education" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <GraduationCap className="h-3.5 w-3.5 text-teal-bright" />
                03 · Education &amp; Certifications
              </p>

              <div className="divide-y divide-line-dark overflow-hidden rounded-2xl border border-line-dark bg-elevated/40">
                {education.map((edu, i) => {
                  const evId = EDUCATION_EVIDENCE_IDS[i];
                  const ev = evId ? evidenceById[evId] : null;
                  const hasDoc = ev?.status === "verified-document";

                  return (
                    <button
                      key={edu.degree}
                      type="button"
                      data-reveal
                      data-reveal-delay={i * 0.05}
                      onClick={() => ev && setEvidence(ev)}
                      className="group grid w-full cursor-pointer grid-cols-1 gap-2 p-6 text-left transition-colors hover:bg-elevated sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <span className="font-mono text-[11px] text-mist sm:col-span-3">
                        {edu.period}
                      </span>
                      <div className="sm:col-span-5">
                        <h3 className="text-base font-semibold tracking-tight text-snow transition-colors group-hover:text-teal-bright">
                          {edu.degree}
                        </h3>
                        <p className="mt-0.5 text-sm text-mist">{edu.school}</p>
                      </div>
                      <div className="flex flex-col items-start gap-1 sm:col-span-4 sm:items-end sm:text-right">
                        <p className="font-mono text-[11px] text-teal-bright">{edu.result}</p>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em]",
                            hasDoc ? "text-amber" : "text-mist group-hover:text-teal-bright",
                          )}
                        >
                          {hasDoc ? (
                            <>
                              <FileCheck2 className="h-3 w-3" /> Official Letter Attached
                            </>
                          ) : (
                            <>
                              View Credential <ArrowUpRight className="h-3 w-3" />
                            </>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mist transition-colors hover:text-teal-bright"
                >
                  Full academic history on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EvidenceDrawer item={evidence} onClose={() => setEvidence(null)} />
      <CredentialsArchiveModal open={archiveOpen} onClose={() => setArchiveOpen(false)} />
    </CursorSpotlight>
  );
}
