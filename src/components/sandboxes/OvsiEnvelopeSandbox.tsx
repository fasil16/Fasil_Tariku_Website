"use client";

import { CheckCircle2, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/client-utils";

/**
 * Interactive OVSI low-resource operating envelope explorer anchored strictly
 * to the verified BiT-BDU / CGE / Cambridge specifications.
 */
export default function OvsiEnvelopeSandbox() {
  const [tempC, setTempC] = useState(28);
  const [humidity, setHumidity] = useState(65);
  const [voltage, setVoltage] = useState(220);

  const tempOk = tempC <= 40;
  const rhOk = humidity <= 95;
  const voltOk = voltage >= 110 && voltage <= 260;
  const allOk = tempOk && rhOk && voltOk;

  return (
    <div className="overflow-hidden rounded-2xl border border-line-dark bg-obsidian p-5 text-snow">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line-dark pb-3">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-amber">
          Conceptual System Demonstration — Illustrating Architecture, Not Live Telemetry
        </span>
        <span className="font-mono text-[10px] text-teal-bright">
          OVSI Design Envelope
        </span>
      </div>

      <div className="space-y-4">
        {/* Temp slider */}
        <div>
          <div className="flex justify-between font-mono text-[10.5px]">
            <span className="text-mist">Ambient Temperature</span>
            <span className={cn("tabular-nums", tempOk ? "text-teal-bright" : "text-amber")}>
              {tempC}°C (rated up to 40°C)
            </span>
          </div>
          <input
            type="range"
            min={15}
            max={48}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#2DD4BF]"
            aria-label="Ambient temperature in Celsius"
          />
        </div>

        {/* Humidity slider */}
        <div>
          <div className="flex justify-between font-mono text-[10.5px]">
            <span className="text-mist">Relative Humidity</span>
            <span className={cn("tabular-nums", rhOk ? "text-teal-bright" : "text-amber")}>
              {humidity}% RH (rated up to 95% RH)
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            value={humidity}
            onChange={(e) => setHumidity(Number(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#2DD4BF]"
            aria-label="Relative humidity percentage"
          />
        </div>

        {/* Voltage slider */}
        <div>
          <div className="flex justify-between font-mono text-[10.5px]">
            <span className="text-mist">Supply Voltage</span>
            <span className={cn("tabular-nums", voltOk ? "text-teal-bright" : "text-amber")}>
              {voltage}V (protected 110–260V)
            </span>
          </div>
          <input
            type="range"
            min={90}
            max={280}
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#2DD4BF]"
            aria-label="Input voltage"
          />
        </div>
      </div>

      {/* Status + Verified Constant Specs */}
      <div
        className={cn(
          "mt-5 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 font-mono text-[10.5px]",
          allOk
            ? "border-teal-bright/35 bg-teal-bright/10 text-teal-bright"
            : "border-amber/45 bg-amber/12 text-amber",
        )}
      >
        {allOk ? (
          <CheckCircle2 className="h-4 w-4 shrink-0" />
        ) : (
          <ShieldAlert className="h-4 w-4 shrink-0" />
        )}
        <span>
          {allOk
            ? "Within verified OVSI design envelope"
            : "Outside one or more verified operating bounds (check amber readout)"}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[9.5px] text-mist">
        {["10 LPM", "90±3% O₂", "20 PSI", "0.5-micron dust filter", "Intermittent duty", "Locally maintainable"].map(
          (spec) => (
            <span
              key={spec}
              className="rounded-full border border-line-dark bg-elevated px-2.5 py-1 text-snow/80"
            >
              {spec}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
