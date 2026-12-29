"use client";

import { useLiveClock } from "@/hooks/useLiveClock";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/client-utils";

/** Live EAT clock badge — `Addis Ababa, ET · 12:03:29 EAT` */
export default function LiveClock({
  className,
  withSeconds = true,
  showLocation = true,
}: {
  className?: string;
  withSeconds?: boolean;
  showLocation?: boolean;
}) {
  const time = useLiveClock(profile.timezone, withSeconds);
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono tabular-nums", className)}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
      </span>
      {showLocation && <span>{profile.locationShort} ·</span>}
      <time suppressHydrationWarning>
        {time} {profile.timezoneLabel}
      </time>
    </span>
  );
}
