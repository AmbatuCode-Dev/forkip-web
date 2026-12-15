import type { NewsPostContent } from "@/types";

/** Posts belonging to the requested page of the /berita list. */
export function getNewsPage(
  posts: readonly NewsPostContent[],
  page: number,
): readonly NewsPostContent[] {
  return posts.filter((post) => post.page === page);
}

/** Highest page number across posts; pages are explicit in the content. */
export function totalNewsPages(posts: readonly NewsPostContent[]): number {
  return Math.max(1, ...posts.map((post) => post.page));
}

/**
 * Path-based pagination for the static export: page 1 lives at /berita,
 * later pages at /berita/halaman/N.
 */
export function beritaPageHref(page: number): string {
  return page <= 1 ? "/berita" : `/berita/halaman/${page}`;
}

/** Static params for /berita/halaman/[halaman]: every page after the first. */
export function beritaPageStaticParams(
  posts: readonly NewsPostContent[],
): { halaman: string }[] {
  const total = totalNewsPages(posts);
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => ({
    halaman: String(index + 2),
  }));
}

/**
 * Parses the [halaman] route segment. Only canonical page numbers after the
 * first resolve ("2", not "02" or "1"); anything else is not a page.
 */
export function parseBeritaPage(
  raw: string,
  posts: readonly NewsPostContent[],
): number | null {
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const page = Number(raw);
  return page >= 2 && page <= totalNewsPages(posts) ? page : null;
}
