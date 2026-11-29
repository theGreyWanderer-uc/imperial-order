/**
 * Typed access to the reconstructed WordPress content.
 *
 * content/wordpress.json is generated from the local Wayback archive by
 * `npm run content:extract`. This module is the only place that reads it, so a
 * later swap to a live data source only needs to replace these functions.
 */
import raw from "../../content/wordpress.json";

export { menu, type MenuItem, type MenuLink } from "./menu";

export type GalleryImage = { src: string; thumb: string; alt: string };
export type Comment = {
  id: number;
  author: string;
  date: string | null;
  html: string;
};

export type Entry = {
  slug: string;
  kind: "post" | "page";
  title: string;
  date: string | null;
  modified: string | null;
  author: string;
  categories: string[];
  tags: string[];
  image: string | null;
  excerpt: string;
  html: string;
  gallery: GalleryImage[];
  comments: Comment[];
  source?: string;
  missing?: boolean;
  captureEmpty?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  count: number;
  liveCount: number | null;
};

type Content = {
  site: { title: string; tagline: string; description: string; footer: string };
  sections: string[];
  categories: Category[];
  posts: Entry[];
  pages: Entry[];
};

const content = raw as unknown as Content;

export const site = content.site;
export const categories = content.categories;

/** Section headers (Media, Library…) are posts too, but never appear in article lists. */
const SECTION_CATEGORY = "concourseheader";
const isArticle = (post: Entry) => !post.categories.includes(SECTION_CATEGORY);

export const allPosts = content.posts.filter((post) => !post.missing);
export const articles = allPosts.filter(isArticle);
export const pages = content.pages.filter((page) => !page.missing);

/**
 * Entries that have their own hand-maintained route in src/app/<slug>/ and so
 * are skipped by the generic [slug] route. The extracted original stays in the
 * JSON for search and as the record of the archived page.
 */
export const customRoutes = new Set(["game-editing", "io-battles"]);

/** Search excerpt overrides for hand-maintained pages. */
const excerptOverrides: Record<string, string> = {
  "io-battles":
    "The Imperial Order's official Battles I–XXVIII (1997–2003): creators, missions, story and outcome for each, plus the lost Battle XXV and the unfinished XXVII and Eclipse of the Force campaign.",
  "game-editing":
    "The classic editors (TIE Fighter Workshop, XvtED, AlliED, TIE2XvT and JED), their current status, and the modern replacements YOGEME and SED / ZED.",
};
for (const page of pages) {
  const excerpt = excerptOverrides[page.slug];
  if (excerpt) page.excerpt = excerpt;
}

export const sections = content.sections
  .map((slug) => allPosts.find((post) => post.slug === slug))
  .filter((post): post is Entry => Boolean(post));

export function getEntry(slug: string): Entry | undefined {
  return (
    allPosts.find((post) => post.slug === slug) ??
    pages.find((page) => page.slug === slug)
  );
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}

export function postsInCategory(slug: string): Entry[] {
  return allPosts.filter((post) => post.categories.includes(slug));
}

export function postsByAuthor(slug: string): Entry[] {
  return articles.filter((post) => authorSlug(post.author) === slug);
}

export const authorSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const authors = [...new Set(articles.map((post) => post.author))].map(
  (name) => ({
    name,
    slug: authorSlug(name),
  }),
);

/** The newest Main Concourse post leads the home page, as on the live site. */
export const featured = postsInCategory("main-concourse")[0] ?? articles[0];

/** Primary category shown on cards: the most specific one, never a bucket like "Featured". */
export function primaryCategory(post: Entry): Category | undefined {
  const generic = new Set(["featured", "announcements"]);
  const slug =
    post.categories.find((c) => !generic.has(c)) ?? post.categories[0];
  return slug ? getCategory(slug) : undefined;
}

export function neighbours(post: Entry): { newer?: Entry; older?: Entry } {
  const index = articles.findIndex((p) => p.slug === post.slug);
  if (index < 0) return {};
  const newer = articles[index - 1];
  const older = articles[index + 1];
  return { ...(newer ? { newer } : {}), ...(older ? { older } : {}) };
}

export function search(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return [...articles, ...pages].filter(
    (entry) =>
      entry.title.toLowerCase().includes(q) ||
      entry.excerpt.toLowerCase().includes(q),
  );
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() < 1998) return null;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Items for the client-side quick search and ticker (kept small: no HTML bodies). */
export const searchIndex = [...articles, ...pages].map((entry) => ({
  slug: entry.slug,
  title: entry.title,
  excerpt: entry.excerpt.slice(0, 160),
}));
export type SearchItem = (typeof searchIndex)[number];
