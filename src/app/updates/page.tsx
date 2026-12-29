import type { Metadata } from "next";
import { ArrowLeft, Radio } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { fetchPublishedDispatches } from "@/lib/dispatches";
import UpdatesArchiveClient from "@/components/sections/UpdatesArchiveClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Lab Dispatches & Updates",
  description: `Project news, SiT lab milestones, workshops, and announcements from ${profile.name} in ${profile.location}.`,
};

export default async function UpdatesPage() {
  const { items } = await fetchPublishedDispatches();

  return (
    <div className="min-h-screen bg-paper px-5 py-10 text-ink sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {items.length} Published {items.length === 1 ? "Update" : "Updates"}
          </span>
        </div>

        <header className="py-10 sm:py-12">
          <p className="micro flex items-center gap-2 text-teal">
            <Radio className="h-3.5 w-3.5 text-amber" />
            Lab Dispatches · {profile.locationShort}
          </p>
          <h1 className="display-tight mt-3 text-[clamp(2.4rem,5vw,4.25rem)] font-semibold text-ink">
            Updates, Lab Notes &amp; News
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            A running log of hardware builds, medical device collaborations, workshops, awards, and
            announcements from {profile.name}.
          </p>
        </header>

        <UpdatesArchiveClient items={items} />
      </div>
    </div>
  );
}
