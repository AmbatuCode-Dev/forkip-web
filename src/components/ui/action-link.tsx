import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { isActionableHref } from "@/utils/is-actionable-href";

export const UNAVAILABLE_LABEL = "Belum tersedia";

export interface ActionLinkProps {
  /** Destination; empty, missing, or "#" renders the disabled state. */
  readonly href: string | null | undefined;
  readonly children: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
  /** Accessible name for the live link (defaults to its text). */
  readonly "aria-label"?: string;
  /**
   * Content for the disabled state. Defaults to the children followed by
   * "· Belum tersedia" so a disabled button still says what it is.
   */
  readonly disabledContent?: ReactNode;
  readonly disabledClassName?: string;
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/**
 * Link that degrades to a visibly disabled, non-interactive element when its
 * href is a placeholder: never an `<a href="#">` that does nothing. External
 * URLs open in a new tab; site paths use next/link.
 */
export function ActionLink({
  href,
  children,
  className,
  style,
  "aria-label": ariaLabel,
  disabledContent,
  disabledClassName,
}: ActionLinkProps) {
  if (!href || !isActionableHref(href)) {
    return (
      <span
        aria-disabled="true"
        data-unavailable=""
        className={cn(
          className,
          "pointer-events-none cursor-not-allowed opacity-50 select-none",
          disabledClassName,
        )}
        style={style}
      >
        {disabledContent ?? (
          <>
            {children}
            <span className="font-normal">· {UNAVAILABLE_LABEL}</span>
          </>
        )}
      </span>
    );
  }

  if (isExternal(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={className}
      style={style}
    >
      {children}
    </Link>
  );
}
