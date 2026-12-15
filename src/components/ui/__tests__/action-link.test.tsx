import { afterEach, describe, expect, it } from "vitest";
import { ActionLink } from "@/components/ui/action-link";
import { cleanup, render, screen } from "@/testing/test-utils";

afterEach(cleanup);

describe("ActionLink", () => {
  it("opens external links in a new tab", () => {
    render(<ActionLink href="https://wa.me/6285817217630">Hubungi</ActionLink>);

    const link = screen.getByRole("link", { name: "Hubungi" });
    expect(link).toHaveAttribute("href", "https://wa.me/6285817217630");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps site paths in the same tab", () => {
    render(<ActionLink href="/pertanyaan-pengaduan">Narahubung</ActionLink>);

    const link = screen.getByRole("link", { name: "Narahubung" });
    expect(link).toHaveAttribute("href", "/pertanyaan-pengaduan");
    expect(link).not.toHaveAttribute("target");
  });

  it.each([["#"], [""], [undefined]])(
    "renders a disabled, non-focusable element for %p",
    (href) => {
      const { container } = render(
        <ActionLink href={href}>Unduh Surat</ActionLink>,
      );

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      const disabled = container.querySelector('[aria-disabled="true"]');
      expect(disabled?.tagName).toBe("SPAN");
      expect(disabled).not.toHaveAttribute("href");
      expect(disabled).not.toHaveAttribute("tabindex");
      expect(disabled).toHaveTextContent("Unduh Surat· Belum tersedia");
    },
  );

  it("uses custom disabled content when given", () => {
    render(
      <ActionLink href="#" disabledContent="Belum tersedia">
        Hubungi via WhatsApp
      </ActionLink>,
    );

    expect(screen.getByText("Belum tersedia")).toBeInTheDocument();
    expect(screen.queryByText("Hubungi via WhatsApp")).not.toBeInTheDocument();
  });
});
