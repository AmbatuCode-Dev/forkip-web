import { ArrowRight } from "@coolicons/react";
import { ActionLink, UNAVAILABLE_LABEL } from "@/components/ui/action-link";
import { cn } from "@/utils/cn";

export interface FacultyContactItem {
  readonly code: string;
  /** Faculty tile color, applied as an inline style (not a Tailwind token). */
  readonly color: string;
  /** FIKK renders as a white tile with a teal outline and dark text. */
  readonly outline?: boolean;
  /** WhatsApp link for this faculty's delegate; empty renders "Belum tersedia". */
  readonly href?: string;
}

export interface FacultyContactGridProps {
  readonly items: readonly FacultyContactItem[];
  /** Intro line above the grid, e.g. "Pilih delegasi fakultas Anda…". */
  readonly label: string;
}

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
 * Shared 4×2 grid of faculty WhatsApp contact tiles (missing-pages spec,
 * frames 224:1120 / 224:1216). Data-driven: colors and hrefs arrive via
 * props; a tile without a link keeps its code and reads "Belum tersedia".
 */
export function FacultyContactGrid({ items, label }: FacultyContactGridProps) {
  return (
    <section aria-label={label} className="flex flex-col gap-4">
      <h2 className="text-sm font-normal text-body">{label}</h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((faculty) => (
          <li key={faculty.code}>
            <ActionLink
              href={faculty.href}
              className={cn(
                "flex h-18.5 items-center justify-between gap-2 rounded-10 px-5 py-3 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                faculty.outline
                  ? "border border-teal bg-white text-ink"
                  : "border border-transparent text-white",
              )}
              style={
                faculty.outline ? undefined : { backgroundColor: faculty.color }
              }
              aria-label={`Hubungi delegasi ${faculty.code} via WhatsApp`}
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
