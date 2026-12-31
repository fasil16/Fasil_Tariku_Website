"use client";

import { useId } from "react";
import type { BlueprintKey } from "@/data/portfolio";
import { cn } from "@/lib/client-utils";

interface BlueprintProps {
  kind: BlueprintKey | "channel";
  className?: string;
  /** Dark surface styling (default) or light paper drafting surface */
  tone?: "dark" | "light";
  /** Hide the internal FIG.XX title row when an external badge overlays top-left. */
  hideHeader?: boolean;
}

function GridDefs({ id, dark }: { id: string; dark: boolean }) {
  const fine = dark ? "rgba(148,163,184,0.075)" : "rgba(17,19,23,0.055)";
  const major = dark ? "rgba(148,163,184,0.15)" : "rgba(17,19,23,0.11)";
  return (
    <defs>
      <pattern id={`${id}-minor`} width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke={fine} strokeWidth="0.65" />
      </pattern>
      <pattern id={`${id}-major`} width="80" height="80" patternUnits="userSpaceOnUse">
        <rect width="80" height="80" fill={`url(#${id}-minor)`} />
        <path d="M 80 0 L 0 0 0 80" fill="none" stroke={major} strokeWidth="0.9" />
      </pattern>
    </defs>
  );
}

/**
 * Precision CAD-style SVG engineering blueprints for every flagship project.
 * Uses React useId() so pattern IDs never collide across simultaneous renders.
 */
export default function ProjectBlueprint({ kind, className, tone = "dark", hideHeader = false }: BlueprintProps) {
  const uid = useId().replace(/:/g, "");
  const dark = tone === "dark";
  const bg = dark ? "#0E1116" : "#F4F4F2";
  const panel = dark ? "#141923" : "#FFFFFF";
  const stroke = dark ? "#E2E8F0" : "#111317";
  const muted = dark ? "#7C8BA1" : "#6B7280";
  const frameLine = dark ? "rgba(148,163,184,0.22)" : "rgba(17,19,23,0.15)";
  const accent = dark ? "#2DD4BF" : "#0D9488";
  const amber = "#F59E0B";
  const id = `bp-${kind}-${tone}-${uid}`;

  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden",
        dark ? "bg-obsidian" : "bg-paper",
        className,
      )}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        role="img"
        aria-label={`Technical schematic for ${kind}`}
      >
        <GridDefs id={id} dark={dark} />
        <rect width="400" height="300" fill={bg} />
        <rect width="400" height="300" fill={`url(#${id}-major)`} />

        {/* Inner drafting border + tight corner ticks (never overlaps text) */}
        <rect
          x="14"
          y="14"
          width="372"
          height="272"
          rx="4"
          fill="none"
          stroke={frameLine}
          strokeWidth="0.9"
        />
        <g stroke={muted} strokeWidth="1" opacity="0.75">
          <path d="M6 14 H12 M14 6 V12" />
          <path d="M388 14 H394 M386 6 V12" />
          <path d="M6 286 H12 M14 288 V294" />
          <path d="M388 286 H394 M386 288 V294" />
        </g>

        {/* ── 01 · PORTABLE MEDICAL OXYGEN CONCENTRATOR (OVSI) ── */}
        {kind === "oxygen" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Title bar */}
            <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
              FIG.01 · PSA O₂ CONCENTRATOR SCHEMATIC
            </text>
            <text x="374" y="34" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              90±3% O₂
            </text>
            <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />

            {/* Ambient air intake + 0.5 µm dust filter */}
            <path d="M24 134 H32 M24 142 H32" stroke={muted} strokeWidth="1.2" className="bp-flow" />
            <rect x="34" y="116" width="38" height="44" rx="4" fill={panel} stroke={stroke} strokeWidth="1.35" />
            <path d="M42 124 V152 M49 124 V152 M56 124 V152 M63 124 V152" stroke={muted} strokeWidth="1" />
            <text x="53" y="174" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              0.5µm
            </text>
            <text x="53" y="183" fill={muted} fontSize="6.4" fontFamily="monospace" textAnchor="middle">
              FILTER
            </text>

            {/* Compressor */}
            <circle cx="112" cy="138" r="22" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <g className="bp-spin" style={{ transformOrigin: "112px 138px" }}>
              <path d="M112 120 V156 M94 138 H130" stroke={accent} strokeWidth="1.15" />
              <path d="M99 125 L125 151 M125 125 L99 151" stroke={muted} strokeWidth="0.8" />
              <circle cx="112" cy="138" r="5" fill={bg} stroke={accent} strokeWidth="1.3" />
            </g>
            <text x="112" y="174" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              COMP.
            </text>

            {/* 3/2 Solenoid Valve Manifold */}
            <rect x="148" y="126" width="20" height="24" rx="3" fill={panel} stroke={amber} strokeWidth="1.2" />
            <path d="M153 134 L163 142 M163 134 L153 142" stroke={amber} strokeWidth="0.9" />
            <text x="158" y="119" fill={amber} fontSize="5.8" fontFamily="monospace" textAnchor="middle">
              VALVE
            </text>

            {/* Dual Zeolite Sieve Beds */}
            <rect x="184" y="76" width="38" height="106" rx="16" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <rect x="234" y="76" width="38" height="106" rx="16" fill={panel} stroke={stroke} strokeWidth="1.4" />
            {/* Zeolite bed dot packing */}
            {[96, 110, 124, 138, 152, 166].map((y) => (
              <g key={y}>
                <line x1="193" y1={y} x2="213" y2={y} stroke={accent} strokeWidth="1.1" opacity="0.65" strokeDasharray="2 3" />
                <line x1="243" y1={y} x2="263" y2={y} stroke={muted} strokeWidth="1.1" opacity="0.65" strokeDasharray="2 3" />
              </g>
            ))}
            <text x="203" y="90" fill={accent} fontSize="6.8" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              BED A
            </text>
            <text x="253" y="90" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              BED B
            </text>
            <text x="228" y="216" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              PSA ZEOLITE BEDS
            </text>

            {/* N2 Vent routed cleanly below without touching text */}
            <path d="M253 182 V198 H279 V216" stroke={muted} strokeWidth="1.1" strokeDasharray="3 3" />
            <polygon points="279,220 275.5,213 282.5,213" fill={muted} />
            <text x="279" y="232" fill={muted} fontSize="6.5" fontFamily="monospace" textAnchor="middle">
              N₂ VENT
            </text>

            {/* O2 Surge Tank */}
            <rect x="292" y="102" width="38" height="72" rx="11" fill={panel} stroke={accent} strokeWidth="1.5" />
            <text x="311" y="142" fill={accent} fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              O₂
            </text>
            <text x="311" y="190" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              20 PSI
            </text>

            {/* Analog Pressure Gauge above Surge Tank */}
            <circle cx="311" cy="70" r="10" fill={panel} stroke={stroke} strokeWidth="1.1" />
            <line x1="311" y1="70" x2="316" y2="65" stroke={amber} strokeWidth="1.3" />
            <circle cx="311" cy="70" r="1.4" fill={amber} />
            <line x1="311" y1="80" x2="311" y2="102" stroke={stroke} strokeWidth="1" />

            {/* Vertical Rotameter Flowmeter */}
            <rect x="346" y="106" width="16" height="62" rx="4" fill={panel} stroke={stroke} strokeWidth="1.2" />
            <line x1="354" y1="112" x2="354" y2="162" stroke={muted} strokeWidth="0.7" />
            {[118, 128, 138, 148, 158].map((y) => (
              <line key={y} x1="350" y1={y} x2="354" y2={y} stroke={muted} strokeWidth="0.8" />
            ))}
            <circle cx="354" cy="126" r="3" fill={accent} />
            <text x="354" y="183" fill={accent} fontSize="6.4" fontFamily="monospace" textAnchor="middle">
              10 LPM
            </text>

            {/* Flow piping */}
            <path d="M72 138 H90" stroke={accent} strokeWidth="1.5" className="bp-flow" />
            <path d="M134 138 H148" stroke={accent} strokeWidth="1.5" className="bp-flow" />
            <path d="M168 138 H176 V196 H203 V182" stroke={accent} strokeWidth="1.35" className="bp-flow" />
            <path d="M176 138 H184" stroke={muted} strokeWidth="0.8" opacity="0.35" />
            <path d="M203 76 V62 H298 V102" stroke={accent} strokeWidth="1.45" className="bp-flow" />
            <path d="M253 76 V62" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
            <path d="M330 138 H346" stroke={accent} strokeWidth="1.5" className="bp-flow" />
            <path d="M362 138 H378" stroke={accent} strokeWidth="1.6" className="bp-flow" />
            <polygon points="380,138 373,134.5 373,141.5" fill={accent} />

            {/* Bottom spec bar well clear of frame */}
            <line x1="26" y1="250" x2="374" y2="250" stroke={frameLine} strokeWidth="0.8" />
            <text x="26" y="269" fill={stroke} fontSize="8" fontFamily="monospace">
              10 LPM
            </text>
            <text x="108" y="269" fill={stroke} fontSize="8" fontFamily="monospace">
              110–260 V
            </text>
            <text x="206" y="269" fill={stroke} fontSize="8" fontFamily="monospace">
              40°C / 95% RH
            </text>
            <text x="374" y="269" fill={amber} fontSize="8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              OVSI
            </text>
          </g>
        )}

        {/* ── 02 · ACCESSIBLE MEDICAL & ASSISTIVE DEVICE SUITE ── */}
        {kind === "assistive" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {!hideHeader && (
              <>
                <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
                  FIG.02 · STETHOSCOPE &amp; SMART CANE
                </text>
                <text x="374" y="34" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
                  6 DEVICES
                </text>
                <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />
              </>
            )}

            {/* Left panel: 3D-printed acoustic stethoscope */}
            <g stroke={stroke} strokeWidth="1.65">
              <path d="M78 72 C64 126 84 150 112 150 C140 150 160 126 146 72" />
              <path d="M112 150 V182 C112 208 156 208 156 182 V164" />
            </g>
            {/* Soft ear-tips */}
            <circle cx="78" cy="70" r="4.5" fill={accent} stroke={bg} strokeWidth="1.2" />
            <circle cx="146" cy="70" r="4.5" fill={accent} stroke={bg} strokeWidth="1.2" />
            {/* Y-junction collar */}
            <rect x="108" y="146" width="8" height="10" rx="2" fill={panel} stroke={stroke} strokeWidth="1.1" />
            {/* Dual-sided acoustic chestpiece */}
            <circle cx="156" cy="152" r="19" fill={panel} stroke={accent} strokeWidth="1.7" />
            <circle cx="156" cy="152" r="12" stroke={stroke} strokeWidth="1" opacity="0.85" />
            <circle cx="156" cy="152" r="4" fill={accent} stroke="none" />

            {/* Subtle ECG baseline grid + animated heartbeat wave */}
            <rect x="34" y="210" width="154" height="32" rx="3" fill={panel} stroke={frameLine} strokeWidth="0.7" />
            <line x1="34" y1="226" x2="188" y2="226" stroke={frameLine} strokeWidth="0.6" />
            <path
              d="M40 226 H76 L83 216 L90 236 L98 206 L106 234 L113 226 H182"
              stroke={accent}
              strokeWidth="1.5"
              className="bp-flow"
            />
            <text x="111" y="254" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              3D ACOUSTIC HEAD · S1/S2
            </text>

            {/* Center divider */}
            <line x1="204" y1="58" x2="204" y2="246" stroke={frameLine} strokeWidth="0.9" strokeDasharray="3 4" />

            {/* Right panel: Ultrasonic Smart Cane */}
            <line x1="236" y1="80" x2="306" y2="224" stroke={stroke} strokeWidth="2.8" />
            {/* Ergonomic handle */}
            <path d="M225 84 L244 75" stroke={amber} strokeWidth="5.5" strokeLinecap="round" />
            {/* Ground rolling tip */}
            <circle cx="308" cy="228" r="5.5" fill={panel} stroke={stroke} strokeWidth="1.7" />
            <line x1="292" y1="234" x2="366" y2="234" stroke={frameLine} strokeWidth="0.9" />
            {/* Ultrasonic sensor module (HC-SR04) */}
            <g transform="rotate(64 264 138)">
              <rect x="252" y="130" width="24" height="13" rx="2.5" fill={panel} stroke={accent} strokeWidth="1.35" />
              <circle cx="258" cy="136.5" r="2.8" stroke={stroke} strokeWidth="0.9" />
              <circle cx="270" cy="136.5" r="2.8" stroke={stroke} strokeWidth="0.9" />
            </g>
            {/* Expanding ultrasonic ping arcs (staggered opacity, zero position drift) */}
            <g stroke={accent} strokeWidth="1.4">
              <path d="M286 142 A24 24 0 0 1 298 122" className="bp-pulse-1" />
              <path d="M296 150 A38 38 0 0 1 316 112" className="bp-pulse-2" />
              <path d="M306 158 A54 54 0 0 1 334 102" className="bp-pulse-3" />
            </g>
            {/* Detected obstacle */}
            <rect x="342" y="96" width="26" height="68" rx="3" fill={panel} stroke={muted} strokeWidth="1.1" strokeDasharray="3 3" />
            <text x="355" y="133" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              OBJ
            </text>
            <text x="355" y="177" fill={accent} fontSize="6.4" fontFamily="monospace" textAnchor="middle">
              HC-SR04
            </text>
            <text x="294" y="254" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              ULTRASONIC SMART CANE
            </text>

            {/* Bottom suite legend */}
            <line x1="26" y1="263" x2="374" y2="263" stroke={frameLine} strokeWidth="0.7" />
            <text x="200" y="276" fill={muted} fontSize="6.3" fontFamily="monospace" textAnchor="middle" letterSpacing="0.8">
              + THERMOMETER · FETAL STETH · EXAM LAMP · DIGITAL SCALE
            </text>
          </g>
        )}

        {/* ── 03 · LOCAL-MATERIAL CNC PCB MILLING MACHINE ── */}
        {kind === "cnc" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
              FIG.03 · CNC PCB MILL &amp; GANTRY
            </text>
            <text x="374" y="34" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              OPEN HW
            </text>
            <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />

            {/* Machine outer frame rails (Y-axis) */}
            <rect x="44" y="64" width="10" height="170" rx="2" fill={panel} stroke={muted} strokeWidth="1" />
            <rect x="346" y="64" width="10" height="170" rx="2" fill={panel} stroke={muted} strokeWidth="1" />

            {/* Copper-clad PCB workpiece */}
            <rect x="66" y="72" width="268" height="154" rx="5" fill={panel} stroke={stroke} strokeWidth="1.4" />
            {[
              [78, 84],
              [322, 84],
              [78, 214],
              [322, 214],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.6" fill={bg} stroke={muted} strokeWidth="1" />
            ))}

            {/* Milled PCB traces */}
            <g stroke={accent} strokeWidth="1.5">
              <path d="M98 106 H148 L162 120 H190" className="bp-flow" />
              <path d="M98 140 H134 L148 154 H190" />
              <path d="M98 184 H152 L166 198 H258 L272 184 H304" className="bp-flow" />
              <path d="M236 122 H260 L272 110 H304" />
              <path d="M236 146 H298" />
            </g>

            {/* MCU footprint */}
            <rect x="190" y="114" width="46" height="46" rx="3" fill={bg} stroke={stroke} strokeWidth="1.4" />
            <text x="213" y="140" fill={stroke} fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              MCU
            </text>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <line x1="183" y1={122 + i * 10} x2="190" y2={122 + i * 10} stroke={amber} strokeWidth="2.1" />
                <line x1="236" y1={122 + i * 10} x2="243" y2={122 + i * 10} stroke={amber} strokeWidth="2.1" />
              </g>
            ))}

            {/* Drilled copper via pads */}
            {[
              [98, 106],
              [98, 140],
              [98, 184],
              [304, 110],
              [304, 146],
              [304, 184],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill={bg} stroke={amber} strokeWidth="1.5" />
            ))}

            {/* Moving X-axis gantry rail beam */}
            <rect x="44" y="166" width="312" height="12" rx="2" fill={panel} fillOpacity="0.88" stroke={stroke} strokeWidth="1.15" />
            <line x1="54" y1="172" x2="346" y2="172" stroke={muted} strokeWidth="0.7" strokeDasharray="3 3" />

            {/* Spindle carriage + rotating collet */}
            <rect x="256" y="146" width="32" height="40" rx="4" fill={panel} stroke={amber} strokeWidth="1.4" />
            <circle cx="272" cy="172" r="11" stroke={amber} strokeWidth="1.15" strokeDasharray="4 3" className="bp-spin" style={{ transformOrigin: "272px 172px" }} />
            <circle cx="272" cy="172" r="3.4" fill={amber} />

            {/* Dimension ruler */}
            <line x1="66" y1="246" x2="334" y2="246" stroke={muted} strokeWidth="0.8" />
            {[66, 133, 200, 267, 334].map((x) => (
              <line key={x} x1={x} y1="242" x2={x} y2="250" stroke={muted} strokeWidth="0.8" />
            ))}
            <text x="200" y="268" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              X / Y / Z CARTESIAN GANTRY · LOCAL MATERIALS
            </text>
          </g>
        )}

        {/* ── 04 · DELTA-TYPE 3D PRINTER KINEMATICS ── */}
        {kind === "delta" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
              FIG.04 · DELTA 3D PRINTER KINEMATICS
            </text>
            <text x="374" y="34" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              3-TOWER
            </text>
            <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />

            {/* Top triangular crown ellipse (3D perspective) */}
            <ellipse cx="200" cy="74" rx="92" ry="16" stroke={stroke} strokeWidth="1.2" opacity="0.65" />
            {/* Rear Tower C */}
            <line x1="200" y1="58" x2="200" y2="218" stroke={muted} strokeWidth="2.4" strokeDasharray="4 3" />
            {/* Bottom radial heated build plate */}
            <ellipse cx="200" cy="232" rx="92" ry="20" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <ellipse cx="200" cy="232" rx="64" ry="13" stroke={muted} strokeWidth="0.8" strokeDasharray="3 3" />
            <ellipse cx="200" cy="232" rx="34" ry="7" stroke={accent} strokeWidth="0.7" opacity="0.5" />

            {/* Front linear extrusion Towers A & B */}
            <rect x="104" y="72" width="8" height="162" rx="1.5" fill={panel} stroke={stroke} strokeWidth="1.3" />
            <rect x="288" y="72" width="8" height="162" rx="1.5" fill={panel} stroke={stroke} strokeWidth="1.3" />
            {/* Top NEMA stepper motor caps */}
            <rect x="100" y="61" width="16" height="11" rx="2" fill={panel} stroke={accent} strokeWidth="1.1" />
            <rect x="284" y="61" width="16" height="11" rx="2" fill={panel} stroke={accent} strokeWidth="1.1" />
            <rect x="192" y="51" width="16" height="10" rx="2" fill={panel} stroke={muted} strokeWidth="1" />

            {/* Carriages */}
            <rect x="99" y="108" width="18" height="16" rx="2.5" fill={panel} stroke={accent} strokeWidth="1.5" />
            <rect x="283" y="124" width="18" height="16" rx="2.5" fill={panel} stroke={accent} strokeWidth="1.5" />
            <rect x="191" y="88" width="18" height="16" rx="2.5" fill={panel} stroke={accent} strokeWidth="1.5" />

            {/* Parallel carbon delta arms */}
            <g stroke={accent} strokeWidth="1.5">
              <line x1="117" y1="113" x2="184" y2="173" />
              <line x1="117" y1="120" x2="187" y2="177" />
              <line x1="283" y1="129" x2="216" y2="173" />
              <line x1="283" y1="136" x2="213" y2="177" />
              <line x1="196" y1="104" x2="196" y2="169" />
              <line x1="204" y1="104" x2="204" y2="169" />
            </g>

            {/* Effector triangle + finned hotend + amber nozzle */}
            <polygon points="180,172 220,172 210,185 190,185" fill={panel} stroke={stroke} strokeWidth="1.45" />
            <rect x="193" y="185" width="14" height="9" rx="1" fill={panel} stroke={muted} strokeWidth="1" />
            <polygon points="196,194 204,194 200,204" fill={amber} stroke="none" />

            {/* Layered vessel being 3D printed */}
            <rect x="180" y="210" width="40" height="22" rx="2" fill={panel} fillOpacity="0.6" stroke={accent} strokeWidth="1.3" />
            <path d="M180 216 H220 M180 222 H220 M180 228 H220" stroke={accent} strokeWidth="0.85" opacity="0.7" />

            {/* Tower labels */}
            <text x="92" y="119" fill={muted} fontSize="7.8" fontFamily="monospace" textAnchor="end">
              A
            </text>
            <text x="308" y="135" fill={muted} fontSize="7.8" fontFamily="monospace">
              B
            </text>
            <text x="200" y="46" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              C
            </text>

            <text x="200" y="271" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              PARALLEL KINEMATICS · SEIFU-BIT MAKERSPACE
            </text>
          </g>
        )}

        {/* ── 05 · COVID-19 RAPID PPE MANUFACTURING RESPONSE ── */}
        {kind === "ppe" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
              FIG.05 · RAPID PPE SHIELD &amp; BATCH ARRAY
            </text>
            <text x="374" y="34" fill={amber} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              2,000+
            </text>
            <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />

            {/* Ergonomic face shield elevation */}
            <path d="M68 86 C68 62 176 62 176 86 V190 C176 220 68 220 68 190 Z" fill={panel} fillOpacity="0.65" stroke={stroke} strokeWidth="1.45" />
            {/* Rigid brow band */}
            <path d="M66 86 C66 60 178 60 178 86 C148 76 96 76 66 86 Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2.1" />
            {/* Elastic head strap */}
            <path d="M68 84 L50 95 V111 L68 101" stroke={muted} strokeWidth="1.15" />
            <path d="M176 84 L194 95 V111 L176 101" stroke={muted} strokeWidth="1.15" />
            {/* Visor vertical axis + curvature highlight */}
            <line x1="122" y1="62" x2="122" y2="220" stroke={muted} strokeWidth="0.75" strokeDasharray="4 4" />
            <path d="M84 102 V186" stroke={accent} strokeWidth="1" opacity="0.4" />
            <text x="122" y="240" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              SHIELD PROFILE
            </text>

            {/* Production Batch Matrix */}
            <g>
              {Array.from({ length: 48 }).map((_, idx) => {
                const col = idx % 8;
                const row = Math.floor(idx / 8);
                const active = idx < 40;
                const highlight = active && idx % 6 === 0;
                return (
                  <rect
                    key={idx}
                    x={224 + col * 18.5}
                    y={74 + row * 21}
                    width="12.5"
                    height="15"
                    rx="2.5"
                    stroke={active ? accent : muted}
                    strokeWidth="1"
                    fill={highlight ? accent : active ? panel : "none"}
                    opacity={active ? 0.92 : 0.32}
                  />
                );
              })}
            </g>

            {/* Progress bar */}
            <rect x="224" y="206" width="142" height="6" rx="3" fill={panel} stroke={frameLine} strokeWidth="0.8" />
            <rect x="224" y="206" width="124" height="6" rx="3" fill={accent} />
            <text x="295" y="227" fill={stroke} fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              2,000+ UNITS DELIVERED
            </text>
            <text x="295" y="240" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              CNC · LASER · 3D PRINT
            </text>

            <line x1="26" y1="256" x2="374" y2="256" stroke={frameLine} strokeWidth="0.7" />
            <text x="200" y="272" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              FRONTLINE HOSPITAL DISTRIBUTION · COVID-19
            </text>
          </g>
        )}

        {/* ── 06 · TURBO VENTILATOR PROJECT (NIFAS GREEN ENERGY) ── */}
        {kind === "turbine" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <text x="26" y="34" fill={muted} fontSize="7.6" fontFamily="monospace" letterSpacing="1.3">
              FIG.06 · TURBO VENTILATOR ROTOR PLAN
            </text>
            <text x="374" y="34" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              PASSIVE
            </text>
            <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />

            {/* Incoming wind streamlines */}
            <g stroke={accent} strokeWidth="1.35" className="bp-flow">
              <path d="M28 104 C76 104 106 94 128 110" />
              <path d="M28 148 H114" />
              <path d="M28 192 C76 192 106 202 128 186" />
            </g>
            <polygon points="120,148 111,144 111,152" fill={accent} />

            {/* Outer shroud / louver ring */}
            <circle cx="204" cy="148" r="76" stroke={muted} strokeWidth="0.9" strokeDasharray="4 4" />
            <circle cx="204" cy="148" r="66" fill={panel} stroke={stroke} strokeWidth="1.5" />
            <circle cx="204" cy="148" r="60" stroke={frameLine} strokeWidth="0.9" />

            {/* Rotating curved blades centered strictly at 204,148 */}
            <g className="bp-spin" style={{ transformOrigin: "204px 148px" }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <path
                  key={i}
                  d="M204 148 Q224 108 204 88"
                  stroke={i % 3 === 0 ? accent : stroke}
                  strokeWidth={i % 3 === 0 ? "1.65" : "1.15"}
                  transform={`rotate(${i * 30} 204 148)`}
                />
              ))}
            </g>
            <circle cx="204" cy="148" r="15" fill={bg} stroke={accent} strokeWidth="1.7" />
            <circle cx="204" cy="148" r="4" fill={amber} stroke="none" />

            {/* Exhaust streamlines with directional arrows */}
            <g stroke={muted} strokeWidth="1.2" className="bp-flow">
              <path d="M286 122 C316 116 340 108 368 108" />
              <path d="M292 148 H366" />
              <path d="M286 174 C316 180 340 188 368 188" />
            </g>
            <polygon points="373,148 365,144.5 365,151.5" fill={muted} />

            <line x1="26" y1="242" x2="374" y2="242" stroke={frameLine} strokeWidth="0.7" />
            <text x="204" y="259" fill={stroke} fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              NIFAS GREEN ENERGY
            </text>
            <text x="204" y="273" fill={muted} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              WIND-DRIVEN VENTILATION · 0 W INPUT
            </text>
          </g>
        )}

        {/* ── 07 · ELECTRIC KART — CUSTOM EV PLATFORM (ARCHITECTURE PHASE) ── */}
        {kind === "evkart" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {!hideHeader && (
              <>
                <text x="26" y="34" fill={muted} fontSize="7.4" fontFamily="monospace" letterSpacing="1.2">
                  FIG.07 · CUSTOM EV KART ARCHITECTURE
                </text>
                <text x="374" y="34" fill={amber} fontSize="7.4" fontFamily="monospace" textAnchor="end" fontWeight="600">
                  IN SIZING
                </text>
                <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />
              </>
            )}

            {/* 4 Wheels */}
            <rect x="66" y="74" width="38" height="20" rx="5" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <rect x="66" y="206" width="38" height="20" rx="5" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <rect x="284" y="70" width="46" height="24" rx="6" fill={panel} stroke={stroke} strokeWidth="1.5" />
            <rect x="284" y="206" width="46" height="24" rx="6" fill={panel} stroke={stroke} strokeWidth="1.5" />

            {/* Front steering tie-rod & rear solid axle */}
            <line x1="85" y1="94" x2="85" y2="206" stroke={muted} strokeWidth="1.6" />
            <line x1="307" y1="94" x2="307" y2="206" stroke={stroke} strokeWidth="2.4" />
            <circle cx="85" cy="150" r="6" fill={panel} stroke={accent} strokeWidth="1.3" />
            <line x1="85" y1="150" x2="128" y2="150" stroke={accent} strokeWidth="1.1" strokeDasharray="4 3" />

            {/* Tubular structural chassis outline */}
            <path
              d="M72 114 L124 102 H276 L320 116 V184 L276 198 H124 L72 186 Z"
              stroke={stroke}
              strokeWidth="1.8"
              fill={panel}
              fillOpacity="0.4"
            />
            <path d="M124 102 V198 M242 102 V198" stroke={frameLine} strokeWidth="1" strokeDasharray="4 4" />

            {/* Traction Battery Pack & BMS */}
            <rect x="136" y="118" width="90" height="64" rx="6" fill={bg} stroke={accent} strokeWidth="1.5" />
            <line x1="154" y1="128" x2="154" y2="172" stroke={accent} strokeWidth="0.9" opacity="0.6" />
            <line x1="172" y1="128" x2="172" y2="172" stroke={accent} strokeWidth="0.9" opacity="0.6" />
            <line x1="190" y1="128" x2="190" y2="172" stroke={accent} strokeWidth="0.9" opacity="0.6" />
            <line x1="208" y1="128" x2="208" y2="172" stroke={accent} strokeWidth="0.9" opacity="0.6" />
            <text x="181" y="148" fill={accent} fontSize="7.8" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              PACK + BMS
            </text>
            <text x="181" y="160" fill={muted} fontSize="6.1" fontFamily="monospace" textAnchor="middle">
              THERMAL / OC
            </text>

            {/* VCU & E-Stop Safety Interlock */}
            <rect x="160" y="72" width="44" height="22" rx="4" fill={panel} stroke={amber} strokeWidth="1.3" />
            <text x="182" y="86" fill={amber} fontSize="6.6" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              VCU
            </text>
            <path d="M182 94 V118" stroke={amber} strokeWidth="1.2" className="bp-flow" />

            {/* E-Stop badge */}
            <circle cx="116" cy="150" r="8" fill={panel} stroke={amber} strokeWidth="1.4" />
            <circle cx="116" cy="150" r="3.5" fill={amber} stroke="none" className="bp-pulse-1" />
            <text x="116" y="170" fill={amber} fontSize="5.6" fontFamily="monospace" textAnchor="middle">
              E-STOP
            </text>

            {/* Controller & Drive Motor */}
            <rect x="248" y="114" width="38" height="30" rx="4" fill={panel} stroke={accent} strokeWidth="1.3" />
            <text x="267" y="132" fill={accent} fontSize="6.2" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              CTRL
            </text>
            <circle cx="272" cy="172" r="14" fill={panel} stroke={stroke} strokeWidth="1.4" />
            <g className="bp-spin" style={{ transformOrigin: "272px 172px" }}>
              <path d="M272 162 V182 M262 172 H282" stroke={accent} strokeWidth="1.1" />
            </g>
            <text x="272" y="175" fill={stroke} fontSize="5.2" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              M
            </text>
            <path d="M226 129 H248" stroke={accent} strokeWidth="1.6" className="bp-flow" />
            <path d="M267 144 V158" stroke={accent} strokeWidth="1.4" className="bp-flow" />
            <path d="M286 172 H307" stroke={amber} strokeWidth="2.2" />

            {/* Mechanical Brake Calliper */}
            <rect x="299" y="118" width="16" height="12" rx="2" fill={panel} stroke={amber} strokeWidth="1.1" />
            <text x="342" y="126" fill={muted} fontSize="5.6" fontFamily="monospace">
              BRAKE
            </text>

            {/* Telemetry Readout Footer */}
            <line x1="26" y1="244" x2="374" y2="244" stroke={frameLine} strokeWidth="0.7" />
            <text x="200" y="264" fill={muted} fontSize="6.5" fontFamily="monospace" textAnchor="middle" letterSpacing="0.8">
              DIAGNOSTICS: PACK V · CURRENT · TEMP · RPM · SPEED
            </text>
            <text x="200" y="276" fill={amber} fontSize="6.1" fontFamily="monospace" textAnchor="middle" letterSpacing="0.9">
              PRE-BENCH VALIDATION · NO SPECS FABRICATED
            </text>
          </g>
        )}

        {/* ── 08 · NEXASENSE — ALL-IN-ONE IOT MONITORING SYSTEM (MVP) ── */}
        {kind === "nexasense" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {!hideHeader && (
              <>
                <text x="26" y="34" fill={muted} fontSize="7.4" fontFamily="monospace" letterSpacing="1.2">
                  FIG.08 · NEXASENSE EDGE-TO-CLOUD
                </text>
                <text x="374" y="34" fill={accent} fontSize="7.4" fontFamily="monospace" textAnchor="end" fontWeight="600">
                  MVP ARCH
                </text>
                <line x1="26" y1="44" x2="374" y2="44" stroke={frameLine} strokeWidth="0.7" />
              </>
            )}

            {/* Left Column: Plug-and-Play Modules */}
            <rect x="28" y="66" width="90" height="40" rx="6" fill={panel} stroke={accent} strokeWidth="1.25" />
            <text x="73" y="84" fill={stroke} fontSize="6.8" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              NEXA-WATER
            </text>
            <text x="73" y="96" fill={muted} fontSize="5.6" fontFamily="monospace" textAnchor="middle">
              AUTO-ID NODE
            </text>

            <rect x="28" y="122" width="90" height="40" rx="6" fill={panel} stroke={amber} strokeWidth="1.25" />
            <text x="73" y="140" fill={stroke} fontSize="6.8" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              NEXA-POWER
            </text>
            <text x="73" y="152" fill={muted} fontSize="5.6" fontFamily="monospace" textAnchor="middle">
              AUTO-ID NODE
            </text>

            <rect x="28" y="178" width="90" height="40" rx="6" fill={panel} stroke={muted} strokeWidth="1.15" strokeDasharray="4 3" />
            <text x="73" y="196" fill={stroke} fontSize="6.4" fontFamily="monospace" textAnchor="middle" fontWeight="600">
              FIRE / ENV
            </text>
            <text x="73" y="208" fill={muted} fontSize="5.5" fontFamily="monospace" textAnchor="middle">
              EXPANDABLE
            </text>

            {/* Bus lines -> Edge Hub */}
            <path d="M118 86 H142 V132 H152" stroke={accent} strokeWidth="1.3" className="bp-flow" />
            <path d="M118 142 H152" stroke={amber} strokeWidth="1.3" className="bp-flow" />
            <path d="M118 198 H142 V152 H152" stroke={muted} strokeWidth="1.2" className="bp-flow" />

            {/* Center: NEXA Core ESP32-S3 */}
            <rect x="152" y="94" width="96" height="96" rx="10" fill={panel} stroke={accent} strokeWidth="1.8" />
            <rect x="164" y="106" width="72" height="72" rx="6" fill={bg} stroke={frameLine} strokeWidth="1" />
            <circle cx="200" cy="122" r="3.5" fill={accent} className="bp-pulse-1" stroke="none" />
            <text x="200" y="140" fill={accent} fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              NEXA CORE
            </text>
            <text x="200" y="153" fill={stroke} fontSize="6.6" fontFamily="monospace" textAnchor="middle">
              ESP32-S3
            </text>
            <text x="200" y="166" fill={muted} fontSize="5.4" fontFamily="monospace" textAnchor="middle">
              BUFFER · EDGE AI
            </text>

            {/* Hub -> Backend */}
            <path d="M248 142 H276" stroke={accent} strokeWidth="1.5" className="bp-flow" />
            <text x="262" y="132" fill={muted} fontSize="5.1" fontFamily="monospace" textAnchor="middle">
              MQTT
            </text>
            <text x="262" y="154" fill={muted} fontSize="5.1" fontFamily="monospace" textAnchor="middle">
              MODBUS
            </text>

            {/* Right Column: Backend & React UI */}
            <rect x="276" y="76" width="96" height="54" rx="7" fill={panel} stroke={stroke} strokeWidth="1.3" />
            <text x="324" y="98" fill={stroke} fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              FASTAPI
            </text>
            <text x="324" y="112" fill={accent} fontSize="6.2" fontFamily="monospace" textAnchor="middle">
              TIMESCALEDB
            </text>

            <path d="M324 130 V152" stroke={accent} strokeWidth="1.3" className="bp-flow" />

            <rect x="276" y="152" width="96" height="58" rx="7" fill={panel} stroke={accent} strokeWidth="1.3" />
            <text x="324" y="175" fill={accent} fontSize="6.8" fontFamily="monospace" textAnchor="middle" fontWeight="700">
              REACT UI
            </text>
            <text x="324" y="188" fill={muted} fontSize="5.6" fontFamily="monospace" textAnchor="middle">
              DYNAMIC MODULES
            </text>
            <text x="324" y="199" fill={amber} fontSize="5.5" fontFamily="monospace" textAnchor="middle">
              EN / አማርኛ
            </text>

            {/* Footer */}
            <line x1="26" y1="244" x2="374" y2="244" stroke={frameLine} strokeWidth="0.7" />
            <text x="200" y="264" fill={muted} fontSize="6.4" fontFamily="monospace" textAnchor="middle" letterSpacing="0.8">
              OFFLINE BUFFER · CROSS-DOMAIN CORRELATION · GUARDRAILS
            </text>
            <text x="200" y="276" fill={accent} fontSize="6.1" fontFamily="monospace" textAnchor="middle" letterSpacing="0.9">
              ACTIVE DEVELOPMENT · MVP ARCHITECTURE
            </text>
          </g>
        )}

        {/* ── YOUTUBE CHANNEL ARCHIVE CARD ── */}
        {kind === "channel" && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Keep top-left area clear for overlay badge pill */}
            <text x="374" y="34" fill={amber} fontSize="7.8" fontFamily="monospace" textAnchor="end" fontWeight="600">
              BUILDS &amp; LAB
            </text>
            <rect x="64" y="74" width="272" height="148" rx="14" fill={panel} stroke={stroke} strokeWidth="1.35" />
            <line x1="64" y1="100" x2="336" y2="100" stroke={frameLine} strokeWidth="0.8" />
            <circle cx="80" cy="87" r="2.8" fill={muted} />
            <circle cx="91" cy="87" r="2.8" fill={muted} />
            <circle cx="102" cy="87" r="2.8" fill={accent} />

            {/* Timeline scrubber */}
            <path d="M84 242 H316" stroke={muted} strokeWidth="1.4" opacity="0.5" />
            <path d="M84 242 H186" stroke={accent} strokeWidth="2.6" />
            <circle cx="186" cy="242" r="4.2" fill={amber} stroke="none" />

            <text x="200" y="268" fill={muted} fontSize="6.8" fontFamily="monospace" textAnchor="middle">
              ENGINEERING BUILDS &amp; MAKERSPACE SHOWCASES
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Minimalist geometric architectural fallback for Fasil's portrait frame. */
export function PortraitFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-between overflow-hidden bg-obsidian p-6 text-snow",
        className,
      )}
    >
      <svg viewBox="0 0 320 400" className="absolute inset-0 h-full w-full opacity-55" aria-hidden>
        <defs>
          <pattern id="portrait-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="400" fill="url(#portrait-grid)" />
        <circle
          cx="160"
          cy="192"
          r="98"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1"
          opacity="0.55"
          strokeDasharray="4 4"
          className="bp-spin"
          style={{ transformOrigin: "160px 192px" }}
        />
        <circle cx="160" cy="192" r="72" fill="none" stroke="rgba(243,245,247,0.22)" strokeWidth="1" />
        <line x1="20" y1="192" x2="300" y2="192" stroke="rgba(148,163,184,0.18)" strokeWidth="0.8" />
        <line x1="160" y1="30" x2="160" y2="360" stroke="rgba(148,163,184,0.18)" strokeWidth="0.8" />
        <path d="M24 58 H36 M30 52 V64" stroke="#2DD4BF" strokeWidth="1.2" />
        <path d="M284 340 H296 M290 334 V346" stroke="#F59E0B" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
        <span>FTW / 01</span>
        <span className="text-teal-bright">SiT · ADDIS</span>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="font-sans text-[4.5rem] font-semibold leading-none tracking-[-0.06em] text-snow sm:text-[5.25rem]">
          FTW
        </span>
        <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
          Addis Ababa · Ethiopia
        </span>
      </div>

      <div className="relative z-10 flex items-end justify-between font-mono text-[10px] text-mist">
        <span>9.0192° N</span>
        <span className="text-snow/75">Lab Supervisor @ SiT</span>
      </div>
    </div>
  );
}
