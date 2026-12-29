"use client";

import { Printer } from "lucide-react";

export default function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-snow transition-colors hover:bg-teal print:hidden"
    >
      <Printer className="h-3.5 w-3.5" />
      Print / Save as PDF
    </button>
  );
}
