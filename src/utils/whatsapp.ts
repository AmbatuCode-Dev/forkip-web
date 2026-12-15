/**
 * Greeting pre-filled into every WhatsApp chat opened from the site (the
 * wording carried over from the old Google Sites page). Edit it here only.
 */
export const WHATSAPP_GREETING =
  "Selamat pagi/siang/sore, nama saya ..., dari fakultas ... dan prodi ..., ingin bertanya terkait";

const WA_ME = /^https:\/\/wa\.me\/\d+$/;

/**
 * Appends the shared greeting as `?text=` to a bare wa.me link. Anything
 * else (empty, "#", other URLs, links that already carry a query) is
 * returned unchanged so placeholder detection keeps working.
 */
export function withWhatsappGreeting<T extends string | null | undefined>(
  href: T,
): T | string {
  if (typeof href !== "string" || !WA_ME.test(href)) return href;
  return `${href}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
}
