import { currentProjects, futurePathway, projects } from "@/data/portfolio";
import { createPublicSupabaseClient } from "./supabase";

export const DISPATCH_CATEGORIES = [
  "SiT Lab",
  "MedTech",
  "Award",
  "Workshop",
  "Milestone",
  "Announcement",
] as const;

export type DispatchCategory = (typeof DISPATCH_CATEGORIES)[number];

export interface Dispatch {
  id: string;
  title: string;
  category: DispatchCategory;
  body: string;
  image_url: string | null;
  image_path: string | null;
  link_url: string | null;
  link_label: string | null;
  project_id: string | null;
  pinned: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectLinkOption {
  id: string;
  label: string;
  stage: "Built" | "Building Now" | "Future Path";
}

/** Unified dropdown options for linking any update directly to a trajectory item. */
export function getTrajectoryLinkOptions(): ProjectLinkOption[] {
  return [
    ...projects.map((p) => ({
      id: p.id,
      label: `${p.index} · ${p.shortTitle}`,
      stage: "Built" as const,
    })),
    ...currentProjects.map((c) => ({
      id: c.id,
      label: `${c.code} · ${c.title}`,
      stage: "Building Now" as const,
    })),
    ...futurePathway.map((f) => ({
      id: f.id,
      label: `${f.code} · ${f.title}`,
      stage: "Future Path" as const,
    })),
  ];
}

export function getProjectLabelById(projectId: string | null): string | null {
  if (!projectId) return null;
  return getTrajectoryLinkOptions().find((o) => o.id === projectId)?.label ?? null;
}

/** Strictly allow only http:// and https:// URLs on user-submitted external links. */
export function isValidExternalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
    return "Please upload a JPEG, PNG, or WebP image.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be 5 MB or smaller.";
  }
  return null;
}

export function formatDispatchDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Africa/Addis_Ababa",
    })
      .format(new Date(iso))
      .toUpperCase();
  } catch {
    return iso.slice(0, 10);
  }
}

/**
 * Curated starter dispatches displayed gracefully whenever Supabase environment
 * variables are not yet configured (or unreachable). Replaced automatically by live
 * Supabase rows the moment you connect your project.
 */
export const STARTER_DISPATCHES: Dispatch[] = [
  {
    id: "starter-android-v1",
    title: "Released the Fasil Tariku Interactive Android App (v1.0.0)",
    category: "Milestone",
    body: "Published the custom Flutter companion app featuring live touch-interactive CAD schematics, gyroscope 2.5D parallax, a 3D flip-to-QR Engineer ID card, and an offline on-device CV PDF generator. Available to download directly from the portfolio or via QR scan.",
    image_url: null,
    image_path: null,
    link_url: "https://github.com/fasil16/Fasil_Tariku_Website/releases/tag/v1.0.0",
    link_label: "View v1.0.0 Release",
    project_id: "sit-lab-prototyping",
    pinned: true,
    published: true,
    created_at: "2026-12-29T09:00:00.000Z",
    updated_at: "2026-12-29T09:00:00.000Z",
  },
  {
    id: "starter-sit-role",
    title: "Now Supervising Laboratory Operations at SiT in Addis Ababa",
    category: "SiT Lab",
    body: "Stepped into the role of Lab Supervisor at SiT — establishing repeatable CAD-to-fabrication workflows, rapid prototyping stations, and hands-on electromechanical mentorship in Addis Ababa while continuing collaborations in MedTech and assistive hardware.",
    image_url: null,
    image_path: null,
    link_url: null,
    link_label: null,
    project_id: "electromechanical-rd",
    pinned: false,
    published: true,
    created_at: "2025-09-25T09:00:00.000Z",
    updated_at: "2025-09-25T09:00:00.000Z",
  },
];

export interface FetchDispatchesOptions {
  category?: string;
  projectId?: string;
  limit?: number;
}

/**
 * Fetches published dispatches ordered pinned-first, then newest-first.
 * Falls back cleanly to STARTER_DISPATCHES when Supabase isn't configured or errors.
 */
export async function fetchPublishedDispatches(
  options: FetchDispatchesOptions = {},
): Promise<{ items: Dispatch[]; source: "supabase" | "starter" }> {
  const applyLocalFilters = (list: Dispatch[]) => {
    let out = list.filter((d) => d.published);
    if (options.category && options.category !== "All") {
      out = out.filter((d) => d.category === options.category);
    }
    if (options.projectId) {
      out = out.filter((d) => d.project_id === options.projectId);
    }
    out = [...out].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    if (options.limit && options.limit > 0) {
      out = out.slice(0, options.limit);
    }
    return out;
  };

  const client = createPublicSupabaseClient();
  if (!client) {
    return { items: applyLocalFilters(STARTER_DISPATCHES), source: "starter" };
  }

  try {
    let query = client
      .from("dispatches")
      .select("*")
      .eq("published", true)
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false });

    if (options.category && options.category !== "All") {
      query = query.eq("category", options.category);
    }
    if (options.projectId) {
      query = query.eq("project_id", options.projectId);
    }
    if (options.limit && options.limit > 0) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;
    if (error || !data) {
      return { items: applyLocalFilters(STARTER_DISPATCHES), source: "starter" };
    }

    return { items: data as Dispatch[], source: "supabase" };
  } catch {
    return { items: applyLocalFilters(STARTER_DISPATCHES), source: "starter" };
  }
}
