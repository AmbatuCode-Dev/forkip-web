import "server-only";

import type { NewsPostContent } from "@/types";
import {
  type ContentFile,
  isNewsSlug,
  newsSlugs,
  newsSlugToFile,
  readFrontmatterAndBody,
} from "./read-mdx";
import { newsPostContentSchema } from "./schemas";

const newsFiles = newsSlugs.map((slug) => newsSlugToFile(slug));

/** Frontmatter shape before the loader derives segments and normalizes images. */
type NewsPostFrontmatter = Omit<
  NewsPostContent,
  "segments" | "images" | "photoCount"
> & {
  readonly photoCount?: number;
  readonly images?: readonly string[];
};

/** Splits an MDX body source into plain-text segments on blank lines. */
function splitBodySegments(body: string): readonly string[] {
  return body
    .split(/\n\s*\n/)
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);
}

function toNewsPost(file: ContentFile): NewsPostContent {
  const { data, body } = readFrontmatterAndBody<NewsPostFrontmatter>(
    file,
    newsPostContentSchema,
  );
  const images = data.images ?? [];
  return {
    ...data,
    images,
    photoCount: data.images ? data.images.length : (data.photoCount ?? 0),
    segments: splitBodySegments(body),
  };
}

export async function getNewsPosts(): Promise<readonly NewsPostContent[]> {
  return newsFiles.map(toNewsPost).sort((a, b) => a.order - b.order);
}

export async function getNewsPost(
  slug: string,
): Promise<NewsPostContent | undefined> {
  if (!isNewsSlug(slug)) return undefined;
  return toNewsPost(newsSlugToFile(slug));
}
