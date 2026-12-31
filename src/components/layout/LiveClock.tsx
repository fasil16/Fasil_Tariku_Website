"use client";

import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { useLiveClock } from "@/hooks/useLiveClock";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/client-utils";

/** Live EAT clock badge with rolling `@number-flow/react` digits — hydration-safe. */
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
  const ready = /^\d{2}:\d{2}/.test(time);
  const parts = ready ? time.split(":").map((n) => Number(n)) : [];

  return (
    <span className={cn("inline-flex items-center gap-2 font-mono tabular-nums", className)}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
      </span>
      {showLocation && <span>{profile.locationShort} ·</span>}
      <time suppressHydrationWarning className="inline-flex items-center">
        {ready ? (
          <NumberFlowGroup>
            <NumberFlow value={parts[0]} format={{ minimumIntegerDigits: 2 }} trend={0} />
            <span>:</span>
            <NumberFlow value={parts[1]} format={{ minimumIntegerDigits: 2 }} trend={0} />
            {withSeconds && parts[2] !== undefined && (
              <>
                <span>:</span>
                <NumberFlow value={parts[2]} format={{ minimumIntegerDigits: 2 }} trend={0} />
              </>
            )}
          </NumberFlowGroup>
        ) : (
          <span>{time}</span>
        )}
        <span className="ml-1.5">{profile.timezoneLabel}</span>
      </time>
    </span>
  );
}
