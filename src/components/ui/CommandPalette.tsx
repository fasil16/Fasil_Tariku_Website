"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileBadge,
  FileText,
  FlaskConical,
  Grid,
  IdCard,
  Layers,
  Mail,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { certificates } from "@/data/certificates";
import { engineeringProjects } from "@/data/engineeringProjects";
import { contact, currentProjects, futurePathway, projects } from "@/data/portfolio";
import { copyText, useScrollTo } from "@/lib/client-utils";
import { playConfirm, playDetent } from "@/lib/soundEngine";
import { useStudio, type AudienceLens } from "@/components/providers/StudioProvider";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";

const LENSES: { id: AudienceLens; label: string; desc: string }[] = [
  { id: "all", label: "All Work", desc: "Reset executive filter" },
  { id: "medtech", label: "MedTech & Global Health", desc: "OVSI, PPE, WHO & BiT-BDU proof" },
  { id: "robotics", label: "Robotics & Embedded", desc: "ESP32, YOLO11n, CleanSlice" },
  { id: "venture", label: "Venture & Incubation", desc: "Bruh $5k, TOM, FAO/EU/GIZ ToT" },
];

export default function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    blueprintMode,
    toggleBlueprintMode,
    indexMode,
    toggleIndexMode,
    soundEnabled,
    toggleSound,
    audienceLens,
    setAudienceLens,
    setIdCardOpen,
    setArchiveOpen,
  } = useStudio();
  const router = useRouter();
  const pathname = usePathname();
  const scrollTo = useScrollTo();

  useEffect(() => {
    if (!commandOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [commandOpen]);

  if (!commandOpen) return null;

  const close = () => setCommandOpen(false);

  const goSection = (hash: string) => {
    close();
    playDetent();
    if (pathname !== "/") {
      router.push(`/${hash}`);
    } else {
      window.setTimeout(() => scrollTo(hash), 60);
    }
  };

  const goRoute = (href: string) => {
    close();
    playDetent();
    router.push(href);
  };

  const doCopy = async (label: string, value: string) => {
    close();
    const ok = await copyText(value);
    if (ok) {
      playConfirm();
      toast.success(`Copied ${label}`, { description: value });
    }
  };

  const keyCerts = certificates.filter((c) => c.highlight || c.verifyUrl);

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center bg-obsidian/70 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={close}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-dark bg-obsidian text-snow shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="flex flex-col" label="Search portfolio commands">
          <div className="flex items-center gap-3 border-b border-line-dark px-4 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-teal-bright" />
            <Command.Input
              autoFocus
              placeholder="Search projects, certificates, modes, or contacts..."
              className="w-full bg-transparent text-sm text-snow outline-none placeholder:text-mist/70"
            />
            <button
              type="button"
              onClick={close}
              className="rounded border border-line-dark px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-mist hover:text-snow"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[58vh] overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center font-mono text-xs text-mist">
              No matching command or project.
            </Command.Empty>

            {/* Executive Audience Lenses */}
            <Command.Group
              heading="Audience Lenses"
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              {LENSES.map((lens) => (
                <Command.Item
                  key={lens.id}
                  value={`lens ${lens.label} ${lens.desc}`}
                  onSelect={() => {
                    setAudienceLens(lens.id);
                    playConfirm();
                    toast(`Audience lens: ${lens.label}`);
                    close();
                  }}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="flex items-center gap-2.5">
                    <Compass className="h-4 w-4 text-teal-bright" />
                    <span>{lens.label}</span>
                  </span>
                  <span className="font-mono text-[10px] text-mist">
                    {audienceLens === lens.id ? "Active" : lens.desc}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Modes & Precision Tools */}
            <Command.Group
              heading="Modes & Tools"
              className="mt-1 border-t border-line-dark/70 pt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              <Command.Item
                value="blueprint cad x-ray inspection mode shift b"
                onSelect={() => {
                  toggleBlueprintMode();
                  close();
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <Grid className="h-4 w-4 text-teal-bright" />
                  <span>CAD Blueprint / X-Ray Mode</span>
                </span>
                <span className="font-mono text-[10px] text-mist">
                  {blueprintMode ? "ON · " : ""}Shift+B
                </span>
              </Command.Item>

              <Command.Item
                value="swiss index table editorial toggle shift x"
                onSelect={() => {
                  toggleIndexMode();
                  close();
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-teal-bright" />
                  <span>Switch to {indexMode === "swiss" ? "Editorial Cards" : "Swiss Index"}</span>
                </span>
                <span className="font-mono text-[10px] text-mist">Shift+X</span>
              </Command.Item>

              <Command.Item
                value="sound mechanical audio detent click mute"
                onSelect={() => {
                  toggleSound();
                  close();
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-amber" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-mist" />
                  )}
                  <span>Mechanical Soundscape</span>
                </span>
                <span className="font-mono text-[10px] text-mist">
                  {soundEnabled ? "ON" : "OFF"}
                </span>
              </Command.Item>

              <Command.Item
                value="digital id card qr code vcard contact flip"
                onSelect={() => {
                  close();
                  playDetent();
                  setIdCardOpen(true);
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <IdCard className="h-4 w-4 text-teal-bright" />
                  <span>Open 3D Digital ID Card / QR</span>
                </span>
                <span className="font-mono text-[10px] text-mist">vCard</span>
              </Command.Item>

              <Command.Item
                value="cv resume pdf download print"
                onSelect={() => goRoute("/cv")}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-teal-bright" />
                  <span>Open Printable CV / Save PDF</span>
                </span>
                <span className="font-mono text-[10px] text-mist">/cv</span>
              </Command.Item>
            </Command.Group>

            {/* Flagship Case Studies */}
            <Command.Group
              heading="Flagship Engineering Case Studies"
              className="mt-1 border-t border-line-dark/70 pt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              {engineeringProjects.map((p) => (
                <Command.Item
                  key={p.slug}
                  value={`flagship ${p.title} ${p.domainTags.join(" ")}`}
                  onSelect={() => goRoute(`/projects/${p.slug}`)}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <FlaskConical className="h-4 w-4 shrink-0 text-amber" />
                    <span className="truncate">{p.title}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-mist" />
                </Command.Item>
              ))}
            </Command.Group>

            {/* Trajectory */}
            <Command.Group
              heading="Trajectory (Built · Building · Future)"
              className="mt-1 border-t border-line-dark/70 pt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              {projects.map((p) => (
                <Command.Item
                  key={p.id}
                  value={`built ${p.title} ${p.category} ${p.keyMetric}`}
                  onSelect={() => goSection("#work")}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-snow/85 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="truncate">
                    <span className="mr-2 font-mono text-[10px] text-teal-bright">{p.index}</span>
                    {p.shortTitle}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-mist">Built</span>
                </Command.Item>
              ))}
              {currentProjects.map((b) => (
                <Command.Item
                  key={b.id}
                  value={`building lab sit ${b.title}`}
                  onSelect={() => goSection("#work")}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-snow/85 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="truncate">{b.title}</span>
                  <span className="shrink-0 font-mono text-[10px] text-amber">Building</span>
                </Command.Item>
              ))}
              {futurePathway.map((f) => (
                <Command.Item
                  key={f.id}
                  value={`future horizon ${f.title}`}
                  onSelect={() => goSection("#work")}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-snow/75 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="truncate">{f.title}</span>
                  <span className="shrink-0 font-mono text-[10px] text-mist">Horizon</span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Verified Certificates */}
            <Command.Group
              heading="Verified Proof & Certificates"
              className="mt-1 border-t border-line-dark/70 pt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              <Command.Item
                value="proof archive network certificates 24"
                onSelect={() => {
                  close();
                  playDetent();
                  setArchiveOpen(true);
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <FileBadge className="h-4 w-4 text-teal-bright" />
                  <span>Open Full Credentials Archive (24) &amp; Proof Network</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mist" />
              </Command.Item>
              {keyCerts.map((c) => (
                <Command.Item
                  key={c.id}
                  value={`cert ${c.title} ${c.issuer}`}
                  onSelect={() => {
                    close();
                    playDetent();
                    setArchiveOpen(true);
                  }}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs text-snow/80 aria-selected:bg-elevated aria-selected:text-teal-bright"
                >
                  <span className="truncate">{c.title}</span>
                  <span className="shrink-0 font-mono text-[9.5px] text-mist">{c.date}</span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Direct Contacts */}
            <Command.Group
              heading="Direct Contacts"
              className="mt-1 border-t border-line-dark/70 pt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[9.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-mist"
            >
              <Command.Item
                value="telegram open @fa16ad"
                onSelect={() => {
                  close();
                  window.open(contact.telegram, "_blank", "noopener,noreferrer");
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <TelegramIcon className="h-4 w-4 text-teal-bright" />
                  <span>Open Telegram ({contact.telegramHandle})</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mist" />
              </Command.Item>
              <Command.Item
                value="copy telegram @fa16ad"
                onSelect={() => doCopy("Telegram", contact.telegramHandle)}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <Copy className="h-4 w-4 text-mist" />
                  <span>Copy Telegram ({contact.telegramHandle})</span>
                </span>
              </Command.Item>
              <Command.Item
                value="copy email fata41389"
                onSelect={() => doCopy("Email", contact.emails[0])}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-mist" />
                  <span>Copy Primary Email ({contact.emails[0]})</span>
                </span>
              </Command.Item>
              <Command.Item
                value="linkedin profile"
                onSelect={() => {
                  close();
                  window.open(contact.linkedin, "_blank", "noopener,noreferrer");
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-teal-bright" />
                  <span>Open LinkedIn Profile</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mist" />
              </Command.Item>
              <Command.Item
                value="youtube channel"
                onSelect={() => {
                  close();
                  window.open(contact.youtube, "_blank", "noopener,noreferrer");
                }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-snow/90 aria-selected:bg-elevated aria-selected:text-teal-bright"
              >
                <span className="flex items-center gap-2.5">
                  <YouTubeIcon className="h-4 w-4 text-teal-bright" />
                  <span>Open YouTube Channel</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mist" />
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
