import { describe, expect, it } from "vitest";
import type { ZodType } from "zod";
import {
  type ContentFile,
  contentFiles,
  newsSlugs,
  newsSlugToFile,
  readFrontmatter,
} from "@/lib/content/read-mdx";
import {
  facultyRecordSchema,
  faqContentSchema,
  homeBeritaContentSchema,
  navigationContentSchema,
  newsPostContentSchema,
  programCardContentSchema,
  programSpotlightContentSchema,
  siteContentSchema,
} from "@/lib/content/schemas";

const schemasByFile: Readonly<Record<ContentFile, ZodType<unknown>>> = {
  site: siteContentSchema,
  navigation: navigationContentSchema,
  "faculties/fip": facultyRecordSchema,
  "faculties/fbs": facultyRecordSchema,
  "faculties/fmipa": facultyRecordSchema,
  "faculties/fish": facultyRecordSchema,
  "faculties/ft": facultyRecordSchema,
  "faculties/fpsi": facultyRecordSchema,
  "faculties/feb": facultyRecordSchema,
  "faculties/fikk": facultyRecordSchema,
  "program-unggulan/spotlight": programSpotlightContentSchema,
  "program-unggulan/explore-kipk": programCardContentSchema,
  "program-unggulan/indikasi": programCardContentSchema,
  "program-unggulan/sosialisasi-kipk": programCardContentSchema,
  "berita/explore-kipk-2026": newsPostContentSchema,
  "berita/pelatihan-divisi-kif": newsPostContentSchema,
  "berita/busamakip": newsPostContentSchema,
  "berita/verifikasi-kipk-snbp": newsPostContentSchema,
  "berita/gelar-kipk": newsPostContentSchema,
  "home/berita": homeBeritaContentSchema,
  faq: faqContentSchema,
};

describe("content files", () => {
  it("reads and validates frontmatter for every allowlisted file", () => {
    for (const file of contentFiles) {
      expect(() => readFrontmatter(file, schemasByFile[file])).not.toThrow();
    }
  });

  it("has the expected record counts", () => {
    const facultyFiles = contentFiles.filter((file) =>
      file.startsWith("faculties/"),
    );
    expect(facultyFiles).toHaveLength(8);

    const programCardFiles = contentFiles.filter(
      (file) =>
        file.startsWith("program-unggulan/") &&
        file !== "program-unggulan/spotlight",
    );
    expect(programCardFiles).toHaveLength(3);

    expect(newsSlugs).toHaveLength(5);
    for (const slug of newsSlugs) {
      expect(() =>
        readFrontmatter(newsSlugToFile(slug), newsPostContentSchema),
      ).not.toThrow();
    }

    const homeBerita = readFrontmatter("home/berita", homeBeritaContentSchema);
    expect(homeBerita.teaserSlugs).toHaveLength(4);
  });

  it("holds the 38 active FAQ rows with no draft notes, 5 of them visible", () => {
    const faq = readFrontmatter("faq", faqContentSchema);
    expect(faq.items).toHaveLength(38);
    expect(
      faq.items.filter((item) => item.visible).map((item) => item.id),
    ).toEqual([1, 2, 22, 36, 41]);
    // Inactive [PERLU DIISI HUMAS] rows stay out.
    const ids = faq.items.map((item) => item.id);
    for (const inactive of [13, 35, 39]) expect(ids).not.toContain(inactive);
    const item32 = faq.items.find((item) => item.id === 32);
    expect(item32?.answer).not.toContain("CATATAN");
    expect(faq.items.find((item) => item.id === 41)?.link?.href).toBe(
      "https://wa.me/6285175036173",
    );
  });

  it("rejects FAQ answers that still carry draft notes or duplicate ids", () => {
    const item = {
      id: 1,
      visible: true,
      category: "A",
      question: "Q",
      answer: "Jawab.",
    };
    expect(faqContentSchema.safeParse({ items: [item] }).success).toBe(true);
    expect(
      faqContentSchema.safeParse({
        items: [{ ...item, answer: "Jawab. [CATATAN HUMAS: isi]" }],
      }).success,
    ).toBe(false);
    expect(
      faqContentSchema.safeParse({ items: [item, { ...item }] }).success,
    ).toBe(false);
  });
});
