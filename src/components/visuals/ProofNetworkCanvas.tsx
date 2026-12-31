"use client";

import { useEffect, useRef, useState } from "react";
import { certificates, type CertificateRecord } from "@/data/certificates";
import { playDetent } from "@/lib/soundEngine";

interface ProofNetworkCanvasProps {
  onSelectCertificate: (cert: CertificateRecord) => void;
}

interface HubDef {
  id: string;
  label: string;
  short: string;
  angle: number;
  color: string;
  match: (c: CertificateRecord) => boolean;
}

const HUBS: HubDef[] = [
  {
    id: "cambridge-ovsi",
    label: "Cambridge / CGE / OVSI",
    short: "OVSI",
    angle: -Math.PI * 0.85,
    color: "#2DD4BF",
    match: (c) => c.id === "bit-ovsi-confirmation" || c.id === "bitec-ovsi-delta-medtech",
  },
  {
    id: "who",
    label: "WHO / OpenWHO",
    short: "WHO",
    angle: -Math.PI * 0.45,
    color: "#0D9488",
    match: (c) => c.id === "openwho-respiratory-2023",
  },
  {
    id: "un-eu-giz",
    label: "UN FAO · EU BIC · GIZ",
    short: "ToT",
    angle: -Math.PI * 0.08,
    color: "#F59E0B",
    match: (c) => c.category === "UN / EU / GIZ ToT",
  },
  {
    id: "mols-edi",
    label: "MoLS / EDI / Mastercard",
    short: "Awards",
    angle: Math.PI * 0.28,
    color: "#F59E0B",
    match: (c) => c.category === "Awards & Grants",
  },
  {
    id: "bdu-bitec",
    label: "BDU · BiT · BiTec",
    short: "BiT-BDU",
    angle: Math.PI * 0.65,
    color: "#2DD4BF",
    match: (c) =>
      c.category === "Mentorship & Conferences" ||
      c.id === "bitec-cnc-laser-3d" ||
      c.id === "bitec-covid-ppe" ||
      c.id === "bitec-turbo-ventilator" ||
      c.id === "icast-2021-digital-scale",
  },
  {
    id: "tvet",
    label: "Federal TVET",
    short: "TVET",
    angle: Math.PI * 0.96,
    color: "#94A3B8",
    match: (c) => c.category === "Vocational",
  },
];

interface NodeHit {
  cert: CertificateRecord;
  x: number;
  y: number;
  r: number;
}

/**
 * Interactive "Verification Constellation" Proof Network graph.
 * Connects Fasil (center) → 6 institutional hubs → all 24 verified certificates.
 * Hover highlights connections; clicking any certificate node opens it in the Lightbox.
 */
export default function ProofNetworkCanvas({ onSelectCertificate }: ProofNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const hitsRef = useRef<NodeHit[]>([]);
  const hoveredIdRef = useRef<string | null>(null);
  const [hoveredCert, setHoveredCert] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let active = true;

    const assignBuckets = () => {
      const assigned = new Set<string>();
      const buckets = HUBS.map((hub) => {
        const items = certificates.filter((c) => !assigned.has(c.id) && hub.match(c));
        items.forEach((c) => assigned.add(c.id));
        return { hub, items };
      });
      const leftovers = certificates.filter((c) => !assigned.has(c.id));
      if (leftovers.length) {
        buckets[4].items.push(...leftovers);
      }
      return buckets;
    };
    const buckets = assignBuckets();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = host.clientWidth || 720;
      const h = host.clientHeight || 480;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      if (!active) return;
      const sec = t * 0.001;
      const w = host.clientWidth || 720;
      const h = host.clientHeight || 480;
      const cx = w / 2;
      const cy = h / 2;
      const hubRadius = Math.min(w, h) * 0.285;
      const leafSpread = Math.min(w, h) * 0.145;

      ctx.clearRect(0, 0, w, h);

      // Subtle concentric drafting rings
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
      ctx.setLineDash([4, 6]);
      [hubRadius, hubRadius + leafSpread * 0.88].forEach((rr) => {
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      const hits: NodeHit[] = [];

      buckets.forEach(({ hub, items }, hIdx) => {
        const drift = Math.sin(sec * 0.35 + hIdx * 1.1) * 0.03;
        const hx = cx + Math.cos(hub.angle + drift) * hubRadius;
        const hy = cy + Math.sin(hub.angle + drift) * hubRadius;

        // Center -> Hub edge
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(hx, hy);
        ctx.strokeStyle = `${hub.color}55`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Certificate leaf nodes orbiting each hub
        const span = Math.max(0.7, items.length * 0.34);
        items.forEach((cert, i) => {
          const offset = items.length === 1 ? 0 : (i / (items.length - 1) - 0.5) * span;
          const leafAngle = hub.angle + drift + offset;
          const lr = leafSpread * (0.78 + (i % 2) * 0.26);
          const lx = hx + Math.cos(leafAngle) * lr;
          const ly = hy + Math.sin(leafAngle) * lr;
          const isHover = hoveredIdRef.current === cert.id;
          const r = isHover ? 9 : cert.highlight || cert.verifyUrl ? 7 : 5.5;

          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(lx, ly);
          ctx.strokeStyle = isHover ? "#2DD4BF" : "rgba(148,163,184,0.28)";
          ctx.lineWidth = isHover ? 1.8 : 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.fillStyle = isHover ? "#2DD4BF" : cert.highlight ? "#F59E0B" : hub.color;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = "#0E1116";
          ctx.stroke();

          hits.push({ cert, x: lx, y: ly, r: r + 7 });
        });

        // Hub node
        ctx.beginPath();
        ctx.arc(hx, hy, 18, 0, Math.PI * 2);
        ctx.fillStyle = "#151A22";
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = hub.color;
        ctx.stroke();

        ctx.fillStyle = "#F3F5F7";
        ctx.font = "600 9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(hub.short, hx, hy);

        ctx.fillStyle = "rgba(148,163,184,0.85)";
        ctx.font = "500 9.5px ui-monospace, monospace";
        ctx.fillText(hub.label, hx, hy + 28);
      });

      // Center Fasil node
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#0D9488";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#2DD4BF";
      ctx.stroke();

      ctx.fillStyle = "#0E1116";
      ctx.font = "700 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("FTW", cx, cy);

      hitsRef.current = hits;
      rafId = window.requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const findHit = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    return (
      hitsRef.current.find((n) => Math.hypot(x - n.x, y - n.y) <= n.r) ?? null
    );
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line-dark bg-obsidian">
      <div ref={hostRef} className="relative h-[460px] w-full sm:h-[540px]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const hit = findHit(e.clientX, e.clientY);
            hoveredIdRef.current = hit?.cert.id ?? null;
            setHoveredCert(hit?.cert ?? null);
          }}
          onMouseLeave={() => {
            hoveredIdRef.current = null;
            setHoveredCert(null);
          }}
          onClick={(e) => {
            const hit = findHit(e.clientX, e.clientY);
            if (hit) {
              playDetent();
              onSelectCertificate(hit.cert);
            }
          }}
          className={`block h-full w-full ${hoveredCert ? "cursor-pointer" : "cursor-default"}`}
          aria-label="Interactive verification constellation network linking Fasil to 24 verified certificates"
        />
      </div>

      {/* Top instruction strip */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-line-dark bg-elevated/90 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist backdrop-blur-xs">
        24 Certificates · 6 Hubs · Click any node to inspect
      </div>

      {/* Hover readout */}
      <div className="border-t border-line-dark bg-elevated px-4 py-3 font-mono text-xs text-snow">
        {hoveredCert ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-teal-bright">{hoveredCert.title}</span>
            <span className="text-[10.5px] text-mist">
              {hoveredCert.issuer} · {hoveredCert.date}
            </span>
          </div>
        ) : (
          <span className="text-[11px] text-mist">
            Hover or click any outer node to view the verified certificate, issuer, and live link.
          </span>
        )}
      </div>
    </div>
  );
}
