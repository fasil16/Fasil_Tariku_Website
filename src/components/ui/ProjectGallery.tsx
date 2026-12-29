"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import type { ProjectPhoto } from "@/data/engineeringProjects";
import { cn } from "@/lib/client-utils";

interface ProjectGalleryProps {
  photos: ProjectPhoto[];
  projectTitle: string;
  compact?: boolean;
}

/**
 * Dedicated multi-photo hardware gallery with natural aspect framing (`object-contain`
 * so mechanical/electronic assemblies are never cropped out) and a full-screen Lightbox
 * supporting keyboard navigation, Escape to close, touch swipe, and zoom toggle.
 */
export default function ProjectGallery({
  photos,
  projectTitle,
  compact = false,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = photos.length;

  const close = useCallback(() => {
    setActiveIndex(null);
    setZoomed(false);
  }, []);

  const prev = useCallback(() => {
    setZoomed(false);
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + count) % count));
  }, [count]);

  const next = useCallback(() => {
    setZoomed(false);
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % count));
  }, [count]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (zoomed || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta > 0) prev();
    else next();
  };

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div>
      {/* Responsive thumbnail grid preserving full uncropped hardware framing */}
      <div
        className={cn(
          "grid grid-cols-1 gap-4",
          compact && count >= 2 && "sm:grid-cols-2",
          !compact && count === 2 && "sm:grid-cols-2",
          !compact && count >= 3 && "sm:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {photos.map((photo, idx) => (
          <figure
            key={photo.src}
            className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card transition-all duration-300 hover:border-teal/50 hover:shadow-[0_18px_40px_-24px_rgba(17,19,23,0.18)]"
          >
            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setActiveIndex(idx);
              }}
              aria-label={`Open photo ${idx + 1} of ${count}: ${photo.caption}`}
              className="relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden border-b border-hairline bg-obsidian p-2 focus-visible:outline-offset-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-obsidian/80 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-snow backdrop-blur-xs">
                {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                {photo.isHero ? " · Hero" : ""}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-snow opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="flex-1 p-4 text-xs leading-relaxed text-muted sm:text-[13px]">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Full-screen accessible Lightbox Viewer */}
      <AnimatePresence>
        {current && activeIndex !== null && (
          <motion.div
            key="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} photo viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-obsidian/95 p-4 text-snow backdrop-blur-sm sm:p-6"
          >
            {/* Top controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4"
            >
              <div className="min-w-0 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                <span className="text-teal-bright">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <span aria-hidden className="mx-2 text-line-dark">
                  ·
                </span>
                <span className="truncate">{projectTitle}</span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-elevated text-snow transition-colors hover:border-teal-bright hover:text-teal-bright"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-elevated text-snow transition-colors hover:border-teal-bright hover:text-teal-bright"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main image stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-4 flex flex-1 items-center justify-center overflow-auto"
            >
              {count > 1 && (
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="fixed left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-dark bg-elevated/90 text-snow shadow-lg transition-colors hover:border-teal-bright hover:text-teal-bright sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setZoomed((z) => !z)}
                className={cn(
                  "max-h-[72vh] max-w-full rounded-xl object-contain transition-transform",
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
                )}
              />

              {count > 1 && (
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="fixed right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-dark bg-elevated/90 text-snow shadow-lg transition-colors hover:border-teal-bright hover:text-teal-bright sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Caption + thumbnail strip */}
            <div onClick={(e) => e.stopPropagation()} className="mx-auto w-full max-w-3xl space-y-3 text-center">
              <p className="text-xs leading-relaxed text-snow/85 sm:text-sm">{current.caption}</p>
              {count > 1 && (
                <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
                  {photos.map((thumb, idx) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setActiveIndex(idx);
                      }}
                      aria-label={`View photo ${idx + 1}`}
                      className={cn(
                        "relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition-all",
                        idx === activeIndex
                          ? "border-teal-bright ring-2 ring-teal-bright/40"
                          : "border-line-dark opacity-55 hover:opacity-100",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumb.src}
                        alt=""
                        className="h-full w-full object-contain bg-black"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
