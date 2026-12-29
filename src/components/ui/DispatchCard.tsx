"use client";

import { ArrowUpRight, Link2, Pin } from "lucide-react";
import {
  formatDispatchDate,
  getProjectLabelById,
  isValidExternalUrl,
  type Dispatch,
} from "@/lib/dispatches";
import { cn } from "@/lib/client-utils";

interface DispatchCardProps {
  dispatch: Dispatch;
  /** Render slightly compact inside the /admin preview or homepage row */
  compact?: boolean;
  /** Show draft pill inside /admin preview */
  showDraftBadge?: boolean;
  className?: string;
}

/**
 * Reusable editorial Dispatch card used on `/`, `/updates`, and live preview inside `/admin`.
 */
export default function DispatchCard({
  dispatch,
  compact = false,
  showDraftBadge = false,
  className,
}: DispatchCardProps) {
  const projectLabel = getProjectLabelById(dispatch.project_id);
  const safeLink =
    dispatch.link_url && isValidExternalUrl(dispatch.link_url) ? dispatch.link_url : null;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:border-teal/50 hover:shadow-[0_18px_40px_-22px_rgba(17,19,23,0.16)]",
        dispatch.pinned ? "border-amber/45" : "border-hairline",
        className,
      )}
    >
      {dispatch.image_url && (
        <div className={cn("relative w-full overflow-hidden border-b border-hairline bg-obsidian", compact ? "aspect-[16/9]" : "aspect-[16/10]")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dispatch.image_url}
            alt={dispatch.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {dispatch.pinned && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber/40 bg-obsidian/85 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-amber backdrop-blur-xs">
              <Pin className="h-2.5 w-2.5" />
              Pinned
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-teal/25 bg-teal/[0.07] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal">
                {dispatch.category}
              </span>
              {dispatch.pinned && !dispatch.image_url && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-ink">
                  <Pin className="h-2.5 w-2.5 text-amber" />
                  Pinned
                </span>
              )}
              {showDraftBadge && !dispatch.published && (
                <span className="rounded-full border border-hairline bg-paper px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  Draft
                </span>
              )}
            </div>
            <time className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {formatDispatchDate(dispatch.created_at)}
            </time>
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-teal sm:text-xl">
            {dispatch.title}
          </h3>

          <p
            className={cn(
              "mt-2.5 whitespace-pre-line text-sm leading-relaxed text-muted",
              compact && "line-clamp-4",
            )}
          >
            {dispatch.body}
          </p>
        </div>

        {(projectLabel || safeLink) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            {projectLabel ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <Link2 className="h-3 w-3 text-teal" />
                {projectLabel}
              </span>
            ) : (
              <span />
            )}

            {safeLink && (
              <a
                href={safeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal transition-colors hover:text-ink"
              >
                {dispatch.link_label?.trim() || "Read More"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
