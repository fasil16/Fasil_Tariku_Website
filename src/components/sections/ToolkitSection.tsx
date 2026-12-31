"use client";

import { useEffect, useRef, useState } from "react";
import { engineeringProjects } from "@/data/engineeringProjects";
import { certToPhoto, getCertsByIds } from "@/data/certificates";
import { projects, skillGroups } from "@/data/portfolio";
import type { EvidenceItem } from "@/data/evidence";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";

function buildSkillEvidence(skill: string, groupTitle: string, groupCode: string): EvidenceItem {
  const token = skill.toLowerCase().split(/[ (/]/)[0];

  const matchedFlagship = engineeringProjects.filter((p) => {
    const hay = [
      p.title,
      p.intro,
      ...p.domainTags,
      ...p.hardwareComponents.map((h) => h.name),
      ...p.softwareAndTech.map((s) => s.name),
    ]
      .join(" ")
      .toLowerCase();
    return token.length > 2 && hay.includes(token);
  });

  const matchedBuilt = projects.filter((p) => {
    const hay = [p.title, p.summary, p.solution, ...p.specs.map((s) => `${s.label} ${s.value}`)]
      .join(" ")
      .toLowerCase();
    return token.length > 2 && hay.includes(token);
  });

  const links = matchedFlagship.map((p) => ({
    label: `View ${p.shortTitle} Case Study`,
    url: `/projects/${p.slug}`,
    external: false,
  }));

  const details = [
    { label: "Domain", value: `${groupTitle} (${groupCode})` },
    {
      label: "Flagship Prototypes",
      value: matchedFlagship.length
        ? matchedFlagship.map((p) => p.shortTitle).join(" · ")
        : "Cross-project toolkit capability",
    },
    {
      label: "Portfolio Builds",
      value: matchedBuilt.length
        ? matchedBuilt.map((p) => p.shortTitle).join(" · ")
        : "Applied across labs, teaching & mentoring",
    },
  ];

  const isFab = groupCode === "FAB-02" && ["cnc", "3d", "laser"].some((k) => token.includes(k));
  const isDesign = groupCode === "VIS-03";
  const isVenture = groupCode === "VEN-04";
  const documents = isFab
    ? getCertsByIds(["bitec-cnc-laser-3d", "bitec-ovsi-delta-medtech"]).map(certToPhoto)
    : isDesign
      ? getCertsByIds(["seed-cohort5-branding", "gew-2022-organizer-designer"]).map(certToPhoto)
      : isVenture
        ? getCertsByIds(["fao-un-tot-2023", "eu-bic-tot-2022", "giz-step-abic-2024", "bdu60-startups-mentorship"]).map(certToPhoto)
        : undefined;

  return {
    id: `skill-${skill}`,
    kind: "Toolkit",
    status: documents ? "verified-document" : matchedFlagship.length > 0 || matchedBuilt.length > 0 ? "verified-media" : "verified-summary",
    title: skill,
    issuer: `${groupTitle} · Fasil Tariku Wondafrash`,
    period: "Active Capability",
    summary: `Applied ${skill} across hands-on engineering prototypes, laboratory operations, academic teaching, or venture coaching documented in this portfolio.`,
    details,
    ...(documents ? { documents } : {}),
    links: links.length ? links : [{ label: "Open Engineering Projects", url: "#engineering-projects", external: false }],
    verificationNote: documents
      ? "Backed by official recognition and ToT certificates attached below."
      : matchedFlagship.length > 0
        ? "Linked directly to documented prototype case studies featuring authentic hardware photographs."
        : "Documented as part of Fasil's multidisciplinary engineering, makerspace, creative, and venture toolkit.",
  };
}

/** Clean 4-column architectural grid on light surface with clickable capability proof pills. */
export default function ToolkitSection() {
  const [selected, setSelected] = useState<EvidenceItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="toolkit"
      ref={sectionRef}
      aria-labelledby="toolkit-heading"
      className="border-b border-hairline bg-paper py-20 text-ink sm:py-28 lg:py-36"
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
            under one roof. Click any capability to inspect related work.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {skillGroups.map((group, idx) => (
            <div
              key={group.code}
              data-reveal
              data-reveal-delay={idx * 0.05}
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
                    <button
                      type="button"
                      onClick={() => setSelected(buildSkillEvidence(skill, group.title, group.code))}
                      className="inline-block cursor-pointer rounded-full border border-hairline bg-paper px-3 py-1.5 text-left text-xs text-ink/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal hover:bg-teal hover:text-white"
                    >
                      {skill}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-hairline/70 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {group.skills.length} capabilities
              </p>
            </div>
          ))}
        </div>
      </div>

      <EvidenceDrawer item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
