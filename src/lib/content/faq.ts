import "server-only";

import type { FaqContent, FaqItem } from "@/types";
import { readFrontmatter } from "./read-mdx";
import { faqContentSchema } from "./schemas";

/**
 * Visible FAQ entries in sheet order. The file holds every active sheet row;
 * only those marked `visible` are shown.
 */
export async function getFaq(): Promise<readonly FaqItem[]> {
  return readFrontmatter<FaqContent>("faq", faqContentSchema).items.filter(
    (item) => item.visible,
  );
}
