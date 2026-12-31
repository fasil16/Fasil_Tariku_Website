import { NextResponse } from "next/server";
import { androidApp } from "@/data/portfolio";

export const dynamic = "force-dynamic";

/**
 * Permanent direct download endpoint on the portfolio domain redirecting to
 * the latest verified Android APK hosted on GitHub Releases.
 */
export function GET() {
  return NextResponse.redirect(androidApp.apkDownloadUrl, 302);
}
