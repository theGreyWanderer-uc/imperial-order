import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IcisBezel, IcisPlate } from "@/components/icis";
import { Prose } from "@/components/site/parts";
import {
  folderPages,
  formatCapture,
  getLegacyEntry,
  getLegacyPage,
  legacyHref,
  legacyManifest,
  sectionAnchor,
  sectionNeighbours,
} from "@/lib/legacy";

type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legacyManifest.map((entry) => ({ path: entry.slug.split("/") }));
}

const slugOf = (path: string[]) =>
  path.map((segment) => decodeURIComponent(segment)).join("/");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getLegacyEntry(slugOf((await params).path));
  return entry
    ? {
        title: `${entry.title} · ${entry.section}`,
        description: entry.excerpt || undefined,
      }
    : {};
}

export default async function LegacyPageRoute({ params }: Props) {
  const page = getLegacyPage(slugOf((await params).path));
  if (!page) notFound();
  const captured = formatCapture(page.captured);
  const { previous, next } = sectionNeighbours(page.slug);
  // When the page has (almost) no menu of its own, list its folder,
  // under a heading and note that say it is ours, not the original.
  const isFolder =
    /\/$/.test(page.path.replace(/\?.*$/, "")) || !page.slug.includes("/");
  const siblings =
    page.nav.length < 3 ? folderPages(page.slug, isFolder).slice(0, 40) : [];
  const sectionHref = `/legacy/#${sectionAnchor(page.site, page.section)}`;

  return (
    <div className="io-legacy-layout">
      <main id="io-main" className="io-main">
        <nav className="io-crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/io-legacy/">IO Legacy</Link>
            </li>
            <li>
              <Link href="/legacy/">{page.site}</Link>
            </li>
            <li>
              <Link href={sectionHref}>{page.section}</Link>
            </li>
            <li aria-current="page">{page.title}</li>
          </ol>
        </nav>
        <IcisBezel title={page.section} headingLevel={2}>
          <article className="io-entry">
            <header className="io-entry__head">
              <h1>{page.title}</h1>
              <dl className="io-meta">
                {page.pageTitle && page.pageTitle !== page.title ? (
                  <div>
                    <dt>Original title</dt>
                    <dd>{page.pageTitle}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>Address</dt>
                  <dd>
                    <code>{page.host + page.path}</code>
                  </dd>
                </div>
                {page.mainFrame && page.frameList?.length ? (
                  <div>
                    <dt>Frames</dt>
                    <dd className="io-meta__frames">
                      {page.frameList.map((frame) => (
                        <Link
                          key={frame.href}
                          href={frame.href}
                          aria-current={
                            frame.href === legacyHref(page.mainFrame ?? "")
                              ? "true"
                              : undefined
                          }
                        >
                          {frame.label}
                          {frame.href === legacyHref(page.mainFrame ?? "")
                            ? " (shown)"
                            : ""}
                        </Link>
                      ))}
                    </dd>
                  </div>
                ) : null}
                {captured ? (
                  <div>
                    <dt>Archived</dt>
                    <dd>
                      <time dateTime={page.captured.slice(0, 8)}>
                        {captured}
                      </time>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </header>
            {page.html ? (
              <Prose html={page.html} className="io-prose--legacy" />
            ) : null}
          </article>
        </IcisBezel>
        {previous || next ? (
          <nav className="io-pager" aria-label={`More in ${page.section}`}>
            {previous ? (
              <Link href={legacyHref(previous.slug)} rel="prev">
                <span>◄ Previous</span>
                {previous.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={legacyHref(next.slug)}
                rel="next"
                className="io-pager__next"
              >
                <span>Next ►</span>
                {next.title}
              </Link>
            ) : null}
          </nav>
        ) : null}
      </main>

      {page.nav.length || siblings.length ? (
        <aside className="io-aside" aria-label={`${page.section} menu`}>
          {page.nav.length ? (
            <IcisBezel
              title={
                page.frames && !page.mainFrame
                  ? "Frames"
                  : `${page.section} menu`
              }
              headingLevel={2}
              chamfer="sm"
            >
              <IcisPlate>
                <ul className="io-sectionnav">
                  {page.nav.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </IcisPlate>
            </IcisBezel>
          ) : null}
          {siblings.length ? (
            <IcisBezel
              title="Also in this folder"
              headingLevel={2}
              chamfer="sm"
            >
              <IcisPlate>
                <p className="io-aside__note">
                  Added for browsing; not part of the original page.
                </p>
                <ul className="io-sectionnav">
                  {siblings.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={legacyHref(entry.slug)}>{entry.title}</Link>
                    </li>
                  ))}
                </ul>
              </IcisPlate>
            </IcisBezel>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
