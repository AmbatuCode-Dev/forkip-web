import "server-only";

import { getFaculties } from "@/lib/content/faculties";
import { withWhatsappGreeting } from "@/utils/whatsapp";
import type { FacultyContact } from "../types";

/** Faculty contact tiles for the KIF delegation grid, in content order. */
export async function getPengunduranDiriFaculties(): Promise<
  readonly FacultyContact[]
> {
  const faculties = await getFaculties();
  return faculties.map((faculty) => ({
    code: faculty.code,
    color: faculty.color,
    href: withWhatsappGreeting(faculty.kifWhatsappHref),
    variant: faculty.outline ? "outline" : "filled",
  }));
}
