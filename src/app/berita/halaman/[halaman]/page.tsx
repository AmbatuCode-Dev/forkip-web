import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BeritaHero,
  BeritaNewsSection,
  beritaHero,
  beritaPageStaticParams,
  getBeritaPosts,
  parseBeritaPage,
} from "@/features/berita";

/** Only the generated page numbers exist in the static export. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return beritaPageStaticParams(await getBeritaPosts());
}

export async function generateMetadata({
  params,
}: PageProps<"/berita/halaman/[halaman]">): Promise<Metadata> {
  const { halaman } = await params;
  return {
    title: `${beritaHero.title} — Halaman ${halaman}`,
    description: beritaHero.description,
  };
}

/** /berita/halaman/N — page N (≥ 2) of the news list. */
export default async function BeritaHalamanPage({
  params,
}: PageProps<"/berita/halaman/[halaman]">) {
  const [{ halaman }, posts] = await Promise.all([params, getBeritaPosts()]);
  const page = parseBeritaPage(halaman, posts);
  if (page === null) {
    notFound();
  }

  return (
    <>
      <BeritaHero />
      <div className="mx-auto w-full max-w-300 px-4 pt-12 pb-20 sm:px-6 xl:px-0">
        <BeritaNewsSection page={page} posts={posts} />
      </div>
    </>
  );
}
