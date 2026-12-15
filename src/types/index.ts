export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly description: string;
  readonly nav: readonly NavItem[];
}

/** External link to the KIP-K Telegram bot (content/site.mdx). */
export interface TelegramBotLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteContent {
  readonly name: string;
  readonly description: string;
  /** Footer privacy notice shown on every page. */
  readonly privacyNotice: string;
  readonly telegramBot: TelegramBotLink;
}

export interface NavigationRoute {
  readonly label: string;
  readonly shortLabel?: string;
  readonly footerLabel?: string;
}

export interface HeaderLinkEntry {
  readonly kind: "link";
  readonly href: string;
  readonly label: string;
}

export interface HeaderDropdownItem {
  readonly href: string;
  readonly chip: string;
  readonly label: string;
  readonly description: string;
}

export interface HeaderDropdownEntry {
  readonly kind: "dropdown";
  readonly id: "layanan" | "organisasi";
  readonly label: string;
  readonly heading: string;
  readonly items: readonly HeaderDropdownItem[];
}

export type HeaderNavEntry = HeaderLinkEntry | HeaderDropdownEntry;

export interface NavigationContent {
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly routes: Readonly<Record<string, NavigationRoute>>;
  readonly header: readonly HeaderNavEntry[];
  readonly footer: {
    readonly menu: readonly string[];
    readonly lainnya: readonly string[];
  };
}

export interface FacultyRecord {
  readonly code: string;
  readonly name: string;
  readonly color: string;
  readonly order: number;
  readonly outline?: boolean;
  /** KIF delegation WhatsApp (wa.me) link; empty when not yet supplied. */
  readonly kifWhatsappHref?: string;
  /** Advokasi delegation WhatsApp (wa.me) link; empty when not yet supplied. */
  readonly advokasiWhatsappHref?: string;
}

export interface ProgramSpotlightContent {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly bullets: readonly {
    readonly label: string;
    readonly text: string;
  }[];
  readonly closing: string;
  readonly cta: string;
  readonly photoLabel: string;
  readonly ctaHref?: string;
}

export interface ProgramCardContent {
  readonly order: number;
  readonly title: string;
  readonly excerpt: string;
  readonly cta: string;
  readonly photoLabel: string;
  /** Local photo path; when present it replaces the placeholder tile. */
  readonly image?: string;
  readonly ctaHref?: string;
}

export interface NewsPostContent {
  readonly order: number;
  readonly slug: string;
  readonly title: string;
  readonly uploadedLabel?: string;
  /** Derived by the loader: images.length when mapped, else frontmatter photoCount. */
  readonly photoCount: number;
  /** Normalized by the loader; empty for posts still on photoCount placeholders. */
  readonly images: readonly string[];
  readonly page: number;
  readonly gallery?: {
    readonly badge?: string;
    readonly caption: string;
  };
  /** Lead paragraph, duplicated in frontmatter for cards and teasers. */
  readonly summary: string;
  /** Plain-text body segments derived by the news loader from the MDX body. */
  readonly segments: readonly string[];
}

export interface HomeBeritaContent {
  readonly title: string;
  readonly subtitle: string;
  readonly featureSlug: string;
  readonly teaserSlugs: readonly string[];
  readonly ctaLabel: string;
  readonly ctaButton: string;
  readonly ctaHref: string;
}

export interface FaqLink {
  readonly label: string;
  readonly href: string;
}

export interface FaqItem {
  /** Row ID in the source FAQ sheet. */
  readonly id: number;
  /** Shown on the site; hidden rows stay in content/faq.mdx for later. */
  readonly visible: boolean;
  readonly category: string;
  readonly question: string;
  /** May use WhatsApp-style *bold*. */
  readonly answer: string;
  readonly link?: FaqLink;
}

export interface FaqContent {
  readonly items: readonly FaqItem[];
}
