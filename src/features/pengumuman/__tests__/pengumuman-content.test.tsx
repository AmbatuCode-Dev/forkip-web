import { cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PengumumanContent } from "@/features/pengumuman";
import { renderWithProviders, screen, within } from "@/testing/test-utils";
import { pengumumanList } from "../data";

afterEach(cleanup);

describe("PengumumanContent", () => {
  it("renders both announcement cards with their tag pills and H2 titles", () => {
    renderWithProviders(<PengumumanContent />);

    for (const pengumuman of pengumumanList) {
      const heading = screen.getByRole("heading", {
        level: 2,
        name: pengumuman.title,
      });
      expect(heading).toBeInTheDocument();

      const card = heading.closest("article");
      expect(card).not.toBeNull();
      expect(
        within(card as HTMLElement).getByText(pengumuman.tag),
      ).toBeInTheDocument();
    }
  });

  it("renders distinct real photos on both cards", () => {
    renderWithProviders(<PengumumanContent />);

    const expected: Record<string, string> = {
      "Pengumuman Hasil Verifikasi Berkas KIPK Jalur SNBP (Eligible)":
        "verifikasi-kipk-snbp-02.webp",
      "Verifikasi Berkas KIPK Jalur SNBP": "verifikasi-kipk-snbp-01.webp",
    };

    for (const pengumuman of pengumumanList) {
      const heading = screen.getByRole("heading", {
        level: 2,
        name: pengumuman.title,
      });
      const card = heading.closest("article") as HTMLElement;
      const img = within(card).getByRole("img", { name: "Foto pengumuman" });
      expect(img).toHaveAttribute(
        "src",
        expect.stringContaining(expected[pengumuman.title] ?? ""),
      );
      expect(
        within(card).queryByRole("img", {
          name: "Foto pengumuman (placeholder)",
        }),
      ).toBeNull();
    }
  });

  it("renders the Eligible card gold-tint SIUKAT note and action buttons", () => {
    renderWithProviders(<PengumumanContent />);

    expect(
      screen.getByText(/Jika nama tidak tercantum di dalam surat/),
    ).toBeInTheDocument();

    const eligible = pengumumanList[0];
    expect(
      screen.getByRole("link", { name: "Narahubung KIF Forkip UNJ" }),
    ).toHaveAttribute("href", "/pertanyaan-pengaduan");
    const hasil = screen.getByRole("link", {
      name: "Hasil Verif KIPK UNJ 2026",
    });
    expect(hasil.getAttribute("href")).toMatch(
      /^https:\/\/drive\.google\.com\/drive\/folders\//,
    );
    expect(hasil).toHaveAttribute("target", "_blank");
    expect(eligible.buttons).toHaveLength(2);
  });

  it("renders the SNBP verification detail rows and its three buttons", () => {
    renderWithProviders(<PengumumanContent />);

    const verification = pengumumanList[1];
    expect(
      screen.getByText("Catat detail pelaksanaan secara offline pada:"),
    ).toBeInTheDocument();
    for (const row of verification.details ?? []) {
      expect(screen.getByText(`${row.label}:`)).toBeInTheDocument();
      expect(screen.getByText(row.value)).toBeInTheDocument();
    }

    for (const button of verification.buttons) {
      const link = screen.getByRole("link", { name: button.label });
      expect(link).toHaveAttribute("href", button.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    for (const name of ["Narahubung 1", "Narahubung 2"]) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toMatch(
        /^https:\/\/wa\.me\/62\d+\?text=/,
      );
    }
  });
});
