import { describe, expect, it } from "vitest";
import {
  articleStaticParams,
  getArticleDetail,
} from "@/features/berita-detail";

describe("getArticleDetail", () => {
  it("maps every supplied slug to detail content with verbatim copy", async () => {
    const slugs = (await articleStaticParams()).map((param) => param.slug);
    expect(slugs).toEqual([
      "explore-kipk-2026",
      "pelatihan-divisi-kif",
      "busamakip",
      "verifikasi-kipk-snbp",
      "gelar-kipk",
    ]);

    const explore = await getArticleDetail("explore-kipk-2026");
    expect(explore?.title).toBe("Explore KIPK 2026");
    expect(explore?.uploadedLabel).toBe("18 Februari 2026");
    expect(explore?.author).toBe("Humas Forkip UNJ");
    expect(explore?.readTimeLabel).toMatch(/^\d+ menit baca$/);
    expect(explore?.subtitle).toBe(explore?.segments[0].text);
    expect(explore?.segments[0].text).toContain(
      "Pada 12 Februari 2026, FORKIP UNJ menyelenggarakan Explore KIPK 2026",
    );
    expect(explore?.segments[0].content).toBeDefined();
    expect(explore?.heroMedia).not.toBeNull();
    expect(explore?.heroMedia?.label).toBe("Foto utama");
    expect(explore?.heroMedia?.image).toBe(
      "/images/Sosialisasi KIPK/explore-kipk-01.webp",
    );
    expect(explore?.heroMedia?.badge).toBe("01 / 04 · Foto");
    expect(explore?.heroMedia?.caption).toBe(
      "Dokumentasi sosialisasi Explore KIPK 2026.",
    );
    expect(explore?.figures).toHaveLength(3);
    expect(explore?.figures.map((figure) => figure.image)).toEqual([
      "/images/Sosialisasi KIPK/explore-kipk-02.webp",
      "/images/Sosialisasi KIPK/explore-kipk-03.webp",
      "/images/Sosialisasi KIPK/explore-kipk-04.webp",
    ]);
  });

  it("derives one inline figure per additional photo, with no gallery badge", async () => {
    const pelatihan = await getArticleDetail("pelatihan-divisi-kif");
    expect(pelatihan?.uploadedLabel).toBe("22 Februari 2026");
    expect(pelatihan?.heroMedia?.image).toBeUndefined();
    expect(pelatihan?.heroMedia?.badge).toBe("01 / 04 · Foto");
    expect(pelatihan?.heroMedia?.caption).toBe(
      "Dokumentasi Pelatihan Divisi KIF 2026.",
    );
    expect(pelatihan?.figures.map((figure) => figure.badge)).toEqual([
      "02 / 04 · Foto",
      "03 / 04 · Foto",
      "04 / 04 · Foto",
    ]);
    expect(pelatihan?.figures.map((figure) => figure.image)).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
  });

  it("omits the upload date until the official date exists", async () => {
    for (const slug of ["busamakip", "gelar-kipk"]) {
      const article = await getArticleDetail(slug);
      expect(article?.uploadedLabel).toBeUndefined();
      expect(JSON.stringify(article)).not.toContain("Menyusul");
    }

    const busamakip = await getArticleDetail("busamakip");
    expect(busamakip?.heroMedia?.badge).toBe("01 / 03 · Foto");
    expect(busamakip?.heroMedia?.image).toBe(
      "/images/BUSAMAKIP/busamakip-01.webp",
    );
    expect(busamakip?.heroMedia?.caption).toBe(
      "Dokumentasi buka puasa bersama mahasiswa KIP Kuliah UNJ.",
    );
    expect(busamakip?.figures).toHaveLength(2);
    expect(busamakip?.figures.map((figure) => figure.image)).toEqual([
      "/images/BUSAMAKIP/busamakip-02.webp",
      "/images/BUSAMAKIP/busamakip-03.webp",
    ]);
    expect(busamakip?.segments[0].text).toContain(
      "Pada 5 Maret 2026, FORKIP UNJ menggelar BUSAMAKIP",
    );

    const gelar = await getArticleDetail("gelar-kipk");
    expect(gelar?.heroMedia?.badge).toBe("01 / 05 · Foto");
    expect(gelar?.heroMedia?.image).toBe(
      "/images/Gelar KIPK/gelar-kipk-01.webp",
    );
    expect(gelar?.heroMedia?.caption).toBe("Dokumentasi Gelar KIPK 2026.");
    expect(gelar?.figures).toHaveLength(4);
    expect(gelar?.figures.map((figure) => figure.image)).toEqual([
      "/images/Gelar KIPK/gelar-kipk-02.webp",
      "/images/Gelar KIPK/gelar-kipk-03.webp",
      "/images/Gelar KIPK/gelar-kipk-04.webp",
      "/images/Gelar KIPK/gelar-kipk-05.webp",
    ]);
    expect(gelar?.segments[0].text).toContain(
      "Pada 4 April 2026, FORKIP UNJ menyelenggarakan Gelar KIPK",
    );
  });

  it("uses the supplied April date and six-photo gallery for SNBP", async () => {
    const snbp = await getArticleDetail("verifikasi-kipk-snbp");
    expect(snbp?.uploadedLabel).toBe("8 April 2026");
    expect(snbp?.heroMedia?.badge).toBe("01 / 06 · Foto");
    expect(snbp?.heroMedia?.image).toBe(
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-01.webp",
    );
    expect(snbp?.heroMedia?.caption).toBe(
      "Dokumentasi verifikasi berkas KIP Kuliah jalur SNBP 2026.",
    );
    expect(snbp?.figures).toHaveLength(5);
    expect(snbp?.figures.map((figure) => figure.image)).toEqual([
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-02.webp",
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-03.webp",
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-04.webp",
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-05.webp",
      "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-06.webp",
    ]);
    expect(snbp?.segments[0].text).toContain("6–10 April 2026");
  });

  it("returns undefined for unknown slugs (page → notFound)", async () => {
    expect(await getArticleDetail("tidak-ada")).toBeUndefined();
  });
});
