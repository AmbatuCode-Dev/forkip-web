import { renderMdxBody } from "@/lib/content/render-mdx";
import type { NewsPostContent } from "@/types";
import type {
  ArticleDetailContent,
  ArticleFigure,
  ArticleMedia,
} from "../types";

/** Author shown in the detail meta row (spec §A). */
export const ARTICLE_AUTHOR = "Humas Forkip UNJ";

/** ~200 words per minute, minimum 1 (spec §A meta row read time). */
function estimateReadMinutes(segments: readonly string[]): number {
  const words = segments.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function firstSentence(paragraph: string): string {
  const end = paragraph.indexOf(". ");
  const sentence = end === -1 ? paragraph : paragraph.slice(0, end + 1);
  return sentence.trim();
}

/** One-line summary under the H1: the first sentence of the lead summary. */
function subtitleFor(post: NewsPostContent): string {
  return firstSentence(post.summary);
}

function heroMediaFor(post: NewsPostContent): ArticleMedia | null {
  if (post.photoCount <= 0) {
    return null;
  }
  const total = String(post.photoCount).padStart(2, "0");
  const image = post.images[0];
  return {
    label: "Foto utama",
    ...(image ? { image } : {}),
    badge: post.gallery?.badge ?? `01 / ${total} · Foto`,
    caption: post.gallery?.caption ?? post.title,
  };
}

/** Photo 01 is the hero media; photos 02…N become inline body figures. */
function figuresFor(post: NewsPostContent): readonly ArticleFigure[] {
  if (post.photoCount <= 1) {
    return [];
  }
  const total = String(post.photoCount).padStart(2, "0");
  const suffix = post.gallery?.badge?.split("·")[1]?.trim() ?? "Foto";
  return Array.from({ length: post.photoCount - 1 }, (_, index) => {
    const position = index + 2;
    const image = post.images[position - 1];
    return {
      position,
      badge: `${String(position).padStart(2, "0")} / ${total} · ${suffix}`,
      ...(image ? { image } : {}),
    };
  });
}

/** Maps a verbatim NewsPostContent onto the §A detail view-model. */
export async function toArticleDetailContent(
  post: NewsPostContent,
): Promise<ArticleDetailContent> {
  const segments = await Promise.all(
    post.segments.map(async (text) => ({
      text,
      content: await renderMdxBody(text),
    })),
  );
  return {
    slug: post.slug,
    title: post.title,
    subtitle: subtitleFor(post),
    author: ARTICLE_AUTHOR,
    uploadedLabel: post.uploadedLabel,
    readTimeLabel: `${estimateReadMinutes(post.segments)} menit baca`,
    heroMedia: heroMediaFor(post),
    segments,
    figures: figuresFor(post),
  };
}
