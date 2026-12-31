"use client";

import {
  ArrowUpRight,
  Grid,
  IdCard,
  Layers,
  Menu,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, navLinks, profile } from "@/data/portfolio";
import { cn, useScrollTo } from "@/lib/client-utils";
import {
  gsap,
  MOTION_EVENT,
  prefersReducedMotion,
  setReducedMotionPreference,
} from "@/lib/gsap";
import { playDetent } from "@/lib/soundEngine";
import { useStudio } from "@/components/providers/StudioProvider";
import { TelegramIcon } from "@/components/ui/BrandIcons";
import LiveClock from "./LiveClock";
import MagneticButton from "./MagneticButton";

const DRAWER_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#engineering-projects" },
  { label: "Trajectory", href: "#work" },
  { label: "Experience", href: "#journey" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Media", href: "#media" },
  { label: "Updates", href: "#updates" },
  { label: "Android App", href: "#app" },
  { label: "Contact", href: "#contact" },
] as const;

const SECTION_LABELS: { id: string; label: string }[] = [
  { id: "top", label: "Home" },
  { id: "engineering-projects", label: "Projects" },
  { id: "work", label: "Trajectory" },
  { id: "journey", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "media", label: "Media" },
  { id: "updates", label: "Updates" },
  { id: "app", label: "Android App" },
  { id: "endorsements", label: "Endorsements" },
  { id: "contact", label: "Contact" },
];

function PrecisionMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4 shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="7"
        strokeDasharray="2.5 2.5"
        className="gear-spin"
        style={{ transformOrigin: "12px 12px" }}
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [motionReduced, setMotionReduced] = useState(false);
  const [activeLabel, setActiveLabel] = useState("Home");
  const scrollTo = useScrollTo();

  const {
    blueprintMode,
    toggleBlueprintMode,
    indexMode,
    toggleIndexMode,
    soundEnabled,
    toggleSound,
    setCommandOpen,
    setIdCardOpen,
  } = useStudio();

  const toggleWrapRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);

  const hiddenRoute =
    pathname?.startsWith("/cv") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/updates") ||
    pathname?.startsWith("/projects");

  useEffect(() => {
    const sync = () => setMotionReduced(prefersReducedMotion());
    const raf = window.requestAnimationFrame(sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener(MOTION_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Live active section indicator inside the floating morphing pill
  useEffect(() => {
    if (hiddenRoute) return;
    const els = SECTION_LABELS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) {
          const match = SECTION_LABELS.find((s) => s.id === hit.target.id);
          if (match) setActiveLabel(match.label);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hiddenRoute]);

  useEffect(() => {
    const wrap = toggleWrapRef.current;
    if (!wrap) return;
    const show = scrolled || open;
    if (prefersReducedMotion()) {
      gsap.set(wrap, { autoAlpha: show ? 1 : 0, scale: 1 });
      return;
    }
    gsap.to(wrap, {
      autoAlpha: show ? 1 : 0,
      scale: show ? 1 : 0.72,
      y: show ? 0 : -10,
      duration: show ? 0.35 : 0.25,
      ease: show ? "back.out(1.6)" : "power2.in",
      overwrite: "auto",
    });
  }, [scrolled, open]);

  const openDrawer = () => {
    playDetent();
    setRendered(true);
    setOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
    if (prefersReducedMotion()) setRendered(false);
  };

  const toggleDrawer = () => {
    if (open) closeDrawer();
    else openDrawer();
  };

  useEffect(() => {
    if (!rendered) return;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const curve = curvePathRef.current;
    if (!backdrop || !panel) return;

    const links = gsap.utils.toArray<HTMLElement>("[data-drawer-link]", panel);
    drawerTlRef.current?.kill();

    if (open) {
      if (prefersReducedMotion()) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(panel, { xPercent: 0 });
        if (curve) gsap.set(curve, { attr: { d: "M100 0 L100 1000 Q100 500 100 0 Z" } });
        gsap.set(links, { x: 0, opacity: 1 });
        return;
      }
      const tl = gsap.timeline();
      drawerTlRef.current = tl;
      tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.38, ease: "power2.out" }, 0);
      tl.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.72, ease: "power4.out" }, 0);
      if (curve) {
        tl.fromTo(
          curve,
          { attr: { d: "M100 0 L100 1000 Q-60 500 100 0 Z" } },
          { attr: { d: "M100 0 L100 1000 Q100 500 100 0 Z" }, duration: 0.85, ease: "power4.out" },
          0,
        );
      }
      tl.fromTo(
        links,
        { x: 36, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, stagger: 0.04, ease: "power3.out" },
        0.14,
      );
    } else if (!prefersReducedMotion()) {
      const tl = gsap.timeline({ onComplete: () => setRendered(false) });
      drawerTlRef.current = tl;
      tl.to(links, { x: 24, opacity: 0, duration: 0.2, stagger: 0.02, ease: "power2.in" }, 0);
      if (curve) {
        tl.to(
          curve,
          { attr: { d: "M100 0 L100 1000 Q-40 500 100 0 Z" }, duration: 0.42, ease: "power3.inOut" },
          0.05,
        );
      }
      tl.to(panel, { xPercent: 100, duration: 0.5, ease: "power3.inOut" }, 0.06);
      tl.to(backdrop, { opacity: 0, duration: 0.35, ease: "power2.in" }, 0.1);
    }
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        if (prefersReducedMotion()) setRendered(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (hiddenRoute) return null;

  const handleNav = (href: string) => {
    closeDrawer();
    window.setTimeout(() => scrollTo(href), open ? 260 : 0);
  };

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-12">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#top");
            }}
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-medium tracking-tight text-ink"
          >
            <PrecisionMark className="text-teal transition-transform duration-500 group-hover:rotate-90" />
            <span>© {profile.shortName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex lg:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="group relative whitespace-nowrap text-[13.5px] font-medium text-ink/75 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-teal transition-transform duration-300 group-hover:scale-100" />
              </a>
            ))}
            <span className="h-3.5 w-px bg-hairline" aria-hidden />
            <div className="flex items-center gap-1.5">
              <MagneticButton
                showFill={false}
                strength={0.28}
                onClick={() => setCommandOpen(true)}
                title="Command Palette (⌘K)"
                className="h-8 border border-hairline bg-card/85 px-2.5 font-mono text-[10px] text-muted transition-colors hover:border-teal hover:text-ink"
              >
                <Search className="h-3 w-3 text-teal" />
                <span>⌘K</span>
              </MagneticButton>
              <MagneticButton
                showFill={false}
                strength={0.28}
                onClick={toggleBlueprintMode}
                title="Toggle CAD Blueprint Mode (Shift+B)"
                ariaPressed={blueprintMode}
                className={cn(
                  "h-8 w-8 border transition-colors",
                  blueprintMode
                    ? "border-teal bg-teal text-white"
                    : "border-hairline bg-card/85 text-muted hover:border-teal hover:text-ink",
                )}
              >
                <Grid className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                showFill={false}
                strength={0.28}
                onClick={() => setIdCardOpen(true)}
                title="Digital ID Card / QR"
                className="h-8 w-8 border border-hairline bg-card/85 text-muted transition-colors hover:border-teal hover:text-ink"
              >
                <IdCard className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
            <span className="h-3.5 w-px bg-hairline" aria-hidden />
            <LiveClock className="whitespace-nowrap text-[11px] text-muted" withSeconds={true} />
          </nav>

          {/* Compact mobile/tablet trigger */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <LiveClock className="whitespace-nowrap text-[10px] text-muted" withSeconds={false} showLocation={false} />
            <button
              type="button"
              onClick={() => {
                playDetent();
                setCommandOpen(true);
              }}
              aria-label="Open command palette"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-card text-ink"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-teal"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Context-Aware Morphing Magnetic Pill (Snellenberg DNA + live section & ⌘K) */}
      <div
        ref={toggleWrapRef}
        style={{ opacity: 0, visibility: "hidden" }}
        className="fixed right-5 top-5 z-[60] flex items-center gap-2 sm:right-8 lg:right-10"
      >
        {!open && (
          <div className="hidden items-center gap-2 rounded-full border border-snow/15 bg-obsidian/92 py-1.5 pl-4 pr-2 text-snow shadow-[0_10px_28px_rgba(0,0,0,0.28)] backdrop-blur-md sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-bright" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-snow/90">
              {activeLabel}
            </span>
            <span className="h-3.5 w-px bg-line-dark" aria-hidden />
            <MagneticButton
              showFill={false}
              strength={0.24}
              onClick={() => setCommandOpen(true)}
              className="bg-elevated px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-mist transition-colors hover:text-teal-bright"
            >
              <Search className="h-2.5 w-2.5" /> ⌘K
            </MagneticButton>
          </div>
        )}

        <MagneticButton
          onClick={toggleDrawer}
          ariaLabel={open ? "Close navigation menu" : "Open navigation menu"}
          className={cn(
            "h-14 w-14 border transition-colors",
            open
              ? "border-snow/20 bg-elevated text-snow"
              : "border-snow/15 bg-obsidian text-snow shadow-[0_10px_28px_rgba(0,0,0,0.28)]",
          )}
          fillClassName="bg-teal"
          strength={0.38}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </MagneticButton>
      </div>

      {/* Full-height elastic curved-edge slide-out drawer */}
      {rendered && (
        <>
          <div
            ref={backdropRef}
            onClick={closeDrawer}
            className="fixed inset-0 z-[50] bg-obsidian/60 backdrop-blur-xs"
            style={{ opacity: 0 }}
            aria-hidden
          />
          <aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-y-0 right-0 z-[55] flex w-full max-w-md flex-col justify-between overflow-y-auto bg-obsidian px-8 py-10 text-snow shadow-2xl will-change-transform sm:px-12 sm:py-12"
            data-lenis-prevent
          >
            <svg
              aria-hidden
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[72px] top-0 hidden h-full w-[74px] sm:block"
            >
              <path
                ref={curvePathRef}
                d="M100 0 L100 1000 Q-60 500 100 0 Z"
                fill="var(--color-obsidian)"
              />
            </svg>

            <div>
              <p className="micro border-b border-line-dark pb-4 text-mist">Navigation</p>
              <nav className="mt-7 flex flex-col gap-2" aria-label="Drawer navigation">
                {DRAWER_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    data-drawer-link
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.href);
                    }}
                    className="group flex items-center justify-between py-1 text-3xl font-medium tracking-tight text-snow/90 transition-colors hover:text-teal-bright sm:text-[2.45rem] sm:leading-tight"
                  >
                    <span>{item.label}</span>
                    <span className="h-2 w-2 scale-0 rounded-full bg-teal-bright transition-transform duration-300 group-hover:scale-100" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-6 space-y-5 border-t border-line-dark pt-5">
              {/* Precision Instrument Controls */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={toggleBlueprintMode}
                  aria-pressed={blueprintMode}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.11em] transition-colors",
                    blueprintMode
                      ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                      : "border-line-dark bg-elevated text-mist hover:text-snow",
                  )}
                >
                  <Grid className="h-3 w-3" /> Blueprint
                </button>
                <button
                  type="button"
                  onClick={toggleIndexMode}
                  aria-pressed={indexMode === "swiss"}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.11em] transition-colors",
                    indexMode === "swiss"
                      ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                      : "border-line-dark bg-elevated text-mist hover:text-snow",
                  )}
                >
                  <Layers className="h-3 w-3" /> {indexMode === "swiss" ? "Swiss" : "Editorial"}
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-pressed={soundEnabled}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.11em] transition-colors",
                    soundEnabled
                      ? "border-amber/60 bg-amber/15 text-amber"
                      : "border-line-dark bg-elevated text-mist hover:text-snow",
                  )}
                >
                  {soundEnabled ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
                  Sound: {soundEnabled ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    window.setTimeout(() => setIdCardOpen(true), 200);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-dark bg-elevated px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.11em] text-mist transition-colors hover:border-teal-bright/50 hover:text-snow"
                >
                  <IdCard className="h-3 w-3" /> ID / QR
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="micro text-mist">Location &amp; Local Time</p>
                  <div className="mt-2 flex flex-col gap-1 text-xs text-snow/80">
                    <LiveClock />
                    <span className="font-mono text-[11px] text-mist">{profile.coordinates}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReducedMotionPreference(!motionReduced)}
                  aria-pressed={!motionReduced}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                    motionReduced
                      ? "border-line-dark bg-elevated text-mist hover:border-teal-bright/50 hover:text-snow"
                      : "border-teal-bright/50 bg-teal-bright/10 text-teal-bright hover:bg-teal-bright/20",
                  )}
                >
                  Motion: {motionReduced ? "Reduced" : "ON"}
                </button>
              </div>

              <div>
                <p className="micro text-mist">Connect</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-snow/90">
                  <a
                    href={contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-teal-bright"
                  >
                    <TelegramIcon className="h-3.5 w-3.5" /> Telegram ({contact.telegramHandle})
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-teal-bright"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={contact.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-teal-bright"
                  >
                    YouTube <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-teal-bright"
                  >
                    Email <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
