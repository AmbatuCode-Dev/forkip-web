import { expect, test } from "@playwright/test";

const ADMIN_1_URL =
  "https://wa.me/6281945811412?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20penyewaan%20inventaris%20FORKIP%20UNJ.";
const ADMIN_2_URL = "https://wa.me/6281945811412";
const FORM_EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScfwQjAb9KO5YMIcz4MHXrEwkvF0VTSavvLqS9CpEl5jSgpZg/viewform?embedded=true";

const AVAILABILITY = "Hubungi admin BKK untuk mengetahui ketersediaan barang.";
const FOOTNOTE =
  "Foto merupakan ilustrasi. Hubungi admin BKK untuk detail barang.";
const HT_PARAGRAPH =
  "Radio dua arah (HT) untuk koordinasi tim selama kegiatan. Perangkat mendukung beberapa kanal komunikasi dan dilengkapi earpiece.";
const SPEAKER_PARAGRAPH =
  "Pengeras suara dan mikrofon untuk mendukung kegiatan di dalam maupun di luar ruangan.";

const joinedBody = (paragraph: string) =>
  `${AVAILABILITY} ${paragraph} ${FOOTNOTE}`;

const altFor = (title: string) =>
  `Ilustrasi ${title} - Penyewaan Inventaris FORKIP UNJ`;

const items = [
  { title: "Handy Talky", file: "HT.webp" },
  { title: "Speaker dan Mic", file: "SpeakerMic.webp" },
  { title: "Kompor Portable", file: "KomporPortable.jfif" },
  { title: "Nesting", file: "Nesting.jpeg" },
  { title: "Proyektor", file: "Proyektor.webp" },
];

test.describe("Penyewaan page", () => {
  test("loads with hero, admin links, embedded form, inventory and footer", async ({
    page,
  }) => {
    await page.goto("/penyewaan");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Penyewaan Inventaris Forkip UNJ",
      }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "BKK FORKIP UNJ mengelola penyewaan inventaris yang dapat digunakan untuk mendukung berbagai kegiatan.",
      ),
    ).toBeVisible();
    await expect(
      page
        .getByRole("banner")
        .getByRole("link", { name: "Pertanyaan & Pengaduan" }),
    ).toBeVisible();

    await expect(
      page.getByText(
        "Silakan hubungi admin BKK sebelum mengisi formulir peminjaman.",
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Admin BKK 1" }).first(),
    ).toHaveAttribute("href", ADMIN_1_URL);
    await expect(
      page.getByRole("link", { name: "Admin BKK 2" }),
    ).toHaveAttribute("href", ADMIN_2_URL);

    await expect(
      page.getByText("GOOGLE FORM TERTANAM", { exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", {
        name: "Peminjaman Barang Forkip UNJ 2026",
      }),
    ).toBeVisible();
    await expect(
      page.getByTitle("Peminjaman Barang Forkip UNJ 2026"),
    ).toHaveAttribute("src", FORM_EMBED_URL);

    await expect(
      page.getByRole("heading", { name: "Inventaris yang kami sewakan" }),
    ).toBeVisible();
    for (const { title, file } of items) {
      const toggle = page.getByRole("button", { name: new RegExp(title) });
      await expect(toggle).toBeVisible();
      await expect(toggle).toHaveAttribute("aria-expanded", "false");

      const images = page.getByRole("img", { name: altFor(title) });
      // Only the header thumbnail is exposed while the panel is collapsed.
      await expect(images).toHaveCount(1);
      await expect(images.first()).toBeVisible();
      await expect(images.first()).toHaveAttribute(
        "src",
        new RegExp(file.replace(".", "\\.")),
      );
    }
    await expect(page.getByText(joinedBody(HT_PARAGRAPH)).first()).toBeHidden();
    await expect(page.getByText(AVAILABILITY, { exact: true })).toHaveCount(0);
    await expect(page.getByText(FOOTNOTE, { exact: true })).toHaveCount(0);

    await expect(
      page.getByRole("heading", { name: "Butuh info selengkapnya?" }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Tanyakan ketersediaan barang dan ketentuan penyewaan kepada admin BKK sebelum mengisi formulir.",
      ),
    ).toBeVisible();
    const cta = page.getByRole("link", { name: "Admin BKK 1" }).last();
    await expect(cta).toHaveAttribute("href", ADMIN_1_URL);

    await expect(
      page.getByText("© 2026 Forum KIP-K Universitas Negeri Jakarta"),
    ).toBeVisible();
  });

  test("starts with all items collapsed and allows only one open at a time", async ({
    page,
  }) => {
    await page.goto("/penyewaan");

    for (const { title } of items) {
      await expect(
        page.getByRole("button", { name: new RegExp(title) }),
      ).toHaveAttribute("aria-expanded", "false");
    }

    const handyTalky = page.getByRole("button", { name: /Handy Talky/ });
    const speaker = page.getByRole("button", { name: /Speaker dan Mic/ });
    const proyektor = page.getByRole("button", { name: /Proyektor/ });
    const htBody = page.getByText(joinedBody(HT_PARAGRAPH)).first();
    const speakerBody = page.getByText(joinedBody(SPEAKER_PARAGRAPH)).first();
    const proyektorBody = page
      .getByText(
        joinedBody(
          "Proyektor multimedia untuk menampilkan materi presentasi atau video pada layar yang lebih besar.",
        ),
      )
      .first();

    await expect(htBody).toBeHidden();
    await handyTalky.click();
    await expect(handyTalky).toHaveAttribute("aria-expanded", "true");
    await expect(htBody).toBeVisible();
    await expect(
      page.getByRole("img", { name: altFor("Handy Talky") }),
    ).toHaveCount(2);

    await speaker.click();
    await expect(speaker).toHaveAttribute("aria-expanded", "true");
    await expect(handyTalky).toHaveAttribute("aria-expanded", "false");
    await expect(htBody).toBeHidden();
    await expect(speakerBody).toBeVisible();

    await proyektor.click();
    await expect(proyektor).toHaveAttribute("aria-expanded", "true");
    await expect(speaker).toHaveAttribute("aria-expanded", "false");
    await expect(speakerBody).toBeHidden();
    await expect(proyektorBody).toBeVisible();

    await proyektor.click();
    await expect(proyektor).toHaveAttribute("aria-expanded", "false");
    await expect(proyektorBody).toBeHidden();
  });
});
