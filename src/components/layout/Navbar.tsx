"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact, navLinks, profile } from "@/data/portfolio";
import { cn, useScrollTo } from "@/lib/client-utils";
import { TelegramIcon } from "@/components/ui/BrandIcons";
import LiveClock from "./LiveClock";
import MagneticButton from "./MagneticButton";

/** Precision rotating gear-dot mark used in the navbar brand lockup. */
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
      <circle cx="12" cy="12" r="7" strokeDasharray="2.5 2.5" className="gear-spin" style={{ transformOrigin: "12px 12px" }} />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (
    pathname?.startsWith("/cv") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/updates") ||
    pathname?.startsWith("/projects")
  ) {
    return null;
  }

  const handleNav = (href: string) => {
    setOpen(false);
    window.setTimeout(() => scrollTo(href), open ? 180 : 0);
  };

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#top");
            }}
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-tight text-ink"
          >
            <PrecisionMark className="text-teal transition-transform duration-500 group-hover:rotate-90" />
            <span>© {profile.shortName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="group relative text-sm text-ink/80 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-teal transition-transform duration-300 group-hover:scale-100" />
              </a>
            ))}
            <span className="h-4 w-px bg-hairline" aria-hidden />
            <LiveClock className="text-[11px] text-muted" withSeconds={true} />
          </nav>

          {/* Compact mobile trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <LiveClock className="text-[10px] text-muted" withSeconds={false} showLocation={false} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-teal"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Snellenberg-style floating circular menu toggle revealed on scroll (desktop & mobile) */}
      <AnimatePresence>
        {(scrolled || open) && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-5 top-5 z-[60] sm:right-8 lg:right-10"
          >
            <MagneticButton
              onClick={() => setOpen((v) => !v)}
              ariaLabel={open ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "h-14 w-14 border shadow-lg transition-colors",
                open
                  ? "border-snow/20 bg-elevated text-snow"
                  : "border-snow/20 bg-obsidian text-snow shadow-[0_12px_30px_rgba(0,0,0,0.35)]",
              )}
              fillClassName="bg-teal"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-height slide-out editorial drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[50] bg-obsidian/60 backdrop-blur-xs"
              aria-hidden
            />
            <motion.aside
              key="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-[55] flex w-full max-w-md flex-col justify-between bg-obsidian px-8 py-10 text-snow shadow-2xl sm:px-12 sm:py-12"
            >
              {/* Curved leading edge */}
              <svg
                aria-hidden
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-16 top-0 hidden h-full w-16 sm:block"
              >
                <path d="M100 0 L100 1000 Q0 500 100 0 Z" fill="var(--color-obsidian)" />
              </svg>

              <div>
                <p className="micro border-b border-line-dark pb-4 text-mist">Navigation</p>
                <nav className="mt-8 flex flex-col gap-3" aria-label="Drawer navigation">
                  {[
                    { label: "Home", href: "#top" },
                    { label: "Projects", href: "#engineering-projects" },
                    { label: "Trajectory", href: "#work" },
                    { label: "Experience", href: "#journey" },
                    { label: "Toolkit", href: "#toolkit" },
                    { label: "Media", href: "#media" },
                    { label: "Updates", href: "#updates" },
                    { label: "Android App", href: "#app" },
                    { label: "Contact", href: "#contact" },
                  ].map((item, i) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={reduce ? undefined : { opacity: 0, x: 24 }}
                      animate={reduce ? undefined : { opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.href);
                      }}
                      className="group flex items-center justify-between py-2 text-4xl font-medium tracking-tight text-snow/90 transition-colors hover:text-teal-bright sm:text-5xl"
                    >
                      <span>{item.label}</span>
                      <span className="h-2 w-2 scale-0 rounded-full bg-teal-bright transition-transform duration-300 group-hover:scale-100" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="space-y-6 border-t border-line-dark pt-6">
                <div>
                  <p className="micro text-mist">Location & Local Time</p>
                  <div className="mt-2 flex flex-col gap-1 text-xs text-snow/80">
                    <LiveClock />
                    <span className="font-mono text-[11px] text-mist">{profile.coordinates}</span>
                  </div>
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
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
