import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "btn inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] px-5 py-2.5 text-[0.9375rem] font-medium";

const variants = {
  primary: "bg-ink text-paper hover:bg-accent-strong",
  secondary: "border border-line-strong text-ink hover:border-accent-strong hover:text-accent-strong",
} as const;

/**
 * Link styled as a button. All site CTAs navigate, so this always renders an anchor.
 * Put a trailing arrow in `<span className="arrow" aria-hidden="true">→</span>` to get the hover nudge.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
