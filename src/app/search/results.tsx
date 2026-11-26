"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { withBase } from "@/lib/base-path";

type SiteItem = { slug: string; title: string; excerpt: string };
type LegacyItem = SiteItem & { section: string };
type Index = { site: SiteItem[]; legacy: LegacyItem[] };

const LEGACY_LIMIT = 50;

/** Loaded once per visit, the first time a search runs. */
let indexPromise: Promise<Index> | null = null;
function loadIndex(): Promise<Index> {
  indexPromise ??= fetch(withBase("/search-index.json")).then((response) => {
    if (!response.ok) throw new Error(`search index: ${response.status}`);
    return response.json() as Promise<Index>;
  });
  return indexPromise;
}

const matches = (q: string) => (item: SiteItem) =>
  item.title.toLowerCase().includes(q) ||
  item.excerpt.toLowerCase().includes(q);

/**
 * Search results, worked out in the browser from /search-index.json, so the
 * page is static (a static host can't read ?q= on a server). Same matching
 * as before: title or excerpt contains the query, first 50 legacy results.
 */
export function SearchResults() {
  const raw = useSearchParams().get("q") ?? "";
  const query = raw.trim();
  const [index, setIndex] = useState<Index | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!query) return;
    loadIndex().then(setIndex, () => setFailed(true));
  }, [query]);

  const q = query.toLowerCase();
  const site = q && index ? index.site.filter(matches(q)) : [];
  const legacy = q && index ? index.legacy.filter(matches(q)) : [];
  const total = site.length + legacy.length;

  let status = "Enter a search term in the navigation bar.";
  if (query && failed) status = "The search index couldn't be loaded.";
  else if (query && !index) status = "Searching…";
  else if (query) status = `${total} ${total === 1 ? "match" : "matches"}`;

  return (
    <>
      <header className="io-archive-head">
        <h1>{query ? `Results for “${query}”` : "Search the holonet"}</h1>
        <p className="io-note" aria-live="polite">
          {status}
        </p>
      </header>
      {site.length ? (
        <section className="io-results-group" aria-labelledby="sr-site">
          <h2 id="sr-site">Main Concourse</h2>
          <ol className="io-results">
            {site.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/${entry.slug}/`}>{entry.title}</Link>
                {entry.excerpt ? <p>{entry.excerpt}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {legacy.length ? (
        <section className="io-results-group" aria-labelledby="sr-legacy">
          <h2 id="sr-legacy">
            IO Legacy
            {legacy.length > LEGACY_LIMIT
              ? ` (first ${LEGACY_LIMIT} of ${legacy.length})`
              : ""}
          </h2>
          <ol className="io-results">
            {legacy.slice(0, LEGACY_LIMIT).map((entry) => (
              <li key={entry.slug}>
                <Link href={`/legacy/${entry.slug}/`}>{entry.title}</Link>
                <span className="io-results__section">{entry.section}</span>
                {entry.excerpt ? <p>{entry.excerpt}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  );
}
