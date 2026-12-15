import { ActionLink } from "@/components/ui/action-link";
import { buttonVariants } from "@/components/ui/button";
import { templateSuratHref } from "../data/links";

/**
 * White card with the small gold "Unduh Surat" pill (spec §3). Figma places
 * the button directly under the left-aligned sentence, not at the far right.
 * The link opens the template folder on Google Drive in a new tab.
 */
export function TemplateSuratCard() {
  return (
    <section
      aria-labelledby="template-surat-heading"
      className="flex flex-col items-start gap-4 rounded-2xl border border-border-sand bg-white px-6 py-7"
    >
      <h2
        id="template-surat-heading"
        className="text-2xl leading-8 font-bold text-ink"
      >
        Klik tombol di bawah untuk download template surat pengunduran diri
      </h2>
      <ActionLink
        href={templateSuratHref}
        className={buttonVariants({ variant: "gold", size: "sm" })}
        aria-label="Unduh Surat pengunduran diri (Google Drive, tab baru)"
      >
        Unduh Surat
      </ActionLink>
    </section>
  );
}
