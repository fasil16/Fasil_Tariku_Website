"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/client-utils";
import { playConfirm, playDetent } from "@/lib/soundEngine";

const COLS = 10;
const ROWS = 7;

type Pattern = "boustrophedon" | "perimeter";

function buildPath(pattern: Pattern, obstacles: Set<string>): number[] {
  const path: number[] = [];
  const key = (r: number, c: number) => `${r}-${c}`;
  const isFree = (r: number, c: number) => !obstacles.has(key(r, c));

  if (pattern === "boustrophedon") {
    for (let r = 0; r < ROWS; r++) {
      if (r % 2 === 0) {
        for (let c = 0; c < COLS; c++) if (isFree(r, c)) path.push(r * COLS + c);
      } else {
        for (let c = COLS - 1; c >= 0; c--) if (isFree(r, c)) path.push(r * COLS + c);
      }
    }
    return path;
  }

  // Perimeter + infill
  const seen = new Set<number>();
  const push = (r: number, c: number) => {
    const idx = r * COLS + c;
    if (isFree(r, c) && !seen.has(idx)) {
      seen.add(idx);
      path.push(idx);
    }
  };
  for (let c = 0; c < COLS; c++) push(0, c);
  for (let r = 1; r < ROWS; r++) push(r, COLS - 1);
  for (let c = COLS - 2; c >= 0; c--) push(ROWS - 1, c);
  for (let r = ROWS - 2; r >= 1; r--) push(r, 0);
  for (let r = 1; r < ROWS - 1; r++) {
    if (r % 2 === 1) {
      for (let c = 1; c < COLS - 1; c++) push(r, c);
    } else {
      for (let c = COLS - 2; c >= 1; c--) push(r, c);
    }
  }
  return path;
}

/**
 * Interactive CleanSlice CAD/CAM-inspired path slicer sandbox.
 * Clearly labeled as a conceptual architecture demonstration.
 */
export default function CleanSliceSandbox() {
  const [pattern, setPattern] = useState<Pattern>("boustrophedon");
  const [obstacles, setObstacles] = useState<Set<string>>(
    () => new Set(["2-4", "2-5", "3-4", "4-7"]),
  );
  const [stepIdx, setStepIdx] = useState<number>(-1);
  const [running, setRunning] = useState(false);
  const [bookmarkIdx, setBookmarkIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const path = useMemo(() => buildPath(pattern, obstacles), [pattern, obstacles]);
  const visitedSet = useMemo(
    () => new Set(stepIdx >= 0 ? path.slice(0, stepIdx + 1) : []),
    [path, stepIdx],
  );
  const currentCell = stepIdx >= 0 && stepIdx < path.length ? path[stepIdx] : null;
  const bookmarkCell = bookmarkIdx !== null && bookmarkIdx < path.length ? path[bookmarkIdx] : null;

  useEffect(() => {
    if (!running) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setStepIdx((prev) => {
        const next = prev + 1;
        if (next >= path.length) {
          setRunning(false);
          playConfirm();
          return path.length - 1;
        }
        return next;
      });
    }, 95);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running, path.length]);

  const toggleObstacle = (r: number, c: number) => {
    if (running) return;
    playDetent();
    const k = `${r}-${c}`;
    setObstacles((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
    setStepIdx(-1);
    setBookmarkIdx(null);
  };

  const handleRun = () => {
    playDetent();
    setBookmarkIdx(null);
    setStepIdx(0);
    setRunning(true);
  };

  const handleInterrupt = () => {
    if (!running) return;
    playDetent();
    setRunning(false);
    setBookmarkIdx(Math.max(0, stepIdx));
  };

  const handleResume = () => {
    if (bookmarkIdx === null) return;
    playConfirm();
    setStepIdx(bookmarkIdx);
    setBookmarkIdx(null);
    setRunning(true);
  };

  const handleReset = () => {
    playDetent();
    setRunning(false);
    setStepIdx(-1);
    setBookmarkIdx(null);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line-dark bg-obsidian p-5 text-snow sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line-dark pb-3">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-amber">
          Conceptual System Demonstration — Illustrating Architecture, Not Live Telemetry
        </span>
        <span className="font-mono text-[10px] text-teal-bright">
          CleanSlice Slicer Simulator
        </span>
      </div>

      {/* Controls */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playDetent();
              setPattern("boustrophedon");
              handleReset();
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
              pattern === "boustrophedon"
                ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                : "border-line-dark bg-elevated text-mist hover:text-snow",
            )}
          >
            Boustrophedon
          </button>
          <button
            type="button"
            onClick={() => {
              playDetent();
              setPattern("perimeter");
              handleReset();
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
              pattern === "perimeter"
                ? "border-teal-bright bg-teal-bright/15 text-teal-bright"
                : "border-line-dark bg-elevated text-mist hover:text-snow",
            )}
          >
            Perimeter + Infill
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {!running && bookmarkIdx === null && (
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-obsidian hover:bg-teal-bright"
            >
              <Play className="h-3 w-3" /> Generate &amp; Run
            </button>
          )}
          {running && (
            <button
              type="button"
              onClick={handleInterrupt}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber bg-amber/20 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-amber hover:bg-amber hover:text-obsidian"
            >
              <Pause className="h-3 w-3" /> Interrupt
            </button>
          )}
          {!running && bookmarkIdx !== null && (
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-obsidian hover:opacity-90"
            >
              <Play className="h-3 w-3" /> Resume (#{bookmarkIdx + 1})
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset grid path"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-dark bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase text-mist hover:text-snow"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      {/* Interactive 10x7 Floor Grid */}
      <div
        className="mx-auto grid max-w-xl gap-1.5"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }, (_, idx) => {
          const r = Math.floor(idx / COLS);
          const c = idx % COLS;
          const isObs = obstacles.has(`${r}-${c}`);
          const isCurrent = currentCell === idx;
          const isBookmark = bookmarkCell === idx;
          const isVisited = visitedSet.has(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleObstacle(r, c)}
              aria-label={`Row ${r + 1} Col ${c + 1}${isObs ? " obstacle" : ""}`}
              className={cn(
                "aspect-square cursor-pointer rounded-md border transition-all duration-150",
                isObs
                  ? "border-snow/20 bg-snow/20"
                  : isCurrent
                    ? "scale-110 border-teal-bright bg-teal-bright shadow-[0_0_12px_rgba(45,212,191,0.8)]"
                    : isBookmark
                      ? "border-amber bg-amber/70 ring-2 ring-amber/40"
                      : isVisited
                        ? "border-teal/40 bg-teal/25"
                        : "border-line-dark bg-elevated/60 hover:border-teal/50",
              )}
            />
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-mist">
        <span>Click cells to place or remove obstacles.</span>
        <span className="tabular-nums text-snow/80">
          Waypoints: {Math.max(0, stepIdx + 1)} / {path.length}
          {bookmarkIdx !== null ? ` · Bookmarked @ #${bookmarkIdx + 1}` : ""}
        </span>
      </div>
    </div>
  );
}
