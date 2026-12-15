import { afterEach, describe, expect, it } from "vitest";
import { WhatsappText } from "@/components/ui/whatsapp-text";
import { cleanup, render } from "@/testing/test-utils";

afterEach(cleanup);

describe("WhatsappText", () => {
  it("turns *word* into <strong> and keeps the rest as text", () => {
    const { container } = render(
      <p>
        <WhatsappText text="Pantau Instagram *@forkipunj.official* dan *web KIP-K*." />
      </p>,
    );

    const strong = [...container.querySelectorAll("strong")].map(
      (node) => node.textContent,
    );
    expect(strong).toEqual(["@forkipunj.official", "web KIP-K"]);
    expect(container.textContent).toBe(
      "Pantau Instagram @forkipunj.official dan web KIP-K.",
    );
  });

  it("leaves text without markers and lone asterisks alone", () => {
    const { container } = render(<WhatsappText text="Nilai 3*4 tetap." />);
    expect(container.querySelector("strong")).toBeNull();
    expect(container.textContent).toBe("Nilai 3*4 tetap.");
  });
});
