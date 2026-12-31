"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { androidApp, contact, profile } from "@/data/portfolio";
import { copyText } from "@/lib/client-utils";
import { gsap, prefersReducedMotion, setupScrollReveals } from "@/lib/gsap";
import CursorSpotlight from "@/components/layout/CursorSpotlight";
import LiveClock from "@/components/layout/LiveClock";
import MagneticButton from "@/components/layout/MagneticButton";
import { TelegramIcon } from "@/components/ui/BrandIcons";

interface ContactPillProps {
  label: string;
  value: string;
  onCopy: (value: string) => void;
  copied: boolean;
}

function ContactPill({ label, value, onCopy, copied }: ContactPillProps) {
  return (
    <button
      type="button"
      onClick={() => onCopy(value)}
      className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-line-dark bg-elevated/70 px-5 py-3.5 text-left transition-colors duration-300 hover:border-teal-bright/60 hover:bg-elevated"
      aria-label={`Copy ${label}: ${value}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{label}</span>
      <span className="font-mono text-xs text-snow sm:text-[13px]">{value}</span>
      <span className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-obsidian text-mist transition-colors group-hover:text-teal-bright">
        {copied ? (
          <Check className="h-3.5 w-3.5 text-teal-bright" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </span>
    </button>
  );
}

/**
 * Bold concave curved-edge dark footer & contact hub (Snellenberg signature finale)
 * featuring a GSAP ScrollTrigger scrubbed SVG curve morph into `#0E1116`.
 */
export default function Footer() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const curve = curvePathRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      setupScrollReveals(root);

      if (curve && !prefersReducedMotion()) {
        gsap.fromTo(
          curve,
          { attr: { d: "M0 0 Q720 120 1440 0 L1440 120 L0 120 Z" } },
          {
            attr: { d: "M0 0 Q720 20 1440 0 L1440 120 L0 120 Z" },
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "top 40%",
              scrub: 0.6,
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (value: string) => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopiedValue(value);
    window.setTimeout(() => {
      setCopiedValue((prev) => (prev === value ? null : prev));
    }, 2200);
  };

  return (
    <div id="contact" ref={rootRef} className="relative bg-paper">
      {/* Smooth concave curved transition scrubbed by GSAP ScrollTrigger */}
      <div className="relative -mb-px overflow-hidden leading-none" aria-hidden>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[56px] w-full sm:h-[88px] lg:h-[112px]"
        >
          <path
            ref={curvePathRef}
            d="M0 0 Q720 120 1440 0 L1440 120 L0 120 Z"
            fill="var(--color-obsidian)"
          />
        </svg>
      </div>

      <CursorSpotlight as="footer" className="bg-obsidian text-snow" size={760}>
        <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28">
          <div data-reveal className="max-w-4xl">
            <p className="micro flex items-center gap-2 text-teal-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Addis Ababa · Open to collaboration &amp; advisory
            </p>
            <h2 className="display-tight mt-5 text-[clamp(2.8rem,7.2vw,6.25rem)] font-semibold text-snow">
              Let&apos;s build something that matters.
            </h2>
          </div>

          {/* Horizontal divider + signature circular GSAP Magnetic Button */}
          <div className="relative my-16 flex items-center sm:my-20">
            <div className="h-px w-full bg-line-dark" />
            <div className="absolute right-4 sm:right-12 lg:right-20">
              <MagneticButton
                href={`mailto:${contact.emails[0]}`}
                className="h-32 w-32 bg-teal text-center text-obsidian sm:h-40 sm:w-40"
                fillClassName="bg-teal-bright"
                strength={0.4}
              >
                <span className="px-4 font-mono text-[11px] font-semibold uppercase leading-tight tracking-[0.1em] text-obsidian">
                  Start a<br />Conversation
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Direct open/copy contact pills */}
          <div className="flex flex-wrap gap-3 pt-12 sm:pt-4">
            <div className="inline-flex items-center overflow-hidden rounded-full border border-teal-bright/40 bg-teal-bright/[0.06] transition-colors hover:border-teal-bright">
              <a
                href={contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-3.5 pl-5 pr-3 font-mono text-xs text-snow transition-colors hover:text-teal-bright sm:text-[13px]"
              >
                <TelegramIcon className="h-3.5 w-3.5 text-teal-bright" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-teal-bright">
                  Telegram
                </span>
                <span>{contact.telegramHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(contact.telegramHandle)}
                aria-label={`Copy Telegram handle ${contact.telegramHandle}`}
                className="mr-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-obsidian/70 text-mist transition-colors hover:text-teal-bright"
              >
                {copiedValue === contact.telegramHandle ? (
                  <Check className="h-3.5 w-3.5 text-teal-bright" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <ContactPill
              label="Primary"
              value={contact.emails[0]}
              onCopy={handleCopy}
              copied={copiedValue === contact.emails[0]}
            />
            <ContactPill
              label="Academic"
              value={contact.emails[1]}
              onCopy={handleCopy}
              copied={copiedValue === contact.emails[1]}
            />
            <ContactPill
              label="Phone"
              value={contact.phone}
              onCopy={handleCopy}
              copied={copiedValue === contact.phone}
            />
          </div>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-line-dark pt-8 lg:flex-row lg:items-end">
            <p className="max-w-xl font-mono text-[11px] leading-relaxed text-mist">
              {contact.referencesNote}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-snow/90">
              <a
                href={androidApp.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-teal-bright transition-colors hover:text-snow"
              >
                Android App (APK) <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
              >
                Telegram <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
              >
                YouTube <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-bright"
              >
                Call <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-line-dark/70 pt-6 font-mono text-[11px] text-mist sm:flex-row sm:items-center">
            <span>© 2026 {profile.name}</span>
            <div className="flex flex-wrap items-center gap-3">
              <span>{profile.coordinates}</span>
              <span aria-hidden>·</span>
              <LiveClock />
            </div>
            <span>Built with precision</span>
          </div>
        </div>
      </CursorSpotlight>

      <AnimatePresence>
        {copiedValue && (
          <motion.div
            key="copy-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-2 rounded-full border border-teal-bright/40 bg-elevated px-5 py-2.5 font-mono text-xs text-snow shadow-2xl"
          >
            <Check className="h-3.5 w-3.5 text-teal-bright" />
            <span>Copied!</span>
            <span className="text-mist">{copiedValue}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
