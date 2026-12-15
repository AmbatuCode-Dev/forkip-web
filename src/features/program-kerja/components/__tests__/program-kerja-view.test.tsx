import { afterEach, describe, expect, it } from "vitest";
import { ProgramKerjaView } from "@/features/program-kerja";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@/testing/test-utils";
import { programKerjaItems } from "../../data";

afterEach(cleanup);

describe("ProgramKerjaView", () => {
  it("renders hero and the AD/ART PDF file row as a collapsed toggle without a placeholder link", () => {
    render(<ProgramKerjaView />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Program Kerja Forkip UNJ 2026",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Program kerja 2026 disusun berdasarkan Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Forum KIP-K Universitas Negeri Jakarta.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("PDF")).toBeInTheDocument();
    expect(
      screen.getByText("AD ART FORUM KIP-KULIAH UNJ.pdf"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", {
        name: "AD ART FORUM KIP-KULIAH UNJ.pdf",
      }),
    ).toBeNull();
  });

  it("toggles the AD/ART Drive preview inline on click and collapse", () => {
    render(<ProgramKerjaView />);

    const toggle = screen.getByRole("button", {
      name: /AD ART FORUM KIP-KULIAH UNJ\.pdf/,
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTitle("AD ART FORUM KIP-KULIAH UNJ")).toBeNull();

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const controlsId = toggle.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();
    const preview = screen.getByTitle("AD ART FORUM KIP-KULIAH UNJ");
    expect(preview).toHaveAttribute(
      "src",
      "https://drive.google.com/file/d/1R0vSwLfjwvyA-VWrbkH4tshif8avFZyx/preview",
    );
    expect(document.getElementById(controlsId ?? "")).toContainElement(preview);
    expect(
      screen.getByRole("link", { name: "Buka di Google Drive" }),
    ).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/1R0vSwLfjwvyA-VWrbkH4tshif8avFZyx/view",
    );
    expect(
      screen.getByRole("link", { name: "Buka di Google Drive" }),
    ).toHaveAttribute("target", "_blank");
    expect(
      screen.getByRole("link", { name: "Buka di Google Drive" }),
    ).toHaveAttribute("rel", "noreferrer noopener");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTitle("AD ART FORUM KIP-KULIAH UNJ")).toBeNull();
    expect(
      screen.queryByRole("link", { name: "Buka di Google Drive" }),
    ).toBeNull();
  });

  it("renders all 5 program cards with tag pill, real photos on the first three, and placeholders on the rest", () => {
    render(<ProgramKerjaView />);

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(5);

    const realPhotos: Record<string, string> = {
      "Explore KIP-Kuliah": "explore-kipk-01.webp",
      BUSAMAKIP: "busamakip-01.webp",
      "Verif Akademik SNBP": "verifikasi-kipk-snbp-01.webp",
    };

    for (const title of [
      "Explore KIP-Kuliah",
      "BUSAMAKIP",
      "Verif Akademik SNBP",
      "Verif Akademik SNBT",
      "Sosialisasi KIPK",
    ]) {
      const heading = screen.getByRole("heading", { level: 3, name: title });
      const card = heading.closest("article");
      expect(card).not.toBeNull();
      expect(
        within(card as HTMLElement).getByText("Program Kerja"),
      ).toBeInTheDocument();
      const filename = realPhotos[title];
      if (filename) {
        const img = within(card as HTMLElement).getByRole("img", {
          name: `Foto ${title}`,
        });
        expect(img).toHaveAttribute("src", expect.stringContaining(filename));
        expect(
          within(card as HTMLElement).queryByRole("img", {
            name: `Foto ${title} (placeholder)`,
          }),
        ).toBeNull();
      } else {
        expect(
          within(card as HTMLElement).getByRole("img", {
            name: `Foto ${title} (placeholder)`,
          }),
        ).toHaveAttribute("src", expect.stringContaining("placehold.co"));
      }
    }
  });

  it("renders the supplied body copy on the first three cards only", () => {
    render(<ProgramKerjaView />);

    for (const body of [
      "FORKIP UNJ mengadakan sosialisasi KIP Kuliah pada 12 Februari 2026 bagi peserta dari sekolah di Jakarta dan sekitarnya. Kegiatan ini membantu calon mahasiswa memahami pendaftaran, persyaratan, dan tahapan seleksi KIP Kuliah.",
      "FORKIP UNJ mengadakan buka puasa bersama pada 5 Maret 2026 di Aula Bung Hatta, Gedung Pascasarjana UNJ, untuk mempererat silaturahmi mahasiswa penerima KIP Kuliah.",
      "Pada 6–10 April 2026, Pengelola KIP Kuliah UNJ memeriksa kesesuaian data dan kelengkapan berkas calon penerima KIP Kuliah jalur SNBP.",
    ]) {
      expect(screen.getByText(body)).toBeInTheDocument();
    }

    for (const title of ["Verif Akademik SNBT", "Sosialisasi KIPK"]) {
      const card = screen
        .getByRole("heading", { level: 3, name: title })
        .closest("article") as HTMLElement;
      expect(card.querySelector("p")).toBeNull();
    }
  });

  it("keeps the Arsip/Laporan split and shows every action as 'Belum tersedia'", () => {
    expect(programKerjaItems.map((item) => item.hasArchive)).toEqual([
      true,
      true,
      true,
      false,
      false,
    ]);

    const { container } = render(<ProgramKerjaView />);

    expect(
      screen.queryAllByRole("link", { name: /Arsip Kegiatan/ }),
    ).toHaveLength(0);
    expect(
      screen.queryAllByRole("link", { name: /Laporan Program Kerja/ }),
    ).toHaveLength(0);
    const disabled = [
      ...container.querySelectorAll('[aria-disabled="true"]'),
    ].map((element) => element.textContent);
    // 3 archive buttons (cards 1–3) + 5 report buttons.
    expect(disabled.filter((text) => text?.startsWith("Arsip"))).toHaveLength(
      3,
    );
    expect(
      disabled.filter((text) => text?.startsWith("Laporan Program Kerja")),
    ).toHaveLength(5);
    for (const text of disabled) {
      expect(text).toContain("Belum tersedia");
    }
  });
});
