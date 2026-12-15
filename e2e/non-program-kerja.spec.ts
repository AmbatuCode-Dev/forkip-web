import { expect, test } from "@playwright/test";

test.describe("Non Program Kerja page", () => {
  test("loads with header, hero, file row, and footer", async ({ page }) => {
    await page.goto("/non-program-kerja");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Non Program Kerja Forkip UNJ 2026",
      }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Daftar kegiatan di luar program kerja 2026 disusun berdasarkan Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Forum KIP-K Universitas Negeri Jakarta.",
      ),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByText("Non Program Kerja", { exact: true }),
    ).toBeVisible();
    const banner = page.getByRole("banner");
    await banner.getByRole("button", { name: "Organisasi" }).click();
    await expect(
      banner.getByRole("link", { name: /^Non Program Kerja/ }),
    ).toBeVisible();
    await expect(
      page.getByText("AD ART FORUM KIP-KULIAH UNJ.pdf"),
    ).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: "AD ART FORUM KIP-KULIAH UNJ.pdf",
        exact: true,
      }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Pelatihan Anggota KIF" }),
    ).toBeVisible();
    await expect(
      page.getByText("© 2026 Forum KIP-K Universitas Negeri Jakarta"),
    ).toBeVisible();
  });

  test("renders 3 cards, Pelatihan KIF links to Drive, the rest 'Belum tersedia'", async ({
    page,
  }) => {
    await page.goto("/non-program-kerja");

    await expect(page.getByRole("article")).toHaveCount(3);
    for (const name of ["Arsip Kegiatan", "Laporan Non Program Kerja"]) {
      const link = page.getByRole("link", { name, exact: true });
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute(
        "href",
        /^https:\/\/drive\.google\.com\/drive\/folders\//,
      );
      await expect(link).toHaveAttribute("target", "_blank");
    }
    await expect(page.locator('[aria-disabled="true"]')).toHaveCount(4);

    await expect(
      page.getByText(
        "Pelatihan ini membekali staf KIF dengan pemahaman tentang tanggung jawab mereka sebagai penghubung informasi di tingkat fakultas. Peserta mempelajari alur koordinasi untuk menyampaikan informasi, menghimpun aspirasi, dan menindaklanjuti kendala mahasiswa. Kegiatan ini dilaksanakan pada 21 Februari 2026.",
      ),
    ).toBeVisible();

    for (const title of ["KANTIN (Kumpul Rutin)", "Diskusi Birokrat"]) {
      const card = page.getByRole("article").filter({
        has: page.getByRole("heading", { name: title, exact: true }),
      });
      await expect(card.locator("p")).toHaveCount(0);
    }

    await expect(
      page.getByRole("heading", { name: "KANTIN (Kumpul Rutin)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Diskusi Birokrat" }),
    ).toBeVisible();
  });
});
