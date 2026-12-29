import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  communityBadges,
  contact,
  currentProjects,
  education,
  experience,
  fellowships,
  metrics,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import PrintCvButton from "@/components/ui/PrintCvButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Printable CV for ${profile.name} — ${profile.currentRole}, Electromechanical Engineer & Medical Device Innovator based in ${profile.location}.`,
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-paper px-4 py-8 text-ink sm:px-8 sm:py-12 print:bg-white print:p-0">
      {/* Screen-only toolbar */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <PrintCvButton />
      </div>

      {/* Printable CV sheet */}
      <article className="mx-auto max-w-4xl rounded-2xl border border-hairline bg-white p-6 shadow-sm sm:p-10 lg:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-ink pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">
            {profile.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {profile.location} · {profile.coordinates}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-ink/85">
            <a href={`mailto:${contact.emails[0]}`} className="hover:text-teal">
              {contact.emails[0]}
            </a>
            <a href={`mailto:${contact.emails[1]}`} className="hover:text-teal">
              {contact.emails[1]}
            </a>
            <a href={contact.phoneHref} className="hover:text-teal">
              {contact.phone}
            </a>
            <a
              href={contact.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-teal"
            >
              Telegram: {contact.telegramHandle}
              <ArrowUpRight className="h-3 w-3 print:hidden" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-teal"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3 print:hidden" />
            </a>
            <a
              href={contact.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-teal"
            >
              YouTube
              <ArrowUpRight className="h-3 w-3 print:hidden" />
            </a>
          </div>
        </header>

        {/* Summary & KPIs */}
        <section className="mt-6">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Profile Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">{profile.subcopy}</p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.value} className="rounded-lg border border-hairline bg-paper/50 p-3 print:bg-white">
                <p className="font-mono text-sm font-semibold text-ink">{m.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Experience
          </h2>
          <div className="mt-4 space-y-5">
            {experience.map((item) => (
              <div key={item.role} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-sm font-semibold text-ink">{item.role}</h3>
                  <span className="font-mono text-[11px] text-muted">{item.period}</span>
                </div>
                <p className="font-mono text-[11px] text-teal">
                  {item.org}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/80">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Education &amp; Certifications
          </h2>
          <div className="mt-4 space-y-3">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex break-inside-avoid flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="text-sm font-semibold text-ink">{edu.degree}</h3>
                  <p className="text-xs text-muted">{edu.school}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[11px] text-muted">{edu.period}</p>
                  <p className="font-mono text-[11px] font-medium text-teal">{edu.result}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fellowships & Awards */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Fellowships, Awards &amp; Global Collaborations
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fellowships.map((f) => (
              <div key={f.title} className="break-inside-avoid">
                <h3 className="text-xs font-semibold text-ink">{f.title}</h3>
                <p className="font-mono text-[10px] text-teal">{f.meta}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Selected Engineering Projects
          </h2>
          <div className="mt-4 space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-xs font-semibold text-ink">
                    {p.index}. {p.title}
                  </h3>
                  <span className="font-mono text-[10px] text-muted">{p.period}</span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-ink/80">{p.summary}</p>
                <p className="mt-0.5 font-mono text-[10px] text-teal">{p.keyMetric}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Active Lab Builds */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Current Lab Focus (SiT, Addis Ababa)
          </h2>
          <div className="mt-4 space-y-3">
            {currentProjects.map((c) => (
              <div key={c.id} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-xs font-semibold text-ink">{c.title}</h3>
                  <span className="font-mono text-[10px] text-muted">
                    {c.status} · {c.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-ink/80">{c.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-8">
          <h2 className="border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
            Multidisciplinary Toolkit
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.code} className="break-inside-avoid">
                <h3 className="font-mono text-[11px] font-semibold text-ink">{g.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{g.skills.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Community Service & References */}
        <footer className="mt-8 break-inside-avoid border-t border-hairline pt-5">
          <p className="text-xs text-ink/80">
            <strong className="font-semibold">Community Service:</strong>{" "}
            {communityBadges.join(" · ")}
          </p>
          <p className="mt-2 font-mono text-[10px] text-muted">{contact.referencesNote}</p>
        </footer>
      </article>
    </div>
  );
}
