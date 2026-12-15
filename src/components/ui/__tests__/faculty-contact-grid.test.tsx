import { afterEach, describe, expect, it } from "vitest";
import { FacultyContactGrid } from "@/components/ui/faculty-contact-grid";
import { cleanup, render, screen } from "@/testing/test-utils";

afterEach(cleanup);

const items = [
  { code: "FIP", color: "#84BC24", href: "https://wa.me/6285710456997" },
  { code: "FBS", color: "#00A898", href: "https://wa.me/6285880209723" },
  {
    code: "FIKK",
    color: "#0F766E",
    outline: true,
    href: "https://wa.me/6283157343543",
  },
];

describe("FacultyContactGrid", () => {
  it("renders the label and one WhatsApp tile per faculty", () => {
    render(
      <FacultyContactGrid
        items={items}
        label="Pilih delegasi fakultas Anda untuk menghubungi KIF:"
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Pilih delegasi fakultas Anda untuk menghubungi KIF:",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(screen.getAllByText("Hubungi via WhatsApp")).toHaveLength(3);
  });

  it("links every tile to its own href in a new tab", () => {
    render(<FacultyContactGrid items={items} label="Delegasi fakultas" />);

    for (const item of items) {
      const link = screen.getByRole("link", {
        name: `Hubungi delegasi ${item.code} via WhatsApp`,
      });
      expect(link).toHaveAttribute("href", item.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("keeps the code and shows 'Belum tersedia' when a tile has no link", () => {
    const { container } = render(
      <FacultyContactGrid
        items={[{ code: "FT", color: "#E87722", href: "" }]}
        label="Delegasi fakultas"
      />,
    );

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    const tile = container.querySelector('[aria-disabled="true"]');
    expect(tile).toHaveTextContent("FT");
    expect(tile).toHaveTextContent("Belum tersedia");
    expect(tile).not.toHaveTextContent("Hubungi via WhatsApp");
    expect(tile).toHaveStyle({ backgroundColor: "#E87722" });
  });

  it("fills solid tiles with the faculty color via inline style", () => {
    render(<FacultyContactGrid items={items} label="Delegasi fakultas" />);

    const fip = screen.getByRole("link", {
      name: "Hubungi delegasi FIP via WhatsApp",
    });
    expect(fip).toHaveStyle({ backgroundColor: "#84BC24" });
    expect(fip.className).toContain("text-white");
    expect(fip.className).toContain("border-transparent");
  });

  it("renders the outline tile (FIKK) white with teal border and dark text", () => {
    render(<FacultyContactGrid items={items} label="Delegasi fakultas" />);

    const fikk = screen.getByRole("link", {
      name: "Hubungi delegasi FIKK via WhatsApp",
    });
    expect(fikk.className).toContain("bg-white");
    expect(fikk.className).toContain("border-teal");
    expect(fikk.className).toContain("text-ink");
    expect(fikk).not.toHaveStyle({ backgroundColor: "#0F766E" });
  });
});
