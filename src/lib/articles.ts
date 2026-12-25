import { getCollection, type CollectionEntry } from "astro:content";

export async function publishedArticles() {
  const articles = await getCollection(
    "articles",
    (a) => a.data.published && !!a.data.date && a.data.date <= new Date(),
  );
  return articles.sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime());
}
export function readingTime(article: CollectionEntry<"articles">) {
  return Math.max(1, Math.ceil((article.body || "").trim().split(/\s+/).length / 210)) + " min read";
}
