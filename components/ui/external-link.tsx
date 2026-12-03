import type { ReactNode } from "react";

/**
 * External link: opens in the same tab (accessibility decision),
 * shows a visible ↗ and announces "(external site)" to screen readers.
 */
export function ExternalLink({
  href,
  children,
  className = "link arrow-link",
  showArrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}) {
  return (
    <a href={href} className={className} rel="noopener">
      {children}
      {showArrow ? (
        <span aria-hidden="true" className="arrow arrow-out ml-1 inline-block no-underline">
          ↗
        </span>
      ) : null}
      <span className="sr-only"> (external site)</span>
    </a>
  );
}
