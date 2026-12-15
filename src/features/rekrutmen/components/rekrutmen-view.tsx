"use client";

import { ArrowRight } from "@coolicons/react";
import Link from "next/link";
import { useRef } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ActionLink } from "@/components/ui/action-link";
import { buttonVariants } from "@/components/ui/button";
import { useSectionReveal } from "@/features/home";
import { cn } from "@/utils/cn";
import { isActionableHref } from "@/utils/is-actionable-href";
import {
  divisiInfo,
  googleFormEmbed,
  narahubungContact,
  recruitmentStatus,
  rekrutmenHero,
} from "../data";

const STATUS_PILL_CLASS =
  "inline-flex items-center rounded-full bg-destructive/10 px-4 py-1.5 text-xs font-bold tracking-wide text-destructive";

/**
 * /rekrutmen (Figma frame 224:1683): hero with the "SUDAH DITUTUP" status
 * pill, divisi info card, closed Google Form placeholder and the open
 * recruitment contact button.
 *
 * PageHero has no slot beside its H1 and shared components stay untouched,
 * so on xl the pill is overlaid on the H1 row (64px hero padding + ~19px
 * breadcrumb + 12px gap + half of the 60px title line − half pill height).
 * Below xl the title wraps, so the pill renders in flow atop the content.
 */
export function RekrutmenView() {
  const contentRef = useRef<HTMLDivElement>(null);
  useSectionReveal(contentRef);

  return (
    <>
      <div className="relative">
        <PageHero
          breadcrumb={{ label: rekrutmenHero.breadcrumbLabel, href: "/" }}
          title={rekrutmenHero.title}
          subtitle={rekrutmenHero.description}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden xl:block">
          <div
            className="mx-auto flex w-full max-w-300 justify-end"
            style={{ paddingTop: "6.875rem" }}
          >
            <span className={STATUS_PILL_CLASS}>{recruitmentStatus.label}</span>
          </div>
        </div>
      </div>

      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-300 flex-col gap-10 px-4 pt-18 pb-24 sm:px-4 xl:px-0"
      >
        <span className={cn(STATUS_PILL_CLASS, "w-fit xl:hidden")}>
          {recruitmentStatus.label}
        </span>

        {/* Divisi info card */}
        <section
          aria-label="Info divisi"
          data-reveal-item
          className="flex flex-col gap-3 rounded-2xl border border-border-sand bg-white px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <p className="text-base leading-6 text-body">{divisiInfo.text}</p>
          <Link
            href={divisiInfo.href}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gold-ink transition-colors hover:text-gold-deep focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {divisiInfo.linkLabel}
            <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
          </Link>
        </section>

        {/* Google Form embed — recruitment is closed */}
        <section
          aria-label={googleFormEmbed.title}
          className="flex flex-col gap-4 rounded-2xl border border-border-sand bg-white p-6"
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-xs font-semibold tracking-wide12 text-body-muted">
              {googleFormEmbed.label}
            </p>
            <h2 className="text-base font-semibold text-ink">
              {googleFormEmbed.title}
            </h2>
          </div>
          {isActionableHref(googleFormEmbed.embedUrl) ? (
            <iframe
              title={googleFormEmbed.title}
              src={googleFormEmbed.embedUrl}
              className="h-100 w-full border-0 sm:h-140"
              loading="lazy"
            />
          ) : null}
        </section>

        {/* Contact CTA */}
        <div className="flex justify-center">
          <ActionLink
            href={narahubungContact.href}
            className={buttonVariants({ variant: "outline", size: "cta" })}
          >
            {narahubungContact.label}
          </ActionLink>
        </div>
      </div>
    </>
  );
}
