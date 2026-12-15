import { Fragment } from "react";

const BOLD = /\*([^*\n]+)\*/g;

/**
 * Renders text written for WhatsApp, where *word* means bold, as React
 * nodes with <strong>. Everything else is plain text (no HTML is parsed).
 */
export function WhatsappText({ text }: { readonly text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(BOLD)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <strong key={start} className="font-semibold text-ink">
        {match[1]}
      </strong>,
    );
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}
