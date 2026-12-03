import Link from "next/link";

export type ContinueItem = { href: string; kicker: string; title: string };

/**
 * "Continue" links at the end of a page: connects pages so a visitor always has a next step.
 * Labels are navigation microcopy only (no facts).
 */
export function Continue({ items, heading = "Continue", className = "" }: { items: ContinueItem[]; heading?: string; className?: string }) {
  const id = `continue-${heading.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <nav aria-labelledby={id} className={className}>
      <h2 id={id} className="t-label border-b border-ink pb-3 text-ink">
        {heading}
      </h2>
      <ul className={`grid gap-x-6 ${items.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="ix ix-row flex h-full items-baseline justify-between gap-4 border-b border-line py-5">
              <span>
                <span className="ix-no t-label block text-muted">{item.kicker}</span>
                <span className="ix-title mt-1.5 block font-serif text-[1.3125rem] leading-snug text-ink">{item.title}</span>
              </span>
              <span aria-hidden="true" className="ix-arrow ix-arrow-dim text-accent">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
