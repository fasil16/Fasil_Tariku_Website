"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { contact, profile } from "@/data/portfolio";
import { useIntroDelay } from "@/hooks/useMediaQuery";
import { useScrollTo } from "@/lib/client-utils";
import MagneticButton from "@/components/layout/MagneticButton";
import { LinkedInIcon, TelegramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { PortraitFallback } from "@/components/visuals/ProjectBlueprints";

/**
 * Kinetic marquee that drifts continuously and subtly accelerates/reverses
 * in response to vertical scroll velocity (Snellenberg signature).
 */
function VelocityMarquee({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], { clamp: false });
  const direction = useRef(1);

  const x = useTransform(baseX, (v) => {
    const wrapped = ((v % 50) + 50) % 50;
    return `${-wrapped}%`;
  });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * 1.9 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < -0.1) direction.current = -1;
    else if (vf > 0.1) direction.current = 1;
    moveBy += direction.current * Math.min(Math.abs(vf), 6) * 0.5 * (delta / 1000);
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="inline-flex shrink-0 items-center pr-8">
      <span>{text}</span>
    </span>
  ));

  return (
    <div
      className="relative overflow-hidden border-t border-hairline bg-paper py-5 select-none sm:py-6"
      aria-hidden
    >
      <motion.div
        style={{ x }}
        className="flex w-max whitespace-nowrap font-sans text-[clamp(2.5rem,7vw,6.25rem)] font-medium leading-none tracking-[-0.04em] text-ink/[0.11] will-change-transform"
      >
        <div className="flex shrink-0">{repeated}</div>
        <div className="flex shrink-0">{repeated}</div>
      </motion.div>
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
  const delay = useIntroDelay();
  const scrollTo = useScrollTo();
  const heroRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const portraitSrc = hasPortrait ? profile.portrait : profile.profileImageUrl || "";
  const showPhoto = Boolean(portraitSrc) && !imgFailed;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-svh flex-col justify-between bg-paper pt-24 text-ink sm:pt-28"
    >
      {/* Subtle architectural corner grid wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,23,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,23,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 75% 35%, black, transparent 78%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-16">
        {/* Left / Main Headline */}
        <div className="lg:col-span-7 xl:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.06] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-teal sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {profile.eyebrow}
            </span>
            {latestSignalTitle && (
              <button
                type="button"
                onClick={() => scrollTo("#updates")}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-hairline bg-card px-3 py-1 font-mono text-[10px] text-ink/85 transition-colors hover:border-teal hover:text-teal"
              >
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-teal" />
                <span className="truncate">Latest: {latestSignalTitle}</span>
                <span aria-hidden>→</span>
              </button>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: delay + 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="display-tight mt-6 text-[clamp(2.75rem,6.6vw,6.2rem)] font-semibold text-ink"
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: delay + 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.subcopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: delay + 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span>{profile.location}</span>
              <span aria-hidden className="text-hairline">|</span>
              <span>{profile.coordinates}</span>
            </div>

            <span aria-hidden className="hidden h-4 w-px bg-hairline sm:inline-block" />

            {/* Hero social quick links including Telegram @FA16AD */}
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
          </motion.div>
        </div>

        {/* Right / Architectural Portrait Frame + Floating Magnetic CTA */}
        <div className="relative lg:col-span-5 xl:col-span-4">
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: delay + 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-none"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-obsidian shadow-[0_24px_60px_-24px_rgba(17,19,23,0.22)]">
              {showPhoto ? (
                <Image
                  src={portraitSrc}
                  alt={profile.name}
                  fill
                  priority
                  unoptimized={!hasPortrait}
                  sizes="(max-width: 1024px) 360px, 420px"
                  onError={() => setImgFailed(true)}
                  className="object-cover object-top contrast-[1.03] saturate-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <PortraitFallback />
              )}
            </div>

            {/* Subtle caption bar underneath portrait */}
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>{profile.currentRole}</span>
              <span className="text-teal">Addis Ababa</span>
            </div>

            {/* Floating circular Magnetic CTA Button positioned clear of card text */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: delay + 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-24 -left-14 hidden sm:block lg:bottom-28 lg:-left-16"
            >
              <MagneticButton
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
                className="h-28 w-28 flex-col bg-obsidian text-snow shadow-xl ring-4 ring-paper lg:h-32 lg:w-32"
                fillClassName="bg-teal"
                strength={0.4}
              >
                <span className="flex flex-col items-center gap-1.5 text-center font-mono text-[11px] uppercase leading-tight tracking-[0.1em]">
                  <span>Explore</span>
                  <span>Work</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom kinetic marquee band */}
      <VelocityMarquee text={profile.marquee} />
    </section>
  );
}
