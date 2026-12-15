export interface PageHeroContent {
  readonly breadcrumbLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface RecruitmentStatus {
  readonly label: string;
}

export interface DivisiInfo {
  readonly text: string;
  readonly linkLabel: string;
  readonly href: string;
}

export interface GoogleFormEmbed {
  readonly label: string;
  readonly title: string;
  /** `viewform?embedded=true` URL for the iframe; empty shows the title only. */
  readonly embedUrl: string;
}

export interface ContactLink {
  readonly label: string;
  readonly href: string;
}
