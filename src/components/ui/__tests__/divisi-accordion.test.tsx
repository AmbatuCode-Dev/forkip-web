import { afterEach, describe, expect, it } from "vitest";
import { DivisiAccordion } from "@/components/ui/divisi-accordion";
import { cleanup, fireEvent, render, screen } from "@/testing/test-utils";

afterEach(cleanup);

const BPHI_BODY =
  "BPHI terdiri atas Ketua, Wakil Ketua, Sekretaris Umum, dan Bendahara Umum. BPHI menetapkan arah kebijakan organisasi, mengawasi kinerja divisi, serta mengoordinasikan administrasi dan keuangan selama satu periode kepengurusan.";

describe("DivisiAccordion", () => {
  it("renders collapsed by default with chip, title and plus icon", () => {
    render(
      <DivisiAccordion
        chip="BPHI"
        title="BPHI - Badan Pengurus Harian Inti"
        body={BPHI_BODY}
      />,
    );

    expect(
      screen.getByText("BPHI - Badan Pengurus Harian Inti"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BPHI/ })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByText(BPHI_BODY)).not.toBeVisible();
  });

  it("expands on click: aria-expanded true, body visible", () => {
    render(
      <DivisiAccordion
        chip="BPHI"
        title="BPHI - Badan Pengurus Harian Inti"
        body={BPHI_BODY}
      />,
    );

    const toggle = screen.getByRole("button", { name: /BPHI/ });
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region")).toBeInTheDocument();
    expect(screen.getByText(BPHI_BODY)).toBeVisible();
  });

  it("collapses again on second click", () => {
    render(
      <DivisiAccordion
        chip="PSDM"
        title="PSDM - Pengembangan Sumber Daya Manusia"
        body={BPHI_BODY}
      />,
    );

    const toggle = screen.getByRole("button", { name: /PSDM/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(BPHI_BODY)).not.toBeVisible();
  });

  it("links region to heading via aria-labelledby", () => {
    render(<DivisiAccordion chip="KIF" title="KIF" body={BPHI_BODY} />);

    const toggle = screen.getByRole("button", { name: /KIF/ });
    fireEvent.click(toggle);

    const region = screen.getByRole("region");
    expect(region).toHaveAttribute("aria-labelledby", toggle.id);
  });

  it("renders the division photo instead of the chip when image is given", () => {
    render(
      <DivisiAccordion
        chip="BPHI"
        image="/images/Foto BPHI/Ketum Waketum.JPG"
        title="BPHI - Badan Pengurus Harian Inti"
        body={BPHI_BODY}
      />,
    );

    const alt = "Foto divisi BPHI FORKIP UNJ";
    expect(screen.getByRole("img", { name: alt })).toHaveAttribute(
      "src",
      expect.stringContaining("Ketum%20Waketum.JPG"),
    );
    // Header thumbnail plus the larger photo inside the collapsed panel.
    expect(screen.getAllByAltText(alt)).toHaveLength(2);
    expect(screen.queryByText("BPHI")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /BPHI - Badan Pengurus Harian Inti/ }),
    ).toBeInTheDocument();
  });

  it("uses imageAlt for both image slots when provided", () => {
    render(
      <DivisiAccordion
        chip="Penyewaan HT"
        image="/images/HT.webp"
        imageAlt="Ilustrasi Handy Talky - Penyewaan Inventaris FORKIP UNJ"
        title="Handy Talky"
        body={BPHI_BODY}
      />,
    );

    const alt = "Ilustrasi Handy Talky - Penyewaan Inventaris FORKIP UNJ";
    expect(screen.getByRole("img", { name: alt })).toHaveAttribute(
      "src",
      expect.stringContaining("HT.webp"),
    );
    // Header thumbnail plus the larger photo inside the collapsed panel.
    expect(screen.getAllByAltText(alt)).toHaveLength(2);
    expect(
      screen.queryByAltText("Foto divisi Penyewaan HT FORKIP UNJ"),
    ).not.toBeInTheDocument();
  });
});
