import type { ReactNode } from "react";

/**
 * Article detail view-model for /berita/[slug]
 * (docs/figma-specs/article-detail-and-aduan-spec.md §A). Derived from the
 * NewsPost data in src/features/berita; copy stays verbatim from that data.
 */

/** One body segment: plain source text plus its rendered MDX content. */
export interface ArticleSegment {
  readonly text: string;
  readonly content: ReactNode;
}

export interface ArticleMedia {
  /** Placeholder label (baked into the ?text= URL); also the real photo's alt basis. */
  readonly label: string;
  /** Local photo path; when present it replaces the placeholder tile. */
  readonly image?: string;
  /** Dark stage badge, e.g. "01 / 04 · Dokumentasi". */
  readonly badge: string;
  /** Caption line below the media stage. */
  readonly caption: string;
}

/** Inline documentation figure between body segments. */
export interface ArticleFigure {
  /** 2-based photo position (01 is the hero media). */
  readonly position: number;
  /** Badge text, e.g. "02 / 04 · Dokumentasi". */
  readonly badge: string;
  /** Local photo path; when present it replaces the placeholder tile. */
  readonly image?: string;
}

export interface ArticleDetailContent {
  readonly slug: string;
  readonly title: string;
  /** One-line summary under the H1 (spec §A). */
  readonly subtitle: string;
  readonly author: string;
  /** Verbatim uploadedLabel; undefined until the official date exists. */
  readonly uploadedLabel?: string;
  /** e.g. "1 menit baca" (computed from segment word count). */
  readonly readTimeLabel: string;
  /** Main "Foto utama" block; null for posts without photos. */
  readonly heroMedia: ArticleMedia | null;
  /** Rendered body segments from the source post, in order. */
  readonly segments: readonly ArticleSegment[];
  /** Inline figures interleaved after segments. */
  readonly figures: readonly ArticleFigure[];
}
