import type { Metadata } from "next";
import {
  BeritaHero,
  BeritaNewsSection,
  beritaHero,
  getBeritaPosts,
} from "@/features/berita";

export async function generateMetadata(): Promise<Metadata> {
  return { title: beritaHero.title, description: beritaHero.description };
}

/** /berita — first page of the news list; later pages: /berita/halaman/N. */
export default async function BeritaPage() {
  const posts = await getBeritaPosts();

  return (
    <>
      <BeritaHero />
      <div className="mx-auto w-full max-w-300 px-4 pt-12 pb-20 sm:px-6 xl:px-0">
        <BeritaNewsSection page={1} posts={posts} />
      </div>
    </>
  );
}
