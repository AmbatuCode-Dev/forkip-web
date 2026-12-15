import { expect, test } from "@playwright/test";

test.describe("Pertanyaan & Pengaduan page", () => {
  test("renders hero, faculty grid, and KIF note", async ({ page }) => {
    await page.goto("/pertanyaan-pengaduan");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Pertanyaan & Pengaduan",
      }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByRole("link", { name: "Beranda" }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByText("Pertanyaan & Pengaduan"),
    ).toBeVisible();

    await expect(page.getByText("KONTAK DELEGASI FAKULTAS")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Hubungi delegasi fakultasmu." }),
    ).toBeVisible();
    for (const fullName of [
      "Fakultas Matematika dan Ilmu Pengetahuan Alam",
      "Fakultas Teknik",
      "Fakultas Bahasa dan Seni",
      "Fakultas Psikologi",
      "Fakultas Ilmu Sosial dan Hukum",
      "Fakultas Ekonomi dan Bisnis",
      "Fakultas Ilmu Keolahragaan dan Kesehatan",
      "Fakultas Ilmu Pendidikan",
    ]) {
      await expect(page.getByText(fullName)).toBeVisible();
    }
    for (const code of [
      "FMIPA",
      "FT",
      "FBS",
      "FPsi",
      "FISH",
      "FEB",
      "FIKK",
      "FIP",
    ]) {
      const link = page.getByRole("link", {
        name: `Hubungi delegasi ${code} via WhatsApp`,
      });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute(
        "href",
        /^https:\/\/wa\.me\/62\d+\?text=/,
      );
      await expect(link).toHaveAttribute("target", "_blank");
    }

    await expect(
      page.getByText(
        "Laporan akan ditindaklanjuti oleh Delegasi Fakultas dari Divisi KIF (Koordinator Integrasi Fakultas) Forkip UNJ.",
      ),
    ).toBeVisible();
    await expect(
      page.getByText("© 2026 Forum KIP-K Universitas Negeri Jakarta"),
    ).toBeVisible();
  });

  test("shows the static FAQ above the delegates, one answer open at a time", async ({
    page,
  }) => {
    await page.goto("/pertanyaan-pengaduan");

    const faq = page.locator("section", {
      has: page.getByRole("heading", {
        name: "Pertanyaan yang sering diajukan.",
      }),
    });
    await expect(faq).toBeVisible();
    const questions = faq.getByRole("button");
    await expect(questions).toHaveCount(5);

    const faqBox = await faq.boundingBox();
    const delegatesBox = await page
      .getByRole("heading", { name: "Hubungi delegasi fakultasmu." })
      .boundingBox();
    expect(faqBox && delegatesBox && faqBox.y < delegatesBox.y).toBe(true);

    const first = faq.getByRole("button", {
      name: /Alur pendaftaran KIP-K jalur SNBP\/SNBT/,
    });
    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(
      faq.locator("strong", { hasText: "Daftarkan Seleksi" }),
    ).toBeVisible();

    const report = faq.getByRole("button", {
      name: /Cara melapor penyalahgunaan KIP-K/,
    });
    await report.click();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(
      faq.getByRole("link", { name: "Hubungi +62 851-7503-6173 via WhatsApp" }),
    ).toHaveAttribute("href", /^https:\/\/wa\.me\/6285175036173\?text=/);
    await expect(page.getByText(/CATATAN HUMAS|PERLU DIISI/)).toHaveCount(0);
  });
});
