"use client";

import { ArrowUpRight, Compass, X } from "lucide-react";
import Link from "next/link";
import { useStudio, type AudienceLens } from "@/components/providers/StudioProvider";
import { useScrollTo } from "@/lib/client-utils";

const LENS_DATA: Record<
  Exclude<AudienceLens, "all">,
  {
    title: string;
    subtitle: string;
    links: { label: string; href: string; external?: boolean; action?: "archive" }[];
  }
> = {
  medtech: {
    title: "MedTech & Global Health Lens",
    subtitle:
      "Verified clinical oxygen systems, rapid hospital PPE, assistive devices, and WHO/BiT-BDU documentation.",
    links: [
      { label: "OVSI Oxygen Concentrator", href: "#work" },
      { label: "COVID-19 PPE (2,000+)", href: "#work" },
      { label: "WHO / BiT-BDU Proof Archive", href: "#media", action: "archive" },
    ],
  },
  robotics: {
    title: "Robotics & Embedded Systems Lens",
    subtitle:
      "Functional prototypes spanning ESP32 dosing, Raspberry Pi 4B + YOLO11n vision, and CAD/CAM trajectory planning.",
    links: [
      { label: "Colour-Mixing Machine", href: "/projects/ai-colour-mixing-machine" },
      { label: "Surveillance Robot", href: "/projects/ai-surveillance-security-robot" },
      { label: "CleanSlice Floor Robot", href: "/projects/cleanslice-autonomous-cleaning-robot" },
    ],
  },
  venture: {
    title: "Venture & Incubation Lens",
    subtitle:
      "Bruh-Ethiopia $5,000 winner, TOM Fellow, UN FAO / EU BIC / GIZ ToT trainer, and Seifu-BiT Makerspace leader.",
    links: [
      { label: "Experience & Fellowships", href: "#journey" },
      { label: "Institutional Endorsements", href: "#endorsements" },
      { label: "24 Verified Certificates", href: "#media", action: "archive" },
    ],
  },
};

export default function AudienceLensBanner() {
  const { audienceLens, setAudienceLens, setArchiveOpen } = useStudio();
  const scrollTo = useScrollTo();

  if (audienceLens === "all") return null;
  const info = LENS_DATA[audienceLens];

  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 z-[62] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-teal-bright/40 bg-obsidian/95 p-4 text-snow shadow-2xl backdrop-blur-md print:hidden"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-bright">
            <Compass className="h-3.5 w-3.5 text-amber" />
            {info.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-mist">{info.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setAudienceLens("all")}
          aria-label="Reset audience lens"
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-dark text-mist transition-colors hover:border-teal-bright hover:text-snow"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {info.links.map((link) => {
          if (link.action === "archive") {
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => setArchiveOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-bright/35 bg-teal-bright/10 px-3 py-1 font-mono text-[10px] text-teal-bright transition-colors hover:bg-teal-bright hover:text-obsidian"
              >
                {link.label} <ArrowUpRight className="h-3 w-3" />
              </button>
            );
          }
          if (link.href.startsWith("#")) {
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line-dark bg-elevated px-3 py-1 font-mono text-[10px] text-snow transition-colors hover:border-teal-bright hover:text-teal-bright"
              >
                {link.label} <ArrowUpRight className="h-3 w-3" />
              </button>
            );
          }
          return (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-full border border-line-dark bg-elevated px-3 py-1 font-mono text-[10px] text-snow transition-colors hover:border-teal-bright hover:text-teal-bright"
            >
              {link.label} <ArrowUpRight className="h-3 w-3" />
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setAudienceLens("all")}
          className="ml-auto cursor-pointer font-mono text-[10px] uppercase tracking-[0.12em] text-mist underline underline-offset-4 hover:text-snow"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
