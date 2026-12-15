import Image from "next/image";
import { NewsMediaPlaceholder } from "@/components/berita/news-media-placeholder";
import { ActionLink } from "@/components/ui/action-link";
import { buttonVariants } from "@/components/ui/button";
import { photoAlt } from "@/components/ui/placehold-image";
import type { ProgramKerjaItem } from "../types";

/**
 * Program card (Figma frame 224:1467): photo tile (real image when set,
 * else the gradient placeholder), gold tag
 * pill, title, optional body, then "Arsip Kegiatan" (gold) and/or
 * "Laporan Program Kerja" (outline) actions. Missing links render
 * the "Belum tersedia" state.
 */
export function ProgramKerjaCard({
  item,
}: {
  readonly item: ProgramKerjaItem;
}) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border-sand bg-white p-6">
      {item.image ? (
        <div className="relative h-47 w-full overflow-hidden rounded-2xl">
          <Image
            src={item.image}
            alt={photoAlt(item.photoLabel)}
            fill
            sizes="(min-width: 1024px) 368px, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <NewsMediaPlaceholder
          label={item.photoLabel}
          variant={item.photoVariant}
          width={560}
          height={188}
          className="h-47"
        />
      )}
      <span className="inline-flex w-fit items-center rounded-full bg-gold-soft px-3 py-1.5 text-xs font-bold text-gold-ink">
        Program Kerja
      </span>
      <h3 className="text-xl leading-7 font-bold text-ink">{item.title}</h3>
      {item.body ? (
        <p className="text-sm leading-6 text-body">{item.body}</p>
      ) : null}
      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        {item.hasArchive ? (
          <ActionLink
            href={item.archiveHref}
            className={buttonVariants({
              variant: "gold",
              size: "md",
              className: "px-5",
            })}
          >
            Arsip Kegiatan
          </ActionLink>
        ) : null}
        <ActionLink
          href={item.reportHref}
          className={buttonVariants({
            variant: "outline",
            size: "md",
            className: "px-5",
          })}
        >
          Laporan Program Kerja
        </ActionLink>
      </div>
    </article>
  );
}
