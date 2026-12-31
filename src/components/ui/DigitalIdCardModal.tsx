"use client";

import { Download, RotateCw, X } from "lucide-react";
import Image from "next/image";
import QRCode from "qrcode";
import { useEffect, useState, type PointerEvent } from "react";
import { toast } from "sonner";
import { contact, profile } from "@/data/portfolio";
import { cn } from "@/lib/client-utils";
import { useLiveClock } from "@/hooks/useLiveClock";
import { playConfirm, playDetent } from "@/lib/soundEngine";
import { LinkedInIcon, TelegramIcon } from "@/components/ui/BrandIcons";

interface DigitalIdCardModalProps {
  open: boolean;
  onClose: () => void;
}

function downloadVCard() {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Wondafrash;Fasil;Tariku;;",
    `FN:${profile.name}`,
    "ORG:SiT — Addis Ababa",
    "TITLE:Lab Supervisor | Electromechanical Engineer | MedTech Builder",
    `TEL;TYPE=CELL:+251941683269`,
    `EMAIL;TYPE=INTERNET:${contact.emails[0]}`,
    `EMAIL;TYPE=WORK:${contact.emails[1]}`,
    "ADR;TYPE=WORK:;;Addis Ababa;;;Ethiopia",
    `URL:https://fasil-tariku-portfolio.vercel.app`,
    `URL:${contact.linkedin}`,
    `NOTE:Telegram ${contact.telegramHandle} (${contact.telegram})`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Fasil-Tariku-Wondafrash.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  playConfirm();
  toast.success("Contact saved (.vcf)", { description: profile.name });
}

export default function DigitalIdCardModal({ open, onClose }: DigitalIdCardModalProps) {
  const [flipped, setFlipped] = useState(false);
  const [qrTarget, setQrTarget] = useState<"telegram" | "linkedin">("telegram");
  const [qrSvg, setQrSvg] = useState<string>("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const time = useLiveClock(profile.timezone, true);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const value = qrTarget === "telegram" ? contact.telegram : contact.linkedin;
    let active = true;
    QRCode.toString(value, {
      type: "svg",
      margin: 1,
      color: { dark: "#0E1116", light: "#FFFFFF" },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open, qrTarget]);

  if (!open) return null;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[92] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Digital Identity Card"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex w-full items-center justify-between text-snow">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-teal-bright">
            Digital Engineer Card · 3D Flip
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close digital ID card"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line-dark bg-elevated text-snow hover:border-teal-bright hover:text-teal-bright"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3D Tiltable Card Container */}
        <div
          className="w-full"
          style={{ perspective: "1200px" }}
          onPointerMove={onMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        >
          <div
            className="relative h-[265px] w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[275px]"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            }}
          >
            {/* FRONT FACE */}
            <div
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-bright/35 bg-obsidian p-6 text-snow shadow-2xl"
              style={{ backfaceVisibility: "hidden" }}
            >
              {/* Specular glare */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(45,212,191,0.22), transparent 65%)`,
                }}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-teal-bright/50 bg-elevated">
                    <Image
                      src={profile.portrait}
                      alt={profile.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-amber">
                      {profile.currentRole}
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold leading-tight tracking-tight text-snow">
                      {profile.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] text-mist">
                      Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-bright">
                  FTW
                </span>
              </div>

              <div className="relative space-y-2 border-t border-line-dark pt-4 font-mono text-[10.5px]">
                <div className="flex items-center justify-between text-snow/85">
                  <span className="text-mist">Telegram</span>
                  <span className="text-teal-bright">{contact.telegramHandle}</span>
                </div>
                <div className="flex items-center justify-between text-snow/85">
                  <span className="text-mist">Email</span>
                  <span>{contact.emails[0]}</span>
                </div>
                <div className="flex items-center justify-between text-snow/85">
                  <span className="text-mist">Phone</span>
                  <span>{contact.phone}</span>
                </div>
              </div>

              <div className="relative flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist">
                <span>{profile.coordinates}</span>
                <span className="tabular-nums text-teal-bright">{time} EAT</span>
              </div>
            </div>

            {/* BACK FACE — Scannable QR */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-teal-bright/40 bg-elevated p-5 text-snow shadow-2xl"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-bright">
                  Scan to Connect
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      playDetent();
                      setQrTarget("telegram");
                    }}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase transition-colors",
                      qrTarget === "telegram"
                        ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                        : "border-line-dark text-mist hover:text-snow",
                    )}
                  >
                    <TelegramIcon className="h-3 w-3" /> TG
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playDetent();
                      setQrTarget("linkedin");
                    }}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase transition-colors",
                      qrTarget === "linkedin"
                        ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                        : "border-line-dark text-mist hover:text-snow",
                    )}
                  >
                    <LinkedInIcon className="h-3 w-3" /> IN
                  </button>
                </div>
              </div>

              <div
                className="h-[152px] w-[152px] overflow-hidden rounded-xl bg-white p-2 shadow-inner [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />

              <p className="font-mono text-[10px] text-mist">
                {qrTarget === "telegram" ? `t.me/FA16AD (${contact.telegramHandle})` : "LinkedIn · Fasil Tariku"}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex w-full flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              playDetent();
              setFlipped((f) => !f);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-teal-bright/50 bg-elevated px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-snow transition-colors hover:bg-teal-bright hover:text-obsidian"
          >
            <RotateCw className="h-3.5 w-3.5" />
            {flipped ? "Show Front" : "Flip to QR"}
          </button>

          <button
            type="button"
            onClick={downloadVCard}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-teal-bright"
          >
            <Download className="h-3.5 w-3.5" />
            Save Contact (.vcf)
          </button>
        </div>
      </div>
    </div>
  );
}
