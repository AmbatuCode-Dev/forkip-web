import { describe, expect, it } from "vitest";
import { WHATSAPP_GREETING, withWhatsappGreeting } from "@/utils/whatsapp";

describe("withWhatsappGreeting", () => {
  it("appends the encoded greeting to a bare wa.me link", () => {
    const href = withWhatsappGreeting("https://wa.me/6285817217630");
    expect(href).toBe(
      `https://wa.me/6285817217630?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
    );
    expect(new URL(href as string).searchParams.get("text")).toBe(
      WHATSAPP_GREETING,
    );
  });

  it("leaves placeholders and non-WhatsApp links unchanged", () => {
    expect(withWhatsappGreeting(undefined)).toBeUndefined();
    expect(withWhatsappGreeting("")).toBe("");
    expect(withWhatsappGreeting("#")).toBe("#");
    expect(withWhatsappGreeting("/pertanyaan-pengaduan")).toBe(
      "/pertanyaan-pengaduan",
    );
    expect(withWhatsappGreeting("https://drive.google.com/x")).toBe(
      "https://drive.google.com/x",
    );
  });
});
