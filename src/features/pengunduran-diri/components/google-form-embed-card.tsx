import { isActionableHref } from "@/utils/is-actionable-href";
import { pendataanForm } from "../data/links";

/**
 * Embedded Google Form for recording resignations (spec §4). The heading
 * row keeps the "Google Form tertanam" eyebrow and form title.
 */
export function GoogleFormEmbedCard() {
  return (
    <section
      aria-labelledby="google-form-embedded-heading"
      className="flex flex-col gap-4 rounded-2xl border border-border-sand bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <p
          id="google-form-embedded-heading"
          className="text-xs font-bold tracking-wide12 text-gold-ink uppercase"
        >
          Google Form tertanam
        </p>
        <p className="text-base font-bold text-ink">{pendataanForm.title}</p>
      </div>
      {isActionableHref(pendataanForm.embedUrl) ? (
        <iframe
          title={pendataanForm.title}
          src={pendataanForm.embedUrl}
          className="h-100 w-full border-0 sm:h-140"
          loading="lazy"
        />
      ) : null}
    </section>
  );
}
