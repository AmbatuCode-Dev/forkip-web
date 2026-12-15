export type AlurStepIconId =
  | "person"
  | "download"
  | "printer"
  | "form"
  | "document"
  | "upload"
  | "chat"
  | "building";

export interface AlurStep {
  readonly step: number;
  readonly title: string;
  readonly icon: AlurStepIconId;
}

export interface FacultyContact {
  readonly code: string;
  /** Faculty tile color from docs/design-style.md (faculty tile palette). */
  readonly color: string;
  /** KIF delegate WhatsApp link (with greeting); empty when unknown. */
  readonly href?: string;
  /** FIKK is an outlined white tile in the reference; the rest are filled. */
  readonly variant?: "filled" | "outline";
}
