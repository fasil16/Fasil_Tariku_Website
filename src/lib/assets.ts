// Server-only module: imported exclusively from server components (src/app/page.tsx).
import fs from "node:fs";
import path from "node:path";

/**
 * Build-time check for optional drop-in assets inside /public.
 * Lets the site use real photos / CV automatically once the files are added,
 * and fall back to designed SVG placeholders until then (no 404s, no layout shift).
 */
export function publicAssetExists(publicPath: string): boolean {
  try {
    const clean = publicPath.replace(/^\/+/, "");
    return fs.existsSync(path.join(process.cwd(), "public", clean));
  } catch {
    return false;
  }
}
