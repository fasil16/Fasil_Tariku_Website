"use client";

import { useState } from "react";
import { hardwareCalloutsBySrc } from "@/data/hardwareCallouts";
import { cn } from "@/lib/client-utils";
import { playDetent } from "@/lib/soundEngine";
import { useStudio } from "@/components/providers/StudioProvider";

interface HardwareCalloutImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  revealImg?: boolean;
}

/**
 * Uncropped hardware photo wrapper. At rest in Studio Mode it renders pure photography;
 * when CAD Blueprint Mode (`Shift+B`) is active, it overlays verified interactive callout
 * pins strictly documenting visibly present assemblies.
 */
export default function HardwareCalloutImage({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  revealImg = false,
}: HardwareCalloutImageProps) {
  const { blueprintMode } = useStudio();
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const pins = hardwareCalloutsBySrc[src] ?? [];
  const activePin = pins.find((p) => p.id === activePinId) ?? null;

  return (
    <div className={cn("relative h-full w-full", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-reveal-img={revealImg ? "" : undefined}
        src={src}
        alt={alt}
        loading={loading}
        className={cn(
          "h-full w-full object-contain transition-all duration-500",
          blueprintMode && "contrast-[1.08] saturate-[0.82]",
          imgClassName,
        )}
      />

      {blueprintMode && pins.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-10">
          {pins.map((pin, idx) => {
            const isOpen = activePinId === pin.id;
            const isAmber = pin.accent === "amber";
            return (
              <button
                key={pin.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  playDetent();
                  setActivePinId((prev) => (prev === pin.id ? null : pin.id));
                }}
                onMouseEnter={() => setActivePinId(pin.id)}
                onMouseLeave={() => setActivePinId(null)}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                aria-label={`${pin.label}: ${pin.detail}`}
                className={cn(
                  "pointer-events-auto absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border font-mono text-[9px] font-bold shadow-lg transition-transform duration-200 hover:scale-125",
                  isAmber
                    ? "border-amber bg-obsidian/90 text-amber"
                    : "border-teal-bright bg-obsidian/90 text-teal-bright",
                  isOpen && "scale-125 ring-2 ring-white/50",
                )}
              >
                {idx + 1}
              </button>
            );
          })}

          {activePin && (
            <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-lg border border-teal-bright/45 bg-obsidian/95 px-3 py-2 text-left text-snow shadow-xl backdrop-blur-xs">
              <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-teal-bright">
                {activePin.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-snow/85">{activePin.detail}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
