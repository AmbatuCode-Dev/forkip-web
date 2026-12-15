import Link from "next/link";
import { beritaPageHref } from "../data/news-posts";

export interface BeritaPaginationProps {
  readonly page: number;
  readonly totalPages: number;
  readonly totalItems: number;
}

const CONTROL =
  "inline-flex h-10 items-center gap-2 rounded-full border border-border-sand bg-white px-4 text-sm font-semibold text-body";

/**
 * Figma pagination bar: "ARSIP LIPUTAN & KEGIATAN" eyebrow + page/total
 * summary on the left; ‹ Sebelumnya, numbered quick-switcher circles with
 * the gold current page, Berikutnya › on the right. Links follow the static
 * path contract: /berita for page 1, /berita/halaman/N after that.
 */
export function BeritaPagination({
  page,
  totalPages,
  totalItems,
}: BeritaPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav
      aria-label="Navigasi halaman berita"
      className="flex flex-wrap items-center justify-between gap-4 pt-8"
    >
      <div className="flex flex-col gap-2.5">
        <p className="text-xs font-bold text-ink uppercase">
          ARSIP LIPUTAN & KEGIATAN
        </p>
        <p className="text-sm font-medium text-body">
          <span className="sr-only">
            Halaman {page} dari {totalPages} -{" "}
          </span>
          <span>
            Halaman {page} dari {totalPages}
          </span>{" "}
          — Total {totalItems} berita dipublikasikan
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {prevDisabled ? (
          <span
            aria-disabled="true"
            className={`${CONTROL} pointer-events-none opacity-50`}
          >
            <span aria-hidden="true">‹</span> Sebelumnya
          </span>
        ) : (
          <Link
            href={beritaPageHref(page - 1)}
            aria-label="Halaman sebelumnya"
            className={CONTROL}
          >
            <span aria-hidden="true">‹</span> Sebelumnya
          </Link>
        )}
        <div className="flex items-center gap-1 rounded-xl p-1">
          {pages.map((number) =>
            number === page ? (
              <span
                key={number}
                aria-current="page"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-sm font-semibold text-ink"
              >
                {number}
              </span>
            ) : (
              <Link
                key={number}
                href={beritaPageHref(number)}
                aria-label={`Halaman ${number}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-sand bg-white text-sm font-medium text-body hover:bg-gold-soft"
              >
                {number}
              </Link>
            ),
          )}
        </div>
        {nextDisabled ? (
          <span
            aria-disabled="true"
            className={`${CONTROL} pointer-events-none opacity-50`}
          >
            Berikutnya <span aria-hidden="true">›</span>
          </span>
        ) : (
          <Link
            href={beritaPageHref(page + 1)}
            aria-label="Halaman berikutnya"
            className={CONTROL}
          >
            Berikutnya <span aria-hidden="true">›</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
