"use client";

import { Minus, Plus } from "@coolicons/react";
import { useId, useState } from "react";
import { ActionLink } from "@/components/ui/action-link";
import { buttonVariants } from "@/components/ui/button";
import { WhatsappText } from "@/components/ui/whatsapp-text";
import type { FaqItem } from "@/types";
import { cn } from "@/utils/cn";
import { withWhatsappGreeting } from "@/utils/whatsapp";
import { faqRail } from "../data";

function FaqRow({
  item,
  expanded,
  onToggle,
}: {
  readonly item: FaqItem;
  readonly expanded: boolean;
  readonly onToggle: () => void;
}) {
  const buttonId = useId();
  const panelId = useId();
  const Icon = expanded ? Minus : Plus;

  return (
    <div className="rounded-10 border border-border-sand bg-white">
      <button
        type="button"
        id={buttonId}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-gold-ink focus-visible:outline-none sm:px-6"
      >
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-xs leading-5 font-medium text-body-muted">
            {item.category}
          </span>
          <span className="text-base leading-6 font-semibold text-ink sm:text-lg sm:leading-7">
            {item.question}
          </span>
        </span>
        <Icon
          size={20}
          aria-hidden="true"
          className="size-5 shrink-0 text-ink"
        />
      </button>
      <section
        id={panelId}
        aria-labelledby={buttonId}
        aria-hidden={!expanded}
        className={cn(
          "grid transition-accordion duration-300 ease-out motion-reduce:transition-none",
          expanded
            ? "visible grid-rows-1fr opacity-100"
            : "invisible grid-rows-0fr opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col items-start gap-4 px-5 pb-5 text-sm leading-6 text-body sm:px-6 sm:text-base">
            <p>
              <WhatsappText text={item.answer} />
            </p>
            {item.link ? (
              <ActionLink
                href={withWhatsappGreeting(item.link.href)}
                className={buttonVariants({
                  variant: "outline",
                  size: "md",
                  className: "px-5",
                })}
              >
                {item.link.label}
              </ActionLink>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Static FAQ (DF-01): rail + compact accordion, one answer open at a time.
 * Content comes from content/faq.mdx; renders nothing while it is empty.
 */
export function FaqSection({ items }: { readonly items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<number | null>(null);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-heading"
      className="flex flex-col gap-10 border-b border-border-sand pb-14 lg:flex-row lg:gap-12"
    >
      <div
        data-reveal-heading
        className="flex w-full flex-col gap-4 lg:w-60 lg:shrink-0"
      >
        <p className="text-xs leading-6 font-bold tracking-wide12 text-gold-ink uppercase">
          {faqRail.eyebrow}
        </p>
        <h2 id="faq-heading" className="text-3xl leading-38 font-bold text-ink">
          {faqRail.heading}
        </h2>
        <p className="text-sm leading-6 text-body-muted">{faqRail.caption}</p>
      </div>

      <ul className="flex min-w-0 flex-1 flex-col gap-3">
        {items.map((item) => (
          <li key={item.id} data-reveal-item>
            <FaqRow
              item={item}
              expanded={openId === item.id}
              onToggle={() =>
                setOpenId((current) => (current === item.id ? null : item.id))
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
