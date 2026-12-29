"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DISPATCH_CATEGORIES, type Dispatch } from "@/lib/dispatches";
import { cn } from "@/lib/client-utils";
import DispatchCard from "@/components/ui/DispatchCard";

const FILTER_OPTIONS = ["All", ...DISPATCH_CATEGORIES] as const;

export default function UpdatesArchiveClient({ items }: { items: Dispatch[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  return (
    <div>
      {/* Controls bar */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter updates by category">
          {FILTER_OPTIONS.map((opt) => {
            const active = category === opt;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(opt)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "border-obsidian bg-obsidian text-snow"
                    : "border-hairline bg-card text-muted hover:border-ink hover:text-ink",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search updates…"
            aria-label="Search updates"
            className="w-full rounded-full border border-hairline bg-card py-2 pl-10 pr-4 text-sm text-ink placeholder:text-muted/70 focus:border-teal focus:outline-none"
          />
        </div>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div
          className={
            filtered.length === 1
              ? "mt-10 grid grid-cols-1 gap-6 md:max-w-2xl"
              : filtered.length === 2
                ? "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
                : "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          {filtered.map((item) => (
            <DispatchCard key={item.id} dispatch={item} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-hairline bg-card/60 p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            No matching updates found
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-full border border-hairline bg-card px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
