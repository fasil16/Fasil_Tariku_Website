import { NextResponse, type NextRequest } from "next/server";
import { fetchPublishedDispatches } from "@/lib/dispatches";

export const dynamic = "force-dynamic";

/**
 * Public read-only JSON endpoint for published Lab Dispatches.
 * Ready for the Flutter Android app to consume directly later.
 *
 * Supports optional query params:
 *   GET /api/dispatches
 *   GET /api/dispatches?category=MedTech
 *   GET /api/dispatches?project_id=oxygen-concentrator
 *   GET /api/dispatches?limit=10
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category") ?? undefined;
  const projectId = searchParams.get("project_id") ?? undefined;
  const limitRaw = searchParams.get("limit");
  const limit = limitRaw ? Number.parseInt(limitRaw, 10) : undefined;

  const { items, source } = await fetchPublishedDispatches({
    category,
    projectId,
    limit: limit && Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : undefined,
  });

  return NextResponse.json(
    { count: items.length, source, items },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
      },
    },
  );
}
