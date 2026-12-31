"use client";

import { Mail, Quote, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { endorsements } from "@/data/certificates";
import { contact } from "@/data/portfolio";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import MagneticButton from "@/components/layout/MagneticButton";
import { TelegramIcon } from "@/components/ui/BrandIcons";

/**
 * Institutional Endorsements section summarizing senior recommendation letters
 * with verbatim quotes & titles ONLY (zero private phone numbers, emails, or IDs).
 */
export default function EndorsementsSection() {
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
      id="endorsements"
      ref={sectionRef}
      aria-labelledby="endorsements-heading"
      className="border-t border-hairline bg-paper pb-16 pt-16 text-ink sm:pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="micro flex items-center gap-2 text-teal">
              <ShieldCheck className="h-3.5 w-3.5 text-amber" />
              Senior Institutional Endorsements
            </p>
            <h2
              id="endorsements-heading"
              className="display-tight mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold text-ink"
            >
              Endorsed by Academic &amp; Engineering Leaders
            </h2>
          </div>

          <p className="max-w-xs font-mono text-[10.5px] leading-relaxed text-muted">
            Excerpted from signed letters. Contacts withheld for privacy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {endorsements.map((item, idx) => (
            <blockquote
              key={item.id}
              data-reveal
              data-reveal-delay={idx * 0.08}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-card p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper text-teal">
                    <Quote className="h-4 w-4" />
                  </span>
                  <span className="rounded-full border border-hairline bg-paper px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    {item.date}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-ink/90 sm:text-[15.5px]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {item.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-hairline bg-paper px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="mt-7 flex flex-col justify-between gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-base font-semibold tracking-tight text-ink">{item.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-teal">{item.role}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-muted">{item.organization}</p>
                </div>
                <div className="flex items-center gap-2">
                  <MagneticButton
                    href={`mailto:${contact.emails[0]}?subject=${encodeURIComponent(`Signed Letter Request: ${item.name}`)}`}
                    showFill={false}
                    strength={0.26}
                    className="border border-hairline bg-paper px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-teal hover:text-teal"
                  >
                    <Mail className="h-3 w-3" /> Request Letter
                  </MagneticButton>
                  <MagneticButton
                    href={contact.telegram}
                    external
                    showFill={false}
                    strength={0.26}
                    ariaLabel={`Request via Telegram ${contact.telegramHandle}`}
                    className="h-7 w-7 border border-hairline bg-paper text-ink transition-colors hover:border-teal hover:text-teal"
                  >
                    <TelegramIcon className="h-3 w-3" />
                  </MagneticButton>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
