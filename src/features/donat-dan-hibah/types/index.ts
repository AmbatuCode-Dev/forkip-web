export interface PageHeroContent {
  readonly breadcrumbLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface FacultyContact {
  readonly code: string;
  /** Faculty tile color from docs/figma-specs/missing-pages-spec.md. */
  readonly color: string;
  /** FIKK is an outlined white tile in the reference; the rest are filled. */
  readonly outline?: boolean;
  /** Advokasi delegate WhatsApp link (with greeting); empty when unknown. */
  readonly href?: string;
}

export interface TransparansiHibah {
  readonly title: string;
  readonly note: string;
  readonly actionLabel: string;
  /** Restricted allocation document; empty renders "Belum tersedia". */
  readonly actionHref: string;
}
