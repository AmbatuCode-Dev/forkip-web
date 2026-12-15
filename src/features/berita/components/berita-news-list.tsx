import type { NewsPost } from "../types";
import { BeritaNewsCard } from "./berita-news-card";
import { BeritaPagination } from "./berita-pagination";

export interface BeritaNewsListProps {
  readonly page: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly posts: readonly NewsPost[];
}

/**
 * Paginated news list (spec §2-§3): cards grid + pagination bar wired to
 * ?halaman=N links. Below lg the app-level container gutter (px-4 /
 * sm:px-6) applies to the whole list. From lg up, the -mx-6 offset cancels
 * that padding so the cards span the Figma 1200px content column; at xl
 * the container padding drops to 0, so the offset is reset with xl:mx-0.
 */
export function BeritaNewsList({
  page,
  totalPages,
  totalItems,
  posts,
}: BeritaNewsListProps) {
  return (
    <section
      aria-labelledby="berita-list-heading"
      className="flex flex-col gap-10 lg:-mx-6 xl:mx-0"
    >
      <h2 id="berita-list-heading" className="sr-only">
        Daftar berita
      </h2>
      <div className="flex flex-col gap-12">
        {posts.map((post) => (
          <BeritaNewsCard key={post.slug} post={post} />
        ))}
      </div>
      <BeritaPagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
      />
    </section>
  );
}
