"use client";

import { FlaskConical } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/client-utils";
import { playDetent } from "@/lib/soundEngine";

const SWATCHES = [
  { name: "Architectural Stone", hex: "#E6E4DD" },
  { name: "MedTech Teal", hex: "#0D9488" },
  { name: "Cobalt Slate", hex: "#2563EB" },
  { name: "Terracotta Clay", hex: "#C2410C" },
  { name: "Ochre Gold", hex: "#D97706" },
  { name: "Deep Obsidian", hex: "#1E293B" },
];

function hexToCmyk(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return { c: 0, m: 0, y: 0, k: 0, r: 230, g: 228, b: 221 };
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const rf = r / 255;
  const gf = g / 255;
  const bf = b / 255;
  const k = 1 - Math.max(rf, gf, bf);
  if (k === 1) return { c: 0, m: 0, y: 0, k: 100, r, g, b };
  return {
    c: Math.round(((1 - rf - k) / (1 - k)) * 100),
    m: Math.round(((1 - gf - k) / (1 - k)) * 100),
    y: Math.round(((1 - bf - k) / (1 - k)) * 100),
    k: Math.round(k * 100),
    r,
    g,
    b,
  };
}

/**
 * Interactive Colour-Mixing Channel Visualizer (Conceptual Architecture Sandbox).
 * Breaks RGB/HEX input into conceptual C/M/Y/K dosing ratios and explicitly flags
 * the TCS3200 colour measurement feedback loop as Experimental.
 */
export default function ColourMixingSandbox() {
  const [hex, setHex] = useState("#0D9488");
  const data = useMemo(() => hexToCmyk(hex), [hex]);

  const channels = [
    { key: "C", name: "Cyan", value: data.c, color: "#06B6D4" },
    { key: "M", name: "Magenta", value: data.m, color: "#EC4899" },
    { key: "Y", name: "Yellow", value: data.y, color: "#EAB308" },
    { key: "K", name: "Key (Black)", value: data.k, color: "#64748B" },
  ];

  const totalUnits = Math.max(1, data.c + data.m + data.y + data.k);

  return (
    <div className="overflow-hidden rounded-2xl border border-line-dark bg-obsidian p-5 text-snow sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line-dark pb-3">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-amber">
          Conceptual System Demonstration — Illustrating Architecture, Not Live Telemetry
        </span>
        <span className="font-mono text-[10px] text-teal-bright">
          RGB / HEX → CMYK Dosing Logic
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Left: Color picker & presets */}
        <div className="space-y-4 md:col-span-5">
          <div className="flex items-center gap-3">
            <div
              className="h-14 w-14 shrink-0 rounded-xl border border-white/20 shadow-inner"
              style={{ backgroundColor: hex }}
            />
            <div className="flex-1">
              <label className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist">
                Target Colour (HEX)
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="color"
                  value={hex}
                  onChange={(e) => setHex(e.target.value.toUpperCase())}
                  className="h-8 w-10 cursor-pointer rounded border border-line-dark bg-transparent"
                  aria-label="Pick target colour"
                />
                <input
                  type="text"
                  value={hex}
                  onChange={(e) => {
                    const v = e.target.value.toUpperCase();
                    if (/^#[0-9A-F]{0,6}$/.test(v)) setHex(v);
                  }}
                  className="w-full rounded-lg border border-line-dark bg-elevated px-2.5 py-1.5 font-mono text-xs text-snow outline-none focus:border-teal-bright"
                />
              </div>
              <p className="mt-1 font-mono text-[10px] text-mist">
                RGB({data.r}, {data.g}, {data.b})
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {SWATCHES.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                onClick={() => {
                  playDetent();
                  setHex(sw.hex);
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left font-mono text-[9px] transition-colors",
                  hex === sw.hex
                    ? "border-teal-bright bg-elevated text-snow"
                    : "border-line-dark bg-elevated/50 text-mist hover:text-snow",
                )}
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full border border-white/20"
                  style={{ backgroundColor: sw.hex }}
                />
                <span className="truncate">{sw.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Conceptual CMYK Dosing Bars + HX711 Stage + Experimental TCS3200 */}
        <div className="space-y-3 md:col-span-7">
          {channels.map((ch) => (
            <div key={ch.key} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[10.5px]">
                <span className="text-snow/90">
                  <strong className="mr-1.5" style={{ color: ch.color }}>
                    {ch.key}
                  </strong>
                  {ch.name} Reservoir
                </span>
                <span className="tabular-nums text-mist">
                  {ch.value}% ({Math.round((ch.value / totalUnits) * 100)}% relative share)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-elevated">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${ch.value}%`, backgroundColor: ch.color }}
                />
              </div>
            </div>
          ))}

          <div className="mt-4 grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-line-dark bg-elevated/70 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-teal-bright">
                ESP32 + HX711 Load-Cell Loop
              </p>
              <p className="mt-1 text-[11px] leading-snug text-mist">
                Conceptual gravimetric feedback compares dispensed mass per channel against target
                ratio (no unverified gram accuracy claimed).
              </p>
            </div>
            <div className="rounded-xl border border-amber/45 bg-amber/[0.08] p-3">
              <p className="flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-amber">
                <FlaskConical className="h-3 w-3" />
                Experimental: TCS3200
              </p>
              <p className="mt-1 text-[11px] leading-snug text-snow/80">
                Colour measurement feedback stage marked <strong>Experimental</strong> pending
                further calibration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
