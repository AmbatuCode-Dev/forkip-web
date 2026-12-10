import "server-only";

import type { NewsPostContent } from "@/types";
import {
  type ContentFile,
  isNewsSlug,
  newsSlugs,
  newsSlugToFile,
  readFrontmatter,
} from "./read-mdx";
import { newsPostContentSchema } from "./schemas";

const newsFiles = newsSlugs.map((slug) => newsSlugToFile(slug));

/** Frontmatter shape before the loader normalizes images/photoCount. */
type NewsPostFrontmatter = Omit<NewsPostContent, "images" | "photoCount"> & {
  readonly photoCount?: number;
  readonly images?: readonly string[];
};

function toNewsPost(file: ContentFile): NewsPostContent {
  const raw = readFrontmatter<NewsPostFrontmatter>(file, newsPostContentSchema);
  const images = raw.images ?? [];
  return {
    ...raw,
    images,
    photoCount: raw.images ? raw.images.length : (raw.photoCount ?? 0),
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
