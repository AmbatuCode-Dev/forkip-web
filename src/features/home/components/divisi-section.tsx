"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { DivisiAccordion } from "@/components/ui/divisi-accordion";
import { dikelolaSection, divisions, divisiSection } from "../data";
import { useSectionReveal } from "./use-section-reveal";

/**
 * Divisi FORKIP UNJ (spec §6): 7 shared DivisiAccordion instances, each
 * collapsed on load and showing its own division photo. Only one division
 * can be open at a time; clicking the open one closes it. Plus the
 * "Dikelola oleh HAK" cream card.
 */
export function DivisiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openChip, setOpenChip] = useState<string | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="divisi" className="bg-surface-50 py-24">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 xl:px-0">
        <h2
          data-reveal-heading
          className="text-center text-4xl leading-11 font-extrabold tracking-t08 text-ink sm:text-5xl sm:leading-50"
        >
          {divisiSection.title}
        </h2>
        <p
          data-reveal-heading
          className="mx-auto mt-4 max-w-190 text-center text-sm leading-5 text-body-muted sm:text-base sm:leading-6"
        >
          {divisiSection.subtitle}
        </p>

        <div className="mt-12 flex flex-col gap-4">
          {divisions.map((division) => (
            <DivisiAccordion
              key={division.chip}
              data-reveal-item
              chip={division.chip}
              image={division.image}
              title={division.title}
              body={division.body}
              expanded={openChip === division.chip}
              onExpandedChange={(open) =>
                setOpenChip(open ? division.chip : null)
              }
            />
          ))}
        </div>

        <div
          data-reveal-item
          className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-gold-soft px-6 py-12 text-center"
        >
          <p className="text-sm font-medium tracking-wide text-body-muted uppercase">
            {dikelolaSection.eyebrow}
          </p>
          <p className="text-base leading-6 font-semibold text-ink sm:text-lg sm:leading-7">
            {dikelolaSection.title}
          </p>
          <Link
            href={dikelolaSection.ctaHref}
            className={buttonVariants({
              variant: "gold",
              size: "cta",
              className: "px-6 text-base",
            })}
          >
            {dikelolaSection.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
