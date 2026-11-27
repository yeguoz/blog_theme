import { getCollection, type CollectionEntry } from "astro:content";
import { formatLocalizedDate } from "../i18n/translations";
import { SITE } from "../site.config";

export type BlogPost = CollectionEntry<"blog">;

export function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const aPinned = a.data.pinned ? 1 : 0;
    const bPinned = b.data.pinned ? 1 : 0;
    if (aPinned !== bPinned) {
      return bPinned - aPinned;
    }

    const aOrder = a.data.order ?? Infinity;
    const bOrder = b.data.order ?? Infinity;
    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }
    return b.data.pubDate.getTime() - a.data.pubDate.getTime();
  });
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection("blog", ({ data }) => data.draft !== true);
  return sortPosts(posts);
}

export function getRelatedPosts(
  currentPost: BlogPost,
  allPosts: BlogPost[],
  limit = 3,
): BlogPost[] {
  const currentTags = new Set(currentPost.data.tags ?? []);

  return allPosts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      let score = 0;
      if (post.data.category && post.data.category === currentPost.data.category) {
        score += 2;
      }
      for (const tag of post.data.tags ?? []) {
        if (currentTags.has(tag)) score += 3;
      }
      return { post, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime();
    })
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function groupPostsByYear(
  posts: BlogPost[],
): Array<{ year: number; posts: BlogPost[] }> {
  const byDate = [...posts].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
  const map = new Map<number, BlogPost[]>();
  for (const post of byDate) {
    const year = post.data.pubDate.getFullYear();
    const list = map.get(year) ?? [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}

export function formatPostDate(date: Date | string): string {
  return formatLocalizedDate(date, SITE.i18n.defaultLocale);
}

export function formatShortDate(date: Date | string): string {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}
