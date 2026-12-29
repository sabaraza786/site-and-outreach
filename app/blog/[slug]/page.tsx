import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderMarkdown } from "../../../lib/markdown";
import { firstSentence, formatDate, getPost, listPosts } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

// YOUR TURN start article-metadata
// Chapter 3.8. Return the post's title and its first sentence as the description.
export async function generateMetadata(): Promise<Metadata> {
  return {};
}
// YOUR TURN end article-metadata

// YOUR TURN start article
// Chapter 3.7. Build the article page. generateStaticParams must use the same list as the index.
export const dynamicParams = false;
export function generateStaticParams() {
  return listPosts().map((post) => ({
    slug: post.slug,
  }));
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const html = renderMarkdown(post.body);

  return (
    <main>
      <article>
        <h1>{post.title}</h1>
        <p>{formatDate(post.date)}</p>
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </main>
  );
}
// YOUR TURN end article
