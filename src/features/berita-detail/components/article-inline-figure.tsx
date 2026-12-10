import Image from "next/image";
import { NewsMediaPlaceholder } from "@/components/berita/news-media-placeholder";
import { photoAlt } from "@/components/ui/placehold-image";
import type { ArticleFigure } from "../types";

/**
 * Inline documentation figure between body paragraphs (spec §A): a media
 * tile with a dark badge caption ("02 / 04 · Dokumentasi"). Real photos
 * render via next/image in the placeholder's box; the label is baked into
 * the placehold.co ?text= URL and exposed via alt in both cases.
 */
export function ArticleInlineFigure({
  figure,
}: {
  readonly figure: ArticleFigure;
}) {
  return (
    <figure
      className="flex flex-col gap-3"
      data-testid={`article-figure-${figure.position}`}
    >
      <div className="relative">
        {figure.image ? (
          <div className="relative h-56 w-full overflow-hidden rounded-2xl sm:h-75">
            <Image
              src={figure.image}
              alt={photoAlt("Dokumentasi")}
              fill
              sizes="(min-width: 1024px) 720px, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <NewsMediaPlaceholder
            label="Dokumentasi"
            variant={((figure.position % 3) + 1) as 1 | 2 | 3}
            width={640}
            height={300}
            className="h-56 w-full rounded-2xl sm:h-75"
          />
        )}
        <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-slate px-3 py-1.5 text-sm text-white shadow-xs">
          {figure.badge}
        </span>
      </div>
    </figure>
  );
}
