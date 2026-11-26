/* eslint-disable @next/next/no-img-element -- archived gallery images with unknown dimensions */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IcisBezel } from "@/components/icis";
import {
  EntryMeta,
  PhotoScreen,
  Prose,
  WithSidebar,
} from "@/components/site/parts";
import {
  allPosts,
  customRoutes,
  getEntry,
  neighbours,
  pages,
  type Entry,
} from "@/lib/content";
import { withBase } from "@/lib/base-path";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...allPosts, ...pages]
    .filter((entry) => !customRoutes.has(entry.slug))
    .map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getEntry((await params).slug);
  return entry
    ? { title: entry.title, description: entry.excerpt || undefined }
    : {};
}

/** The featured image, unless the article body already shows the same picture (any size variant). */
function heroImage(entry: Entry): string | null {
  if (!entry.image || entry.kind !== "post") return null;
  const stem = entry.image
    .split("/")
    .pop()!
    .replace(/(-\d+x\d+)?\.\w+$/, "")
    .replace(/-\d+$/, "");
  return entry.html.includes(stem) ? null : entry.image;
}

export default async function EntryPage({ params }: Props) {
  const entry = getEntry((await params).slug);
  if (!entry) notFound();
  const { newer, older } = entry.kind === "post" ? neighbours(entry) : {};
  const hero = heroImage(entry);

  return (
    <WithSidebar>
      <IcisBezel
        title={entry.kind === "post" ? "Transmission" : "Main concourse"}
        headingLevel={2}
      >
        <article className="io-entry">
          <header className="io-entry__head">
            <h1>{entry.title}</h1>
            <EntryMeta entry={entry} />
          </header>
          {hero ? (
            <PhotoScreen src={hero} alt="" className="io-entry__hero" glow />
          ) : null}
          {entry.html ? <Prose html={entry.html} /> : null}

          {entry.gallery.length ? (
            <section aria-labelledby="io-gallery-h" className="io-photos">
              <h2 id="io-gallery-h">
                Gallery{" "}
                <span className="io-photos__count">
                  {entry.gallery.length} images
                </span>
              </h2>
              <ul>
                {entry.gallery.map((image) => (
                  <li key={image.src}>
                    <a href={withBase(image.src)} title={image.alt}>
                      <img
                        src={withBase(image.thumb)}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </IcisBezel>

      {newer || older ? (
        <nav className="io-pager" aria-label="More transmissions">
          {older ? (
            <Link href={`/${older.slug}/`} rel="prev">
              <span>◄ Older</span>
              {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link
              href={`/${newer.slug}/`}
              rel="next"
              className="io-pager__next"
            >
              <span>Newer ►</span>
              {newer.title}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </WithSidebar>
  );
}
