"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { contact, education, experience, fellowships, profile } from "@/data/portfolio";
import { cn, useScrollTo } from "@/lib/client-utils";
import CursorSpotlight from "@/components/layout/CursorSpotlight";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import DownloadCvButton from "@/components/ui/DownloadCvButton";

const SUBSECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "fellowships", label: "Fellowships & Awards" },
  { id: "education", label: "Education" },
] as const;

export default function JourneySection() {
  const [active, setActive] = useState<string>("experience");
  const scrollTo = useScrollTo();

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
              <p className="mt-5 text-sm leading-relaxed text-mist sm:text-[15px]">
                {profile.bio}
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
                  <a
                    href={contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Telegram ${contact.telegramHandle}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-dark bg-elevated px-3.5 font-mono text-[11px] text-snow/90 transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    <span>{contact.telegramHandle}</span>
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contact.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube channel"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    aria-label="Send email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-elevated text-mist transition-colors hover:border-teal-bright/50 hover:text-teal-bright"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>

                <div>
                  <DownloadCvButton />
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Right Column */}
          <div className="space-y-24 lg:col-span-8">
            {/* Subsection A: Experience */}
            <div id="experience" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-bright" />
                01 · Experience
              </p>

              <div className="group/list space-y-4">
                {experience.map((item, i) => (
                  <motion.article
                    key={item.role}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "group grid grid-cols-1 gap-4 rounded-2xl border p-6 transition-all duration-300 hover-device:group-hover/list:opacity-55 hover-device:hover:!opacity-100 sm:grid-cols-12 sm:p-7",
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
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                          Current · Addis Ababa
                        </span>
                      )}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-lg font-semibold tracking-tight text-snow transition-colors group-hover:text-teal-bright">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-mist">
                        {item.org}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-snow/80">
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
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Subsection B: Fellowships, Awards & Global Collaborations */}
            <div id="fellowships" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <Award className="h-3.5 w-3.5 text-amber" />
                02 · Fellowships, Awards &amp; Global Collaborations
              </p>

              <div className="group/list grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fellowships.map((f, i) => (
                  <motion.article
                    key={f.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover-device:group-hover/list:opacity-55 hover-device:hover:!opacity-100",
                      f.highlight
                        ? "border-amber/35 bg-amber/[0.05] hover-device:hover:border-amber/60"
                        : "border-line-dark/70 bg-elevated/40 hover-device:hover:border-teal-bright/35 hover-device:hover:bg-elevated",
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.14em]",
                          f.highlight ? "text-amber" : "text-teal-bright",
                        )}
                      >
                        {f.meta}
                      </p>
                      <h3 className="mt-2.5 text-base font-semibold leading-snug tracking-tight text-snow sm:text-lg">
                        {f.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mist">{f.description}</p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {f.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line-dark bg-obsidian/60 px-2.5 py-0.5 font-mono text-[10px] text-snow/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Subsection C: Education & Certifications */}
            <div id="education" className="scroll-mt-24">
              <p className="micro mb-6 flex items-center gap-2 text-mist">
                <GraduationCap className="h-3.5 w-3.5 text-teal-bright" />
                03 · Education &amp; Certifications
              </p>

              <div className="divide-y divide-line-dark rounded-2xl border border-line-dark bg-elevated/40">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-2 p-6 transition-colors hover:bg-elevated sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-[11px] text-mist sm:col-span-3">
                      {edu.period}
                    </span>
                    <div className="sm:col-span-5">
                      <h3 className="text-base font-semibold tracking-tight text-snow">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-mist">{edu.school}</p>
                    </div>
                    <p className="font-mono text-[11px] text-teal-bright sm:col-span-4 sm:text-right">
                      {edu.result}
                    </p>
                  </motion.div>
                ))}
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
    </CursorSpotlight>
  );
}
