import { expect, test } from "@playwright/test";

test.describe("Pengunduran diri page", () => {
  test("renders hero, alur card, template surat, gform, and faculty grid", async ({
    page,
  }) => {
    await page.goto("/pengunduran-diri");

    await expect(
      page.getByRole("heading", { level: 1, name: "Pengunduran diri KIPK" }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByRole("link", { name: "Beranda" }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByText("Form Pengunduran diri dari KIPK"),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Alur pengunduran diri KIPK 2026",
      }),
    ).toBeVisible();
    await expect(page.getByText("Mahasiswa Penerima KIP-KULIAH")).toBeVisible();

    const unduh = page.getByRole("link", { name: /Unduh Surat/ });
    await expect(unduh).toBeVisible();
    await expect(unduh).toHaveAttribute(
      "href",
      /^https:\/\/drive\.google\.com\/drive\/folders\//,
    );
    await expect(
      page.locator('iframe[title="Pendataan Pengunduran KIP-K UNJ 2026"]'),
    ).toHaveAttribute("src", /viewform\?embedded=true$/);
    await expect(
      page.getByText("Pendataan Pengunduran KIP-K UNJ 2026"),
    ).toBeVisible();

    for (const code of [
      "FIP",
      "FBS",
      "FMIPA",
      "FISH",
      "FT",
      "FPsi",
      "FEB",
      "FIKK",
    ]) {
      const link = page.getByRole("link", {
        name: `Hubungi delegasi KIF ${code} via WhatsApp`,
      });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute(
        "href",
        /^https:\/\/wa\.me\/62\d+\?text=/,
      );
      await expect(link).toHaveAttribute("target", "_blank");
    }
  });
});
