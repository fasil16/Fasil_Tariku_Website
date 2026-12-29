"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  FileCheck2,
  Mail,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { contact } from "@/data/portfolio";
import type { EvidenceItem } from "@/data/evidence";
import { TelegramIcon } from "@/components/ui/BrandIcons";
import ProjectGallery from "@/components/ui/ProjectGallery";

interface EvidenceDrawerProps {
  item: EvidenceItem | null;
  onClose: () => void;
}

const STATUS_META = {
  "verified-document": {
    label: "Verified Document",
    icon: FileCheck2,
    className: "border-teal/35 bg-teal/10 text-teal",
  },
  "verified-media": {
    label: "Verified Photo & Media Proof",
    icon: Video,
    className: "border-teal/35 bg-teal/10 text-teal",
  },
  "verified-summary": {
    label: "Verified Credential Summary",
    icon: BadgeCheck,
    className: "border-amber/45 bg-amber/12 text-ink",
  },
} as const;

/**
 * Unified Evidence & Proof Drawer opened by any KPI card, award, fellowship,
 * education row, experience card, community badge, toolkit pill, or archive button.
 * Renders real scanned documents, hardware photo galleries (with Lightbox),
 * direct broadcast links, or an honest Credential Summary + proof-request CTAs.
 */
export default function EvidenceDrawer({ item, onClose }: EvidenceDrawerProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  const statusMeta = item ? STATUS_META[item.status] : null;
  const StatusIcon = statusMeta?.icon ?? ShieldCheck;

  return (
    <AnimatePresence>
      {item && statusMeta && (
        <div
          className="fixed inset-0 z-[75] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-drawer-title"
          data-lenis-prevent
        >
          <motion.div
            key="evidence-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-xs"
            aria-hidden
          />

          <motion.article
            key="evidence-panel"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-paper text-ink shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-hairline bg-paper/95 px-6 py-4 backdrop-blur-xs sm:px-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                <span className="font-semibold text-teal">{item.kind}</span>
                <span aria-hidden>·</span>
                <span>{item.period}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close evidence drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${statusMeta.className}`}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>

              <h2
                id="evidence-drawer-title"
                className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
              >
                {item.title}
              </h2>
              <p className="mt-1.5 font-mono text-xs text-muted">{item.issuer}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                {item.summary}
              </p>

              {/* Key facts table */}
              {item.details.length > 0 && (
                <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-card">
                  <dl className="divide-y divide-hairline">
                    {item.details.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                          {row.label}
                        </dt>
                        <dd className="font-mono text-xs font-medium text-ink sm:text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Verified documents (certificates / registrar letters) */}
              {item.documents && item.documents.length > 0 && (
                <section className="mt-7">
                  <p className="micro mb-3 text-teal">Official Document Proof</p>
                  <ProjectGallery
                    photos={item.documents}
                    projectTitle={item.title}
                    compact
                  />
                </section>
              )}

              {/* Verified hardware photos */}
              {item.photos && item.photos.length > 0 && (
                <section className="mt-7">
                  <p className="micro mb-3 text-teal">Hardware Photo Proof</p>
                  <ProjectGallery
                    photos={item.photos}
                    projectTitle={item.title}
                    compact
                  />
                </section>
              )}

              {/* External proof links */}
              {item.links && item.links.length > 0 && (
                <section className="mt-7">
                  <p className="micro mb-3 text-muted">Verified Links &amp; Media</p>
                  <div className="flex flex-wrap gap-2.5">
                    {item.links.map((link) => (
                      <a
                        key={link.url + link.label}
                        href={link.url}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-card px-4 py-2 font-mono text-[11px] font-medium text-ink transition-colors hover:border-teal hover:bg-teal hover:text-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* Honest verification note + direct proof request CTA */}
              <div className="mt-8 rounded-2xl border border-hairline bg-card p-5">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <div>
                    <p className="micro text-ink">Verification Note</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {item.verificationNote}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5 border-t border-hairline pt-4">
                  <a
                    href={`mailto:${contact.emails[0]}?subject=${encodeURIComponent(`Proof Request: ${item.title}`)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-obsidian px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-snow transition-colors hover:bg-teal"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Request Full Document
                  </a>
                  <a
                    href={contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
                  >
                    <TelegramIcon className="h-3.5 w-3.5" />
                    Telegram {contact.telegramHandle}
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
