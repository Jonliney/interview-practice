import { notFound } from "next/navigation";
import { articles } from "../articles";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug && entry.public);
  if (!article) notFound();

  return <main><h1>{article.title}</h1><p>Last updated <time>{article.updated}</time></p></main>;
}
