import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { news } from "../../data/news";
import ArticleView from "./ArticleView";

// Server Component: the news are a static module, so each article is built
// ahead of time with its own title, and an id that does not exist answers with
// a real 404 instead of a page saying "Article not found" with status 200.
export function generateStaticParams() {
  return news.map((item) => ({ id: item.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const item = news.find((n) => n.id === id);
  if (!item) return {};

  // Search engines show about 155 characters: cut at a whole word.
  const description =
    item.summary.length <= 155 ? item.summary : `${item.summary.slice(0, 154).replace(/\s+\S*$/, "")}…`;
  const path = `/news/${item.id}`;
  return {
    title: item.title,
    description,
    alternates: { canonical: path },
    // A page that sets openGraph replaces the layout's whole object: keep what
    // the root layout defined and change only what belongs to this article.
    openGraph: { ...(await parent).openGraph, type: "article", title: item.title, description, url: path, images: [item.image] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = news.find((n) => n.id === id);
  if (!item) notFound();
  return <ArticleView item={item} />;
}
