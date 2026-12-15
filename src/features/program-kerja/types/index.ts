export interface PageHeroContent {
  readonly breadcrumbLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface ProgramKerjaItem {
  readonly title: string;
  /** Label for NewsMediaPlaceholder (it renders "Foto {label}"). */
  readonly photoLabel: string;
  /** Real photo under /public; absent keeps the placeholder tile. */
  readonly image?: string;
  readonly photoVariant?: 1 | 2 | 3;
  readonly body?: string;
  /** Cards 4–5 only carry the "Laporan Program Kerja" button (spec). */
  readonly hasArchive: boolean;
  /** "Arsip Kegiatan" document; empty renders "Belum tersedia". */
  readonly archiveHref?: string;
  /** Report document; empty renders "Belum tersedia". */
  readonly reportHref?: string;
}
