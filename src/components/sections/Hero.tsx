"use client";

import { useGSAP } from "@gsap/react";
import { ArrowDown, IdCard, Mail, Smartphone } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contact, profile } from "@/data/portfolio";
import { useScrollTo } from "@/lib/client-utils";
import {
  CURTAIN_EXIT_EVENT,
  gsap,
  MOTION_EVENT,
  prefersReducedMotion,
  ScrollTrigger,
  SplitText,
} from "@/lib/gsap";
import { useStudio } from "@/components/providers/StudioProvider";
import MagneticButton from "@/components/layout/MagneticButton";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { PortraitFallback } from "@/components/visuals/ProjectBlueprints";

const PrecisionThreeCanvas = dynamic(
  () => import("@/components/visuals/PrecisionThreeCanvas"),
  { ssr: false },
);

/** Velocity-reactive kinetic marquee driven by `gsap.ticker` + `ScrollTrigger`. */
function VelocityMarquee({ text }: { text: string }) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let trigger: ScrollTrigger | null = null;
    let progress = 0;
    let direction = 1;
    let velocityBoost = 0;

    const tick = (_time: number, deltaMs: number) => {
      if (prefersReducedMotion()) return;
      const dt = Math.min(deltaMs, 64) / 1000;
      const speed = 2.4 + velocityBoost;
      velocityBoost *= 0.91;
      progress = (progress + direction * speed * dt + 50) % 50;
      gsap.set(track, { xPercent: -progress });
    };

    const setup = () => {
      trigger?.kill();
      gsap.ticker.remove(tick);
      if (prefersReducedMotion()) {
        gsap.set(track, { xPercent: 0 });
        return;
      }
      trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (self.direction === 1 || self.direction === -1) direction = self.direction;
          velocityBoost = Math.min(Math.abs(self.getVelocity()) / 320, 6.2);
        },
      });
      gsap.ticker.add(tick);
    };

    setup();
    window.addEventListener(MOTION_EVENT, setup);

    return () => {
      window.removeEventListener(MOTION_EVENT, setup);
      gsap.ticker.remove(tick);
      trigger?.kill();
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
        className="flex w-max whitespace-nowrap font-sans text-[clamp(2.6rem,7.4vw,6.4rem)] font-medium leading-none tracking-[-0.045em] text-ink/[0.11] will-change-transform"
      >
        <div className="flex shrink-0">{repeated}</div>
        <div className="flex shrink-0">{repeated}</div>
      </div>
    </div>
  );
}

export default function Hero({
  hasPortrait,
}: {
  hasPortrait: boolean;
  latestSignalTitle?: string | null;
}) {
  const scrollTo = useScrollTo();
  const { setIdCardOpen } = useStudio();
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLDivElement | null>(null);
  const ctaPopRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const portraitSrc = hasPortrait ? profile.portrait : profile.profileImageUrl || "";
  const showPhoto = Boolean(portraitSrc) && !imgFailed;

  useGSAP(
    () => {
      const hero = heroRef.current;
      const headline = headlineRef.current;
      if (!hero || !headline) return;

      let played = false;
      let splitInstance: SplitText | null = null;

      const runEntrance = () => {
        if (played) return;
        played = true;
        if (prefersReducedMotion()) return;

        const items = gsap.utils.toArray<HTMLElement>("[data-hero-enter]", hero);
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          items[0],
          { opacity: 0.2, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, clearProps: "transform,opacity" },
          0,
        );

        // GSAP SplitText masked line reveal with automatic fallback
        try {
          splitInstance = SplitText.create(headline, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              return gsap.fromTo(
                self.lines,
                { yPercent: 108, opacity: 0.2 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.85,
                  stagger: 0.085,
                  ease: "power4.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        } catch {
          tl.fromTo(
            headline,
            { y: 32, opacity: 0.2 },
            { y: 0, opacity: 1, duration: 0.85, ease: "power4.out", clearProps: "transform,opacity" },
            0.08,
          );
        }

        if (items.length > 1) {
          tl.fromTo(
            items.slice(1),
            { opacity: 0.2, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.28,
          );
        }

        if (portraitImgRef.current) {
          tl.fromTo(
            portraitImgRef.current,
            { scale: 1.09 },
            { scale: 1, duration: 1.1, ease: "power3.out", clearProps: "transform" },
            0.12,
          );
        }

        if (ctaPopRef.current) {
          tl.fromTo(
            ctaPopRef.current,
            { scale: 0.72, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "back.out(1.7)",
              clearProps: "transform,opacity",
            },
            0.42,
          );
        }

        if (portraitWrapRef.current) {
          gsap.to(portraitWrapRef.current, {
            y: 52,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      };

      const onExit = () => runEntrance();
      window.addEventListener(CURTAIN_EXIT_EVENT, onExit, { once: true });

      const preloaderPresent =
        document.documentElement.dataset.greeted !== "1" && !prefersReducedMotion();

      const fallbackTimer = window.setTimeout(runEntrance, preloaderPresent ? 1800 : 40);

      return () => {
        window.clearTimeout(fallbackTimer);
        window.removeEventListener(CURTAIN_EXIT_EVENT, onExit);
        splitInstance?.revert();
      };
    },
    { scope: heroRef },
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-svh flex-col justify-between bg-paper pt-20 text-ink sm:pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,23,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,23,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
        }}
      />

      <PrecisionThreeCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 pb-8 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-10">
        {/* Left / Main Editorial Headline */}
        <div className="lg:col-span-7 lg:pr-8 xl:col-span-8 xl:pr-12">
          <div data-hero-enter className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/90 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink/85 backdrop-blur-[2px] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {profile.eyebrow}
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="display-tight mt-5 text-[clamp(2.5rem,5.2vw,5.15rem)] font-semibold text-ink"
          >
            {profile.headline}
          </h1>

          <p
            data-hero-enter
            className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-muted sm:text-[17px]"
          >
            Lab Supervisor at SiT, Addis Ababa. Former BDU lecturer building medical devices and
            open-source fabrication tools.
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
              <MagneticButton
                href={contact.telegram}
                external
                showFill={false}
                strength={0.28}
                ariaLabel={`Telegram ${contact.telegramHandle}`}
                className="h-8 border border-hairline bg-card px-3 font-mono text-[10px] text-ink transition-colors hover:border-teal hover:text-teal"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                <span>{contact.telegramHandle}</span>
              </MagneticButton>
              <MagneticButton
                href={contact.linkedin}
                external
                showFill={false}
                strength={0.28}
                ariaLabel="LinkedIn"
                className="h-8 w-8 border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                href={contact.youtube}
                external
                showFill={false}
                strength={0.28}
                ariaLabel="YouTube"
                className="h-8 w-8 border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <YouTubeIcon className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                href={`mailto:${contact.emails[0]}`}
                showFill={false}
                strength={0.28}
                ariaLabel="Email"
                className="h-8 w-8 border border-hairline bg-card text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <Mail className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                showFill={false}
                strength={0.28}
                onClick={() => setIdCardOpen(true)}
                title="Open 3D Digital ID Card / QR"
                ariaLabel="Open 3D Digital ID Card"
                className="h-8 border border-hairline bg-card px-2.5 font-mono text-[10px] text-ink/80 transition-colors hover:border-teal hover:text-teal"
              >
                <IdCard className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">QR ID</span>
              </MagneticButton>
              <MagneticButton
                showFill={false}
                strength={0.28}
                onClick={() => scrollTo("#app")}
                title="Download Android App APK"
                ariaLabel="Jump to Android App download"
                className="h-8 border border-teal/40 bg-teal/[0.08] px-2.5 font-mono text-[10px] font-medium text-teal transition-colors hover:border-teal hover:bg-teal hover:text-obsidian"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Android App</span>
              </MagneticButton>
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
              <div ref={portraitImgRef} className="relative h-full w-full will-change-transform">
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
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>{profile.currentRole}</span>
              <span className="text-teal">Addis Ababa</span>
            </div>

            {/* Floating circular GSAP Magnetic CTA */}
            <div
              ref={ctaPopRef}
              className="absolute -left-10 bottom-16 hidden will-change-transform sm:block lg:-left-12 lg:bottom-16"
            >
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
