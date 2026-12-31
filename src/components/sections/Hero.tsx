"use client";

import { ArrowDown, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contact, profile } from "@/data/portfolio";
import { useScrollTo } from "@/lib/client-utils";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import MagneticButton from "@/components/layout/MagneticButton";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { PortraitFallback } from "@/components/visuals/ProjectBlueprints";

// Lazy-loaded off the critical path; strictly client-only with graceful CSS fallback.
const PrecisionThreeCanvas = dynamic(
  () => import("@/components/visuals/PrecisionThreeCanvas"),
  { ssr: false },
);

/**
 * Kinetic marquee driven by `gsap.ticker` and `ScrollTrigger` velocity/direction:
 * drifts effortlessly at rest and accelerates/reverses in sync with vertical scroll.
 */
function VelocityMarquee({ text }: { text: string }) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;

    let progress = 0;
    let direction = 1;
    let velocityBoost = 0;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (self.direction === 1 || self.direction === -1) {
          direction = self.direction;
        }
        const v = Math.abs(self.getVelocity());
        velocityBoost = Math.min(v / 420, 4.5);
      },
    });

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs, 64) / 1000;
      const speed = 1.65 + velocityBoost;
      velocityBoost *= 0.9;
      progress = (progress + direction * speed * dt + 50) % 50;
      gsap.set(track, { xPercent: -progress });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
    };
  }, []);

  const repeated = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="inline-flex shrink-0 items-center pr-10">
      <span>{text}</span>
    </span>
  ));

  return (
    <div
      className="relative overflow-hidden border-t border-hairline bg-paper py-5 select-none sm:py-6"
      aria-hidden
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-nowrap font-sans text-[clamp(2.6rem,7.4vw,6.4rem)] font-medium leading-none tracking-[-0.045em] text-ink/[0.085] will-change-transform"
      >
        <div className="flex shrink-0">{repeated}</div>
        <div className="flex shrink-0">{repeated}</div>
      </div>
    </div>
  );
}

export default function Hero({
  hasPortrait,
  latestSignalTitle,
}: {
  hasPortrait: boolean;
  latestSignalTitle?: string | null;
}) {
  const scrollTo = useScrollTo();
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const portraitSrc = hasPortrait ? profile.portrait : profile.profileImageUrl || "";
  const showPhoto = Boolean(portraitSrc) && !imgFailed;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-hero-enter]", hero);
      gsap.fromTo(
        items,
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.07,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: 44,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-svh flex-col justify-between bg-paper pt-20 text-ink sm:pt-24"
    >
      {/* Clean CSS architectural grid fallback (always visible on mobile/touch/reduced-motion) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,23,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,23,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
        }}
      />

      {/* Restrained ThreeUI CAD wireframe & calibration datum rings (desktop fine-pointer) */}
      <PrecisionThreeCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 pb-8 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-10">
        {/* Left / Main Editorial Headline */}
        <div className="lg:col-span-7 lg:pr-8 xl:col-span-8 xl:pr-12">
          <div data-hero-enter className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/85 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink/80 backdrop-blur-[2px] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {profile.eyebrow}
            </span>
            {latestSignalTitle && (
              <button
                type="button"
                onClick={() => scrollTo("#updates")}
                className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full border border-hairline bg-card/85 px-3.5 py-1.5 font-mono text-[10px] text-ink/75 transition-colors hover:border-teal hover:text-teal"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span className="truncate">Latest: {latestSignalTitle}</span>
                <span aria-hidden>→</span>
              </button>
            )}
          </div>

          <h1
            data-hero-enter
            className="display-tight mt-5 text-[clamp(2.75rem,6.3vw,5.85rem)] font-semibold text-ink"
          >
            {profile.headline}
          </h1>

          <p
            data-hero-enter
            className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted sm:text-[17px]"
          >
            {profile.subcopy}
          </p>

          <div
            data-hero-enter
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-hairline pt-5"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span>{profile.location}</span>
              <span aria-hidden className="text-hairline">|</span>
              <span>{profile.coordinates}</span>
            </div>

            <span aria-hidden className="hidden h-4 w-px bg-hairline sm:inline-block" />

            <div className="flex items-center gap-2">
              <a
                href={contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Telegram ${contact.telegramHandle}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-card px-3 font-mono text-[10px] text-ink transition-colors hover:border-teal hover:text-teal"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                <span>{contact.telegramHandle}</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <YouTubeIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${contact.emails[0]}`}
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#work")}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-teal hover:decoration-teal sm:hidden"
            >
              Explore Trajectory <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right / Architectural Portrait Frame + Floating Magnetic CTA */}
        <div className="relative lg:col-span-5 xl:col-span-4">
          <div
            ref={portraitWrapRef}
            data-hero-enter
            className="relative mx-auto max-w-[360px] will-change-transform lg:ml-auto lg:mr-0 lg:max-w-none"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-obsidian">
              {showPhoto ? (
                <Image
                  src={portraitSrc}
                  alt={profile.name}
                  fill
                  priority
                  unoptimized={!hasPortrait}
                  sizes="(max-width: 1024px) 360px, 420px"
                  onError={() => setImgFailed(true)}
                  className="object-cover object-top contrast-[1.03] saturate-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                />
              ) : (
                <PortraitFallback />
              )}
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>{profile.currentRole}</span>
              <span className="text-teal">Addis Ababa</span>
            </div>

            {/* Floating circular GSAP Magnetic CTA */}
            <div className="absolute -left-10 bottom-16 hidden sm:block lg:-left-12 lg:bottom-16">
              <MagneticButton
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
                className="h-28 w-28 flex-col bg-obsidian text-snow ring-4 ring-paper lg:h-32 lg:w-32"
                fillClassName="bg-teal"
                strength={0.4}
              >
                <span className="flex flex-col items-center gap-1.5 text-center font-mono text-[11px] uppercase leading-tight tracking-[0.1em]">
                  <span>Explore</span>
                  <span>Work</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      <VelocityMarquee text={profile.marquee} />
    </section>
  );
}
