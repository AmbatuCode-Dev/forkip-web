import { z } from "zod";

export const telegramBotLinkSchema = z.strictObject({
  label: z.string().min(1),
  href: z.string().regex(/^https:\/\/t\.me\/[A-Za-z0-9_]+$/),
});

export const siteContentSchema = z.strictObject({
  name: z.string(),
  description: z.string(),
  privacyNotice: z.string().min(1),
  telegramBot: telegramBotLinkSchema,
});

export const navigationRouteSchema = z.strictObject({
  label: z.string(),
  shortLabel: z.string().optional(),
  footerLabel: z.string().optional(),
});

const headerLinkSchema = z.strictObject({
  kind: z.literal("link"),
  href: z.string(),
  label: z.string(),
});

const headerDropdownItemSchema = z.strictObject({
  href: z.string(),
  chip: z.string(),
  label: z.string(),
  description: z.string(),
});

const headerDropdownSchema = z.strictObject({
  kind: z.literal("dropdown"),
  id: z.enum(["layanan", "organisasi"]),
  label: z.string(),
  heading: z.string(),
  items: z.array(headerDropdownItemSchema).readonly(),
});

export const headerNavEntrySchema = z.discriminatedUnion("kind", [
  headerLinkSchema,
  headerDropdownSchema,
]);

export const navigationContentSchema = z.strictObject({
  ctaLabel: z.string(),
  ctaHref: z.string(),
  routes: z.record(z.string(), navigationRouteSchema).readonly(),
  header: z.array(headerNavEntrySchema).readonly(),
  footer: z.strictObject({
    menu: z.array(z.string()).readonly(),
    lainnya: z.array(z.string()).readonly(),
  }),
});

/** A wa.me deep link with an Indonesian (62) number, or empty when unknown. */
export const whatsappHrefSchema = z
  .union([z.literal(""), z.string().regex(/^https:\/\/wa\.me\/62\d{7,13}$/)])
  .optional();

export const facultyRecordSchema = z.strictObject({
  code: z.string(),
  name: z.string(),
  color: z.string(),
  order: z.number().int(),
  outline: z.boolean().optional(),
  /** KIF delegation: /pertanyaan-pengaduan and /pengunduran-diri. */
  kifWhatsappHref: whatsappHrefSchema,
  /** Advokasi delegation: /donat-dan-hibah. */
  advokasiWhatsappHref: whatsappHrefSchema,
});

export const programSpotlightContentSchema = z.strictObject({
  title: z.string(),
  paragraphs: z.array(z.string()).readonly(),
  bullets: z
    .array(
      z.strictObject({
        label: z.string(),
        text: z.string(),
      }),
    )
    .readonly(),
  closing: z.string(),
  cta: z.string(),
  photoLabel: z.string(),
  ctaHref: z.string().optional(),
});

export const programCardContentSchema = z.strictObject({
  order: z.number().int(),
  title: z.string(),
  excerpt: z.string(),
  cta: z.string(),
  photoLabel: z.string(),
  image: z.string().optional(),
  ctaHref: z.string().optional(),
});

export const newsPostContentSchema = z
  .strictObject({
    order: z.number().int(),
    slug: z.string(),
    title: z.string(),
    uploadedLabel: z.string().optional(),
    photoCount: z.number().int().optional(),
    images: z.array(z.string()).min(1).readonly().optional(),
    page: z.number().int(),
    gallery: z
      .strictObject({
        badge: z.string().optional(),
        caption: z.string(),
      })
      .optional(),
    summary: z.string(),
  })
  .refine(
    (post) => (post.images === undefined) !== (post.photoCount === undefined),
    { message: "Exactly one of images or photoCount is required." },
  );

export const homeBeritaContentSchema = z.strictObject({
  title: z.string(),
  subtitle: z.string(),
  featureSlug: z.string(),
  teaserSlugs: z.array(z.string()).readonly(),
  ctaLabel: z.string(),
  ctaButton: z.string(),
  ctaHref: z.string(),
});

/** Draft placeholders from the FAQ sheet that must never reach the site. */
const faqDraftMarker = /\[(CATATAN HUMAS|PERLU DIISI)/;

export const faqItemSchema = z.strictObject({
  /** Row ID in the "Draf FAQ Bot WhatsApp FORKIP-K UNJ" sheet. */
  id: z.number().int().positive(),
  /** Shown on the site; the rest stay in the file for later. */
  visible: z.boolean(),
  category: z.string().min(1),
  question: z.string().min(1),
  /** May use WhatsApp-style *bold*; rendered as <strong>. */
  answer: z
    .string()
    .min(1)
    .refine((text) => !faqDraftMarker.test(text), {
      message: "FAQ answer still contains a draft note",
    }),
  /** Optional contact shown under the answer. */
  link: z
    .strictObject({
      label: z.string().min(1),
      href: z.string().regex(/^https:\/\/wa\.me\/62\d{7,13}$/),
    })
    .optional(),
});

export const faqContentSchema = z.strictObject({
  items: z
    .array(faqItemSchema)
    .refine(
      (items) => new Set(items.map((item) => item.id)).size === items.length,
      { message: "FAQ ids must be unique" },
    ),
});
