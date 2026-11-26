import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IcisBezel } from "@/components/icis";
import { PostGrid, WithSidebar } from "@/components/site/parts";
import { authors, postsByAuthor } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = authors.find((a) => a.slug === slug);
  return author ? { title: author.name } : {};
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = authors.find((a) => a.slug === slug);
  if (!author) notFound();
  const posts = postsByAuthor(author.slug);

  return (
    <WithSidebar>
      <IcisBezel title="Author" headingLevel={2}>
        <header className="io-archive-head">
          <h1>{author.name}</h1>
          <p className="io-note">
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </p>
        </header>
        <PostGrid posts={posts} />
      </IcisBezel>
    </WithSidebar>
  );
}
