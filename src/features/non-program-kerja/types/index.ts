export interface PageHeroContent {
  readonly breadcrumbLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface NonProgramItem {
  readonly title: string;
  /** Label for NewsMediaPlaceholder (it renders "Foto {label}"). */
  readonly photoLabel: string;
  readonly photoVariant?: 1 | 2 | 3;
  readonly body?: string;
  /** "Arsip Kegiatan" document; empty renders "Belum tersedia". */
  readonly archiveHref?: string;
  /** Report document; empty renders "Belum tersedia". */
  readonly reportHref?: string;
}
