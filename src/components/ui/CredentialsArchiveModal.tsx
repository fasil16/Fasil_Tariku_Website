"use client";

import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FileCheck2,
  LayoutGrid,
  Network,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  certificateCategories,
  certificates,
  certToPhoto,
  type CertificateFilter,
  type CertificateRecord,
} from "@/data/certificates";
import { cn } from "@/lib/client-utils";
import { playDetent } from "@/lib/soundEngine";
import ProjectGallery from "@/components/ui/ProjectGallery";
import ProofNetworkCanvas from "@/components/visuals/ProofNetworkCanvas";

interface CredentialsArchiveModalProps {
  open: boolean;
  onClose: () => void;
  initialFilter?: CertificateFilter;
}

/**
 * Filterable Verified Credentials Gallery displaying all 24 unique extracted
 * certificates & official letters with instant zoom Lightbox, OpenWHO live link,
 * and an interactive "Proof Network" constellation view.
 */
export default function CredentialsArchiveModal({
  open,
  onClose,
  initialFilter = "All",
}: CredentialsArchiveModalProps) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<CertificateFilter>(initialFilter);
  const [view, setView] = useState<"grid" | "network">("grid");
  const [spotlightCert, setSpotlightCert] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (spotlightCert) setSpotlightCert(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, spotlightCert]);

  const filtered =
    filter === "All" ? certificates : certificates.filter((c) => c.category === filter);

  const photos = filtered.map(certToPhoto);
  const verifyLinks = filtered.filter((c) => c.verifyUrl);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credentials-archive-title"
          data-lenis-prevent
        >
          <motion.div
            key="archive-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            key="archive-panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-hairline bg-paper text-ink shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline bg-card px-5 py-4 sm:px-7">
              <div>
                <p className="micro flex items-center gap-1.5 text-teal">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Verified Credentials Archive ·{" "}
                  <span className="tabular-nums">
                    <NumberFlow value={view === "network" ? certificates.length : filtered.length} />
                  </span>{" "}
                  of {certificates.length} Documents
                </p>
                <h2
                  id="credentials-archive-title"
                  className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  Certificates, Official Letters &amp; Recognitions
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Archive Grid | Proof Network Toggle */}
                <div className="inline-flex rounded-full border border-hairline bg-paper p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      playDetent();
                      setView("grid");
                    }}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors",
                      view === "grid"
                        ? "bg-obsidian text-snow"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    <LayoutGrid className="h-3 w-3" />
                    Archive Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playDetent();
                      setView("network");
                    }}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors",
                      view === "network"
                        ? "bg-obsidian text-snow"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    <Network className="h-3 w-3" />
                    Proof Network
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close credentials archive"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-paper text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Category Filter Pills (Grid View) */}
            {view === "grid" && (
              <div className="border-b border-hairline bg-paper/90 px-5 py-3 sm:px-7">
                <div className="flex flex-wrap gap-2">
                  {certificateCategories.map((cat) => {
                    const active = filter === cat;
                    const count =
                      cat === "All"
                        ? certificates.length
                        : certificates.filter((c) => c.category === cat).length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          playDetent();
                          setFilter(cat);
                        }}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors",
                          active
                            ? "border-obsidian bg-obsidian text-snow"
                            : "border-hairline bg-card text-muted hover:border-teal hover:text-ink",
                        )}
                      >
                        <span>{cat}</span>
                        <span className={active ? "text-teal-bright" : "text-muted/70"}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {view === "network" ? (
                <div className="space-y-5">
                  <ProofNetworkCanvas onSelectCertificate={(cert) => setSpotlightCert(cert)} />
                  <p className="rounded-xl border border-hairline bg-card px-4 py-3 font-mono text-[10.5px] leading-relaxed text-muted">
                    Click any outer certificate node to inspect the full scanned credential. Amber
                    nodes mark flagship awards and official institutional confirmations.
                  </p>
                </div>
              ) : (
                <>
                  {verifyLinks.length > 0 && (
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal/30 bg-teal/[0.06] px-4 py-3">
                      <div className="flex items-center gap-2 text-xs text-ink">
                        <Award className="h-4 w-4 shrink-0 text-teal" />
                        <span>
                          Includes online-verifiable credential: <strong>WHO / OpenWHO</strong>{" "}
                          (COVID-19 Respiratory Equipment).
                        </span>
                      </div>
                      {verifyLinks.map((item) => (
                        <a
                          key={item.id}
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-snow transition-colors hover:bg-teal"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {item.verifyLabel}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}

                  <ProjectGallery
                    photos={photos}
                    projectTitle={`Verified Credentials (${filter})`}
                  />

                  <p className="mt-6 rounded-xl border border-hairline bg-card px-4 py-3 font-mono text-[10.5px] leading-relaxed text-muted">
                    Privacy notice: High school transcripts and primary/secondary school records are
                    excluded, and TVET serial/control numbers are redacted. Personal contact info of
                    institutional referees is withheld and available strictly upon request.
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Single-Certificate Spotlight Lightbox (opened from Proof Network nodes) */}
          {spotlightCert && (
            <div
              className="fixed inset-0 z-[95] flex items-center justify-center bg-obsidian/92 p-4 text-snow backdrop-blur-sm"
              onClick={() => setSpotlightCert(null)}
            >
              <div
                className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line-dark bg-elevated shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4 border-b border-line-dark px-5 py-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-bright">
                      {spotlightCert.category} · {spotlightCert.date}
                    </p>
                    <h3 className="mt-1 text-base font-semibold leading-snug text-snow sm:text-lg">
                      {spotlightCert.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-mist">{spotlightCert.issuer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSpotlightCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-dark bg-obsidian text-snow hover:border-teal-bright hover:text-teal-bright"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 items-center justify-center overflow-auto bg-black p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={spotlightCert.src}
                    alt={spotlightCert.title}
                    className="max-h-[60vh] max-w-full rounded-lg object-contain"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-dark px-5 py-3.5">
                  <p className="max-w-xl text-xs leading-relaxed text-mist">
                    {spotlightCert.caption}
                  </p>
                  {spotlightCert.verifyUrl && (
                    <a
                      href={spotlightCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-obsidian hover:bg-teal-bright"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Verify Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
