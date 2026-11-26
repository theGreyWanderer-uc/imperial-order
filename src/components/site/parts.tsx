/* eslint-disable @next/next/no-img-element -- archived images with unknown dimensions, served as-is */
import Link from "next/link";
import type { ReactNode } from "react";
import { withBase, withBaseHtml } from "@/lib/base-path";
import {
  IcisBezel,
  IcisPlate,
  IcisReadout,
  IcisScope,
  IcisScreen,
  IcisTabs,
  IcisTabsContent,
  IcisTabsList,
  IcisTabsTrigger,
} from "@/components/icis";
import {
  articles,
  authorSlug,
  categories,
  categoryName,
  formatDate,
  primaryCategory,
  type Entry,
} from "@/lib/content";

/** An archived photo inside an ICIS screen. Without an image, an empty-scope placeholder says so. */
export function PhotoScreen({
  src,
  alt = "",
  className,
  glow = false,
}: {
  src: string | null;
  alt?: string;
  className?: string;
  glow?: boolean;
}) {
  return (
    <IcisScreen
      className={["io-photo", className].filter(Boolean).join(" ")}
      glow={glow}
    >
      {src ? (
        <img src={withBase(src)} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <IcisScope
          label={alt ? `${alt}: no image archived` : "No image archived"}
          grid={{ columns: 6, rows: 4 }}
        />
      )}
    </IcisScreen>
  );
}

/** A link dressed as an ICIS lamp key (navigation, so it is an <a>, not a <button>). */
export function LampLink({
  href,
  children,
  lamp = "red",
}: {
  href: string;
  children: ReactNode;
  lamp?: "red" | "blue" | "yellow" | "white" | "green";
}) {
  return (
    <Link
      href={href}
      className="icis-button io-lamplink"
      data-variant="lamp"
      data-lamp={lamp}
    >
      {children}
    </Link>
  );
}

export function CategoryBadge({ slug }: { slug: string }) {
  return (
    <Link className="io-badge" href={`/category/${slug}/`}>
      {categoryName(slug)}
    </Link>
  );
}

export function PostCard({
  post,
  lead = false,
}: {
  post: Entry;
  lead?: boolean;
}) {
  const category = primaryCategory(post);
  const date = formatDate(post.date);
  return (
    <article className="io-card" data-lead={lead || undefined}>
      <Link
        href={`/${post.slug}/`}
        className="io-card__media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <PhotoScreen src={post.image} />
      </Link>
      <div className="io-card__body">
        {category ? (
          <span className="io-card__cat">{category.name}</span>
        ) : null}
        <h3 className="io-card__title">
          <Link href={`/${post.slug}/`}>{post.title}</Link>
        </h3>
        {date ? <time dateTime={post.date ?? undefined}>{date}</time> : null}
        {lead && post.excerpt ? <p>{post.excerpt}</p> : null}
      </div>
    </article>
  );
}

export function EntryMeta({ entry }: { entry: Entry }) {
  const date = formatDate(entry.date);
  const modified = formatDate(entry.modified);
  return (
    <dl className="io-meta">
      <div>
        <dt>Author</dt>
        <dd>
          {entry.kind === "post" ? (
            <Link href={`/author/${authorSlug(entry.author)}/`}>
              {entry.author}
            </Link>
          ) : (
            entry.author
          )}
        </dd>
      </div>
      <div>
        <dt>Posted</dt>
        <dd>
          {date ? (
            <time dateTime={entry.date ?? undefined}>{date}</time>
          ) : (
            "No reading"
          )}
        </dd>
      </div>
      {modified && modified !== date ? (
        <div>
          <dt>Modified</dt>
          <dd>
            <time dateTime={entry.modified ?? undefined}>{modified}</time>
          </dd>
        </div>
      ) : null}
      {entry.categories.length ? (
        <div>
          <dt>Filed under</dt>
          <dd className="io-meta__cats">
            {entry.categories.map((slug) => (
              <CategoryBadge key={slug} slug={slug} />
            ))}
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

/** Archived article HTML. Sanitised at extract time (allow-listed tags and attributes, no scripts). */
export function Prose({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={["io-prose", className].filter(Boolean).join(" ")}
      dangerouslySetInnerHTML={{ __html: withBaseHtml(html) }}
    />
  );
}

export function Sidebar() {
  const recent = articles.slice(0, 5);
  const max = Math.max(...categories.map((c) => c.count), 1);
  return (
    <aside className="io-aside" aria-label="Transmissions">
      <IcisBezel chamfer="sm">
        <IcisTabs defaultValue="recent">
          <IcisTabsList aria-label="Article lists">
            <IcisTabsTrigger value="recent">Recent</IcisTabsTrigger>
            <IcisTabsTrigger value="popular">Popular</IcisTabsTrigger>
            <IcisTabsTrigger value="comments">Comments</IcisTabsTrigger>
          </IcisTabsList>
          <IcisTabsContent value="recent">
            <IcisPlate>
              <ol className="io-recent">
                {recent.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/${post.slug}/`}>
                      <span className="io-recent__cat">
                        {primaryCategory(post)?.name ?? "Transmission"}
                      </span>
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </IcisPlate>
          </IcisTabsContent>
          <IcisTabsContent value="popular">
            <IcisPlate>
              <IcisReadout label="View counts" value={null} />
            </IcisPlate>
          </IcisTabsContent>
          <IcisTabsContent value="comments">
            <IcisPlate>
              <IcisReadout label="Latest comments" value={null} />
            </IcisPlate>
          </IcisTabsContent>
        </IcisTabs>
      </IcisBezel>

      <IcisBezel title="Categories" headingLevel={2} chamfer="sm">
        <IcisPlate>
          <ul className="io-cats">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/category/${category.slug}/`}>
                  <span className="io-cats__name">{category.name}</span>
                  <span className="io-cats__bar" aria-hidden="true">
                    <span
                      style={{ width: `${(category.count / max) * 100}%` }}
                    />
                  </span>
                  <span className="io-cats__count">
                    {category.count}
                    <span className="icis-sr-only"> articles</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </IcisPlate>
      </IcisBezel>
    </aside>
  );
}

/** Main column plus the standard sidebar, as on every page of the live theme. */
export function WithSidebar({ children }: { children: ReactNode }) {
  return (
    <div className="io-layout">
      <main id="io-main" className="io-main">
        {children}
      </main>
      <Sidebar />
    </div>
  );
}

export function PostGrid({
  posts,
  leadFirst = false,
}: {
  posts: readonly Entry[];
  leadFirst?: boolean;
}) {
  return (
    <ul className="io-grid" data-lead={leadFirst || undefined}>
      {posts.map((post, index) => (
        <li key={post.slug}>
          <PostCard post={post} lead={leadFirst && index === 0} />
        </li>
      ))}
    </ul>
  );
}
