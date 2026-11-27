import type { APIRoute } from "astro";
import { SITE } from "../site.config";
import { getPublishedPosts } from "../utils/posts";
import { getPostUrl } from "../utils/url";

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? SITE.siteUrl).replace(/\/$/, "");
  const posts = await getPublishedPosts();

  const uniqueCategories = [
    ...new Set(posts.map((p) => p.data.category).filter(Boolean)),
  ];
  const uniqueTags = [
    ...new Set(posts.flatMap((p) => p.data.tags ?? []).filter(Boolean)),
  ];

  const latestDate =
    posts.length > 0
      ? new Date(
          Math.max(...posts.map((p) => p.data.pubDate.getTime())),
        ).toISOString()
      : new Date().toISOString();

  const entries: Array<{ loc: string; lastmod?: string }> = [
    { loc: `${baseUrl}/`, lastmod: latestDate },
    { loc: `${baseUrl}/archives`, lastmod: latestDate },
    { loc: `${baseUrl}/categories`, lastmod: latestDate },
    { loc: `${baseUrl}/tags`, lastmod: latestDate },
    ...(SITE.links.enabled
      ? [{ loc: `${baseUrl}/links`, lastmod: latestDate }]
      : []),
    ...(SITE.about.enabled
      ? [{ loc: `${baseUrl}/about`, lastmod: latestDate }]
      : []),
    ...posts.map((post) => ({
      loc: `${baseUrl}${getPostUrl(post.id)}`,
      lastmod: post.data.pubDate.toISOString(),
    })),
    ...uniqueCategories.map((cat) => ({
      loc: `${baseUrl}/categories/${encodeURIComponent(cat)}`,
      lastmod: latestDate,
    })),
    ...uniqueTags.map((tag) => ({
      loc: `${baseUrl}/tags/${encodeURIComponent(tag)}`,
      lastmod: latestDate,
    })),
  ];

  const urlsXml = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>${
          entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ""
        }\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
