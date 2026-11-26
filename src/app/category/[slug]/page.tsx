import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IcisBezel } from "@/components/icis";
import { PostGrid, WithSidebar } from "@/components/site/parts";
import { categories, getCategory, postsInCategory } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: `${category.name} Archives` } : {};
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const posts = postsInCategory(category.slug);

  return (
    <WithSidebar>
      <IcisBezel title="Category" headingLevel={2}>
        <header className="io-archive-head">
          <h1>{category.name}</h1>
          <p className="io-note">
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </p>
        </header>
        <PostGrid posts={posts} />
      </IcisBezel>
    </WithSidebar>
  );
}
