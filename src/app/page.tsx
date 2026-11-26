import Link from "next/link";
import { IcisBezel } from "@/components/icis";
import {
  CategoryBadge,
  LampLink,
  PhotoScreen,
  PostGrid,
  WithSidebar,
} from "@/components/site/parts";
import { articles, featured, sections } from "@/lib/content";

/** Where each section tile leads. Tiles without an entry open their own (empty) header post. */
const sectionLinks: Record<string, string> = {
  editing: "/game-editing/",
};

export default function HomePage() {
  const gallery = articles
    .filter((post) => post.slug !== featured?.slug)
    .slice(0, 9);
  return (
    <>
      <nav aria-label="Sections" className="io-sections">
        {sections.map((section) => (
          <Link
            key={section.slug}
            href={sectionLinks[section.slug] ?? `/${section.slug}/`}
            className="io-section"
          >
            <PhotoScreen
              src={section.image}
              className="io-section__screen"
              glow
            />
            <span className="io-section__name">{section.title}</span>
          </Link>
        ))}
      </nav>

      <WithSidebar>
        {featured ? (
          <IcisBezel title="Main concourse" headingLevel={2}>
            <article className="io-feature">
              <Link
                href={`/${featured.slug}/`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <PhotoScreen
                  src={featured.image}
                  className="io-feature__screen"
                  glow
                />
              </Link>
              <div className="io-feature__body">
                {featured.categories[0] ? (
                  <CategoryBadge slug={featured.categories[0]} />
                ) : null}
                <h3>
                  <Link href={`/${featured.slug}/`}>{featured.title}</Link>
                </h3>
                <p>{featured.excerpt}</p>
                <LampLink href={`/${featured.slug}/`}>
                  Read transmission
                </LampLink>
              </div>
            </article>
          </IcisBezel>
        ) : null}

        <IcisBezel title="Gallery" headingLevel={2}>
          <PostGrid posts={gallery} leadFirst />
        </IcisBezel>
      </WithSidebar>
    </>
  );
}
