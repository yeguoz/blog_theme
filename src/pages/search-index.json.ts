import type { APIRoute } from "astro";
import { formatPostDate, getPublishedPosts } from "../utils/posts";

function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/^\s*(import|export)\s+.+$/gm, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[A-Z][A-Za-z0-9]*[^>]*\/>/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const index = posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags ?? [],
    pubDate: formatPostDate(post.data.pubDate),
    pubDateIso: post.data.pubDate.toISOString(),
    body: stripMarkdown(post.body ?? "").slice(0, 1800),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
