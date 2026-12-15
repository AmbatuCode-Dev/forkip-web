import { afterEach, describe, expect, it } from "vitest";
import { NonProgramKerjaView } from "@/features/non-program-kerja";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@/testing/test-utils";

afterEach(cleanup);

describe("NonProgramKerjaView", () => {
  it("renders hero and the AD/ART PDF file row as a collapsed toggle without a placeholder link", () => {
    render(<NonProgramKerjaView />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Non Program Kerja Forkip UNJ 2026",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Daftar kegiatan di luar program kerja 2026 disusun berdasarkan Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Forum KIP-K Universitas Negeri Jakarta.",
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
    render(<NonProgramKerjaView />);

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

  it("renders all 3 non-program cards with tag pill and photo placeholder", () => {
    render(<NonProgramKerjaView />);

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(3);

    for (const title of [
      "Pelatihan Anggota KIF",
      "KANTIN (Kumpul Rutin)",
      "Diskusi Birokrat",
    ]) {
      const heading = screen.getByRole("heading", { level: 3, name: title });
      const card = heading.closest("article");
      expect(card).not.toBeNull();
      expect(
        within(card as HTMLElement).getByText("Non Program Kerja"),
      ).toBeInTheDocument();
      expect(
        within(card as HTMLElement).getByRole("img", {
          name: `Foto ${title} (placeholder)`,
        }),
      ).toHaveAttribute("src", expect.stringContaining("placehold.co"));
    }
  });

  it("renders the supplied body copy on the first card only", () => {
    render(<NonProgramKerjaView />);

    expect(
      screen.getByText(
        "Pelatihan ini membekali staf KIF dengan pemahaman tentang tanggung jawab mereka sebagai penghubung informasi di tingkat fakultas. Peserta mempelajari alur koordinasi untuk menyampaikan informasi, menghimpun aspirasi, dan menindaklanjuti kendala mahasiswa. Kegiatan ini dilaksanakan pada 21 Februari 2026.",
      ),
    ).toBeInTheDocument();

    for (const title of ["KANTIN (Kumpul Rutin)", "Diskusi Birokrat"]) {
      const card = screen
        .getByRole("heading", { level: 3, name: title })
        .closest("article") as HTMLElement;
      expect(card.querySelector("p")).toBeNull();
    }
  });

  it("links Pelatihan Anggota KIF to Drive and disables the rest", () => {
    const { container } = render(<NonProgramKerjaView />);

    const archive = screen.getByRole("link", { name: "Arsip Kegiatan" });
    const report = screen.getByRole("link", {
      name: "Laporan Non Program Kerja",
    });
    for (const link of [archive, report]) {
      expect(link.getAttribute("href")).toMatch(
        /^https:\/\/drive\.google\.com\/drive\/folders\//,
      );
      expect(link).toHaveAttribute("target", "_blank");
    }

    // KANTIN and Diskusi Birokrat: 2 buttons each, shown as "Belum tersedia".
    const disabled = container.querySelectorAll('[aria-disabled="true"]');
    expect(disabled).toHaveLength(4);
    for (const element of disabled) {
      expect(element).toHaveTextContent("Belum tersedia");
    }
  });
});
