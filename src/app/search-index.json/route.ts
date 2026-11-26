import { articles, pages } from "@/lib/content";
import { legacyManifest } from "@/lib/legacy";

/**
 * The search page's data, written to /search-index.json at build time so
 * search works on a static host (no server to read ?q=). Titles and
 * excerpts only: the same fields the search matches on.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json({
    site: [...articles, ...pages].map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      excerpt: entry.excerpt,
    })),
    legacy: legacyManifest.map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      section: entry.section,
      excerpt: entry.excerpt,
    })),
  });
}
