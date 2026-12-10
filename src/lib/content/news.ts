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

/** Frontmatter shape before the loader derives body segments. */
type NewsPostFrontmatter = Omit<NewsPostContent, "segments">;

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
  return { ...data, segments: splitBodySegments(body) };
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
