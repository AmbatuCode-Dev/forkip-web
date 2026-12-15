import { ArrowRight } from "@coolicons/react";
import { ActionLink, UNAVAILABLE_LABEL } from "@/components/ui/action-link";
import { cn } from "@/utils/cn";
import type { FacultyContact } from "../types";

function TileBody({ code, caption }: { code: string; caption: string }) {
  return (
    <>
      <span className="flex flex-col gap-1 text-left">
        <span className="text-xl font-bold">{code}</span>
        <span className="text-xs font-normal">{caption}</span>
      </span>
      <ArrowRight
        size={18}
        aria-hidden="true"
        className="shrink-0 font-medium"
      />
    </>
  );
}

/**
 * 4×2 grid of faculty WhatsApp contact tiles (spec §5). Colors come from the
 * faculty content DTOs; white text; hrefs come from the faculty content
 * (kifWhatsappHref). A tile without a link reads "Belum tersedia".
 */
export function FakultasKontakGrid({
  faculties,
}: {
  readonly faculties: readonly FacultyContact[];
}) {
  return (
    <section
      aria-labelledby="fakultas-kontak-heading"
      className="flex flex-col gap-4"
    >
      <h2
        id="fakultas-kontak-heading"
        className="text-sm font-normal text-body"
      >
        Klik tombol di bawah untuk menghubungi delegasi KIF Fakultas:
      </h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {faculties.map((faculty) => (
          <li key={faculty.code}>
            <ActionLink
              href={faculty.href}
              className={cn(
                "flex h-18.5 items-center justify-between gap-2 rounded-10 px-5 py-3 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                faculty.variant === "outline"
                  ? "border border-teal bg-white text-ink"
                  : "border border-transparent text-white",
              )}
              style={
                faculty.variant === "outline"
                  ? undefined
                  : { backgroundColor: faculty.color }
              }
              aria-label={`Hubungi delegasi KIF ${faculty.code} via WhatsApp`}
              disabledContent={
                <TileBody code={faculty.code} caption={UNAVAILABLE_LABEL} />
              }
            >
              <TileBody code={faculty.code} caption="Hubungi via WhatsApp" />
            </ActionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
