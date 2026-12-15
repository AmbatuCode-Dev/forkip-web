import type { NewsPostContent } from "@/types";
import { getNewsPage, totalNewsPages } from "../data/news-posts";
import { BeritaNewsList } from "./berita-news-list";

/**
 * One page of the /berita list. The page number comes from the route
 * (/berita is page 1, /berita/halaman/N the rest), so every page prerenders
 * as static HTML.
 */
export function BeritaNewsSection({
  page,
  posts,
}: {
  readonly page: number;
  readonly posts: readonly NewsPostContent[];
}) {
  return (
    <BeritaNewsList
      page={page}
      totalPages={totalNewsPages(posts)}
      totalItems={posts.length}
      posts={getNewsPage(posts, page)}
    />
  );
}
