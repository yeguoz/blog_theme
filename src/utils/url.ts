export function getPostUrl(slug: string): string {
  const encoded = slug
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `/posts/${encoded}`;
}
