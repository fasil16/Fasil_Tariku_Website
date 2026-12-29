"use client";

import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import MagneticButton from "@/components/layout/MagneticButton";

/**
 * Seamless two-tier CV download button:
 *  1. Checks `/cv/Fasil-Tariku-CV.pdf` via lightweight HEAD request.
 *  2. If present (200 OK), triggers immediate file download.
 *  3. Otherwise opens the dedicated printable `/cv` page with zero dev warnings.
 */
export default function DownloadCvButton({ className }: { className?: string }) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);

  const handleClick = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await fetch(profile.cv, { method: "HEAD", cache: "no-store" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = profile.cv;
        a.download = "Fasil-Tariku-CV.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }
    } catch {
      // Fall through cleanly to the printable /cv page
    } finally {
      setChecking(false);
    }
    router.push("/cv");
  };

  return (
    <MagneticButton
      onClick={handleClick}
      className={
        className ??
        "border border-teal-bright/40 bg-elevated px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-snow transition-colors hover:border-teal-bright"
      }
      fillClassName="bg-teal"
      ariaLabel="Download CV or open printable resume"
    >
      <Download className="h-3.5 w-3.5" />
      <span>{checking ? "Preparing CV…" : "Download CV"}</span>
    </MagneticButton>
  );
}
