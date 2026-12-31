"use client";

import { ArrowUpRight, FileBadge, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CERTIFICATES_URL, communityBadges, media, type MediaItem } from "@/data/portfolio";
import { evidenceById, type EvidenceItem } from "@/data/evidence";
import { gsap, setupScrollReveals } from "@/lib/gsap";
import ProjectBlueprint from "@/components/visuals/ProjectBlueprints";
import MagneticButton from "@/components/layout/MagneticButton";
import EvidenceDrawer from "@/components/ui/EvidenceDrawer";
import CredentialsArchiveModal from "@/components/ui/CredentialsArchiveModal";

const COMMUNITY_EVIDENCE_IDS = [
  "community-blood",
  "community-ecdd",
  "community-stem",
  "community-ppe",
] as const;

/** Thumbnail with graceful fallback to custom SVG schematic if YouTube image returns 404. */
function MediaThumbnail({ item }: { item: MediaItem }) {
  const [broken, setBroken] = useState(false);

  if (item.youtubeId && !broken) {
    return (
      <div className="relative aspect-[4/3] w-full">
        <Image
          data-reveal-img
          src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={() => setBroken(true)}
          className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/15 to-transparent" />
      </div>
    );
  }

  return (
    <div className="transition-transform duration-500 group-hover:scale-[1.03]">
      <ProjectBlueprint kind={item.blueprint} tone="dark" hideHeader />
    </div>
  );
}

export default function MediaSection() {
  const [selected, setSelected] = useState<EvidenceItem | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="media"
      ref={sectionRef}
      aria-labelledby="media-heading"
      className="bg-paper pb-24 pt-20 text-ink sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="micro text-teal">Press, Broadcast &amp; Community</p>
            <h2
              id="media-heading"
              className="display-tight mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold text-ink"
            >
              Media Features &amp; Impact
            </h2>
          </div>

          {CERTIFICATES_URL ? (
            <MagneticButton
              href={CERTIFICATES_URL}
              external
              strength={0.28}
              fillClassName="bg-teal"
              className="self-start border border-hairline bg-card px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-white lg:self-auto"
            >
              <FileBadge className="h-3.5 w-3.5 text-teal transition-colors group-hover:text-white" />
              View Full Certificates Archive
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          ) : (
            <MagneticButton
              strength={0.28}
              fillClassName="bg-teal"
              onClick={() => setArchiveOpen(true)}
              className="self-start border border-hairline bg-card px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-white lg:self-auto"
            >
              <FileBadge className="h-3.5 w-3.5 text-teal transition-colors group-hover:text-white" />
              View Full Certificates Archive (24)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          )}
        </div>

        {/* Broadcast & Channel Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {media.map((item, idx) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              data-reveal-delay={idx * 0.06}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card transition-colors duration-300 hover:border-teal/55"
            >
              <div className="relative overflow-hidden bg-obsidian">
                <MediaThumbnail item={item} />

                {/* Play overlay button */}
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-obsidian/75 text-snow backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:border-teal-bright group-hover:bg-teal">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-snow backdrop-blur-xs">
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                    {item.outlet}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-teal">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80">
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="h-4 w-4 text-teal transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Clickable Community Service Badges Strip */}
        <div className="mt-10 rounded-2xl border border-hairline bg-card p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <span className="micro shrink-0 text-muted">Community Service</span>
            <ul className="flex flex-wrap gap-2">
              {communityBadges.map((badge, idx) => {
                const evId = COMMUNITY_EVIDENCE_IDS[idx];
                return (
                  <li key={badge}>
                    <button
                      type="button"
                      onClick={() => evId && evidenceById[evId] && setSelected(evidenceById[evId])}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-paper px-3.5 py-1.5 font-mono text-[11px] text-ink/85 transition-colors hover:border-teal hover:bg-teal/[0.06] hover:text-teal"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                      <span>{badge}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <EvidenceDrawer item={selected} onClose={() => setSelected(null)} />
      <CredentialsArchiveModal open={archiveOpen} onClose={() => setArchiveOpen(false)} />
    </section>
  );
}
