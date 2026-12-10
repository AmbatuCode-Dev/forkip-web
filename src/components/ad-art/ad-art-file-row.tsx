"use client";

import { ChevronDownSmall } from "@coolicons/react";
import { useId, useState } from "react";
import {
  adArtBadge,
  adArtFileName,
  adArtPreviewTitle,
  adArtPreviewUrl,
  adArtViewUrl,
} from "@/lib/ad-art";
import { cn } from "@/utils/cn";

/**
 * AD/ART document row shared by /program-kerja and /non-program-kerja:
 * red PDF badge + filename as a disclosure button. Pressing it
 * lazy-mounts the Google Drive preview inline (and unmounts it on a
 * second press), with a fallback link to open the file in Drive.
 * Placed outside src/components/ui/ because it owns AD/ART-specific
 * state and data instead of being a stateless primitive.
 */
export function AdArtFileRow() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <section
      aria-label="Dokumen AD/ART"
      className="rounded-14 border border-border-sand bg-white"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((value) => !value)}
        className={cn(
          "group flex w-full cursor-pointer items-center gap-4 px-6 py-4 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          isOpen ? "rounded-t-14" : "rounded-14",
        )}
      >
        <span className="inline-flex shrink-0 items-center rounded-md bg-destructive/10 px-2.5 py-1 text-xs font-bold tracking-wide text-destructive">
          {adArtBadge}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink underline decoration-border-sand underline-offset-4 transition-colors group-hover:text-gold-ink">
          {adArtFileName}
        </span>
        <ChevronDownSmall
          size={20}
          aria-hidden="true"
          className={cn(
            "shrink-0 transition-transform duration-200 motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen ? (
        <div
          id={panelId}
          className="flex flex-col items-start gap-4 border-t border-border-sand px-6 pt-4 pb-6"
        >
          <iframe
            title={adArtPreviewTitle}
            src={adArtPreviewUrl}
            className="h-120 w-full border-0 sm:h-160"
            loading="lazy"
          />
          <a
            href={adArtViewUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm font-semibold text-ink underline decoration-border-sand underline-offset-4 transition-colors hover:text-gold-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Buka di Google Drive
          </a>
        </div>
      ) : null}
    </section>
  );
}
