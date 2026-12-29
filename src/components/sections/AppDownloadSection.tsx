"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Download, QrCode, Smartphone } from "lucide-react";
import Image from "next/image";
import { androidApp, profile } from "@/data/portfolio";
import CursorSpotlight from "@/components/layout/CursorSpotlight";
import MagneticButton from "@/components/layout/MagneticButton";

interface AppDownloadSectionProps {
  hasPortrait: boolean;
  hasQr: boolean;
}

/**
 * Architectural showcase publishing the compiled Flutter Android APK directly on the site,
 * complete with a direct download CTA, release notes link, phone preview, and scannable QR.
 */
export default function AppDownloadSection({ hasPortrait, hasQr }: AppDownloadSectionProps) {
  return (
    <section
      id="app"
      aria-labelledby="android-app-heading"
      className="bg-paper pb-16 pt-4 text-ink sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <CursorSpotlight
          as="div"
          size={640}
          className="overflow-hidden rounded-3xl border border-line-dark bg-obsidian text-snow shadow-[0_30px_80px_-32px_rgba(14,17,22,0.55)]"
        >
          {/* Faint CAD grid wash inside card */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse 80% 70% at 85% 50%, black, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 85% 50%, black, transparent 80%)",
            }}
          />

          <div className="relative grid grid-cols-1 items-center gap-12 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            {/* Left column — copy, highlights & download CTAs */}
            <motion.div
              initial={{ opacity: 0.92, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-teal-bright/30 bg-teal-bright/[0.08] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-teal-bright sm:gap-2.5 sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                <span>Android App</span>
                <span aria-hidden className="text-line-dark">·</span>
                <span>{androidApp.version}</span>
                <span aria-hidden className="text-line-dark">·</span>
                <span>{androidApp.sizeLabel}</span>
              </div>

              <h2
                id="android-app-heading"
                className="display-tight mt-5 text-[clamp(2rem,4vw,3.35rem)] font-semibold text-snow"
              >
                Take the portfolio offline on Android.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
                A custom-built Flutter companion app engineered like a precision instrument —
                packed with touch-interactive CAD schematics, gyroscope parallax, a 3D flip-to-QR
                digital ID card, and an instant on-device CV PDF generator.
              </p>

              {/* Feature highlights grid */}
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {androidApp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-line-dark/80 bg-elevated/55 px-4 py-3 text-xs leading-relaxed text-snow/85 sm:text-[13px]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-bright" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={androidApp.apkDownloadUrl}
                  external
                  className="bg-teal px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-obsidian shadow-lg"
                  fillClassName="bg-teal-bright"
                  strength={0.3}
                >
                  <Download className="h-4 w-4" />
                  <span>Download APK ({androidApp.sizeLabel})</span>
                </MagneticButton>

                <a
                  href={androidApp.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line-dark bg-elevated/70 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-snow transition-colors hover:border-teal-bright/60 hover:text-teal-bright"
                >
                  <Smartphone className="h-3.5 w-3.5 text-teal-bright" />
                  Release Notes
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-4 font-mono text-[10px] leading-relaxed text-mist">
                {androidApp.minAndroid} · Package: {androidApp.packageName} · Allow &ldquo;Install
                unknown apps&rdquo; in your browser when opening the APK.
              </p>
            </motion.div>

            {/* Right column — phone mockup + scannable QR code */}
            <motion.div
              initial={{ opacity: 0.92, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center gap-5 sm:flex-row lg:col-span-5 lg:justify-end"
            >
              {/* Sleek Android phone preview */}
              <div
                aria-hidden
                className="relative w-[206px] shrink-0 rounded-[2rem] border border-snow/15 bg-[#07090D] p-2.5 shadow-2xl"
              >
                {/* Top camera pill */}
                <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-line-dark" />

                {/* Screen body */}
                <div className="flex flex-col justify-between rounded-[1.45rem] border border-line-dark/80 bg-[#0A0D12] p-3.5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.12em] text-mist">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                        Addis Ababa
                      </span>
                      <span className="text-teal-bright">QR</span>
                    </div>

                    {/* Portrait ring inside mini app */}
                    <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-teal-bright/25 bg-[#121720] p-2.5">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-teal-bright/70 bg-obsidian">
                        {hasPortrait ? (
                          <Image
                            src={profile.portrait}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center font-mono text-[9px] font-bold text-teal-bright">
                            FTW
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[7px] font-semibold uppercase tracking-[0.1em] text-amber">
                          Lab Supervisor
                        </p>
                        <p className="truncate text-[10px] font-semibold leading-tight text-snow">
                          Fasil Tariku
                        </p>
                        <p className="font-mono text-[6.5px] text-mist">SiT · Addis Ababa</p>
                      </div>
                    </div>

                    {/* Mini schematic preview box */}
                    <div className="mt-3 rounded-xl border border-line-dark bg-[#121720] p-2.5">
                      <div className="flex items-center justify-between font-mono text-[6.5px] uppercase tracking-[0.1em]">
                        <span className="text-teal-bright">Live Blueprint</span>
                        <span className="text-amber">90±3% O₂</span>
                      </div>
                      <svg viewBox="0 0 120 40" className="mt-2 h-9 w-full" fill="none">
                        <path
                          d="M6 20 H114"
                          stroke="rgba(45,212,191,0.35)"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <circle cx="20" cy="20" r="8" stroke="#E2E8F0" strokeWidth="1" />
                        <rect
                          x="42"
                          y="7"
                          width="12"
                          height="26"
                          rx="4"
                          stroke="#2DD4BF"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="60"
                          y="7"
                          width="12"
                          height="26"
                          rx="4"
                          stroke="#94A3B8"
                          strokeWidth="1"
                        />
                        <rect
                          x="86"
                          y="10"
                          width="18"
                          height="20"
                          rx="4"
                          stroke="#2DD4BF"
                          strokeWidth="1.2"
                        />
                        <circle cx="32" cy="20" r="2" fill="#2DD4BF" />
                        <circle cx="79" cy="20" r="2" fill="#2DD4BF" />
                      </svg>
                    </div>

                    {/* Mini trajectory preview bars */}
                    <div className="mt-3 space-y-1.5 px-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-bright" />
                        <span className="h-1.5 flex-1 rounded-full bg-line-dark" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                        <span className="h-1.5 w-3/4 rounded-full bg-teal-bright/40" />
                      </div>
                      <div className="flex items-center gap-1.5 opacity-45">
                        <span className="h-1.5 w-1.5 rounded-full border border-dashed border-mist" />
                        <span className="h-1.5 w-1/2 rounded-full border border-dashed border-mist/60" />
                      </div>
                    </div>
                  </div>

                  {/* Floating mini glass dock */}
                  <div className="mt-4 flex items-center justify-around rounded-full border border-teal-bright/25 bg-[#121720] px-2 py-1.5">
                    <span className="h-2 w-5 rounded-full bg-teal-bright/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-mist/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-mist/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-mist/60" />
                  </div>
                </div>
              </div>

              {/* Scannable QR card */}
              {hasQr && (
                <div className="flex w-[196px] flex-col items-center rounded-2xl border border-line-dark bg-elevated/80 p-4 text-center">
                  <div className="overflow-hidden rounded-xl bg-white p-2.5 shadow-sm">
                    <Image
                      src={androidApp.qrImage}
                      alt="Scan to download Fasil Tariku Android APK"
                      width={136}
                      height={136}
                      unoptimized
                      className="h-[136px] w-[136px]"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-bright">
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Scan to Install</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-mist">
                    Point your Android camera here to download directly.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </CursorSpotlight>
      </div>
    </section>
  );
}
