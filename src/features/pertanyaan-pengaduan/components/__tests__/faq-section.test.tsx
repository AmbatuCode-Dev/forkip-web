import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@/testing/test-utils";
import type { FaqItem } from "@/types";
import { FaqSection } from "../faq-section";

afterEach(cleanup);

const items: readonly FaqItem[] = [
  {
    id: 1,
    visible: true,
    category: "Pendaftaran",
    question: "Alur pendaftaran KIP-K jalur SNBP/SNBT",
    answer: "Klik *Daftarkan Seleksi* setelah finalisasi.",
  },
  {
    id: 41,
    visible: true,
    category: "Akun & Layanan",
    question: "Cara melapor penyalahgunaan KIP-K",
    answer: "Sampaikan melalui kontak ini.",
    link: {
      label: "Hubungi +62 851-7503-6173 via WhatsApp",
      href: "https://wa.me/6285175036173",
    },
  },
];

describe("FaqSection", () => {
  it("renders nothing when there are no items", () => {
    const { container } = render(<FaqSection items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("lists every question with its category, all collapsed", () => {
    render(<FaqSection items={items} />);

    expect(
      screen.getByRole("heading", { name: "Pertanyaan yang sering diajukan." }),
    ).toBeInTheDocument();
    for (const item of items) {
      const button = screen.getByRole("button", {
        name: new RegExp(item.question.replace(/[/+]/g, "\\$&")),
      });
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveTextContent(item.category);
    }
  });

  it("opens one answer at a time and renders *bold* and the contact link", () => {
    render(<FaqSection items={items} />);

    const first = screen.getByRole("button", { name: /Alur pendaftaran/ });
    const second = screen.getByRole("button", { name: /Cara melapor/ });

    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Daftarkan Seleksi").tagName).toBe("STRONG");

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");

    const link = screen.getByRole("link", {
      name: "Hubungi +62 851-7503-6173 via WhatsApp",
    });
    expect(link.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/6285175036173\?text=/,
    );
    expect(link).toHaveAttribute("target", "_blank");
  });
});
