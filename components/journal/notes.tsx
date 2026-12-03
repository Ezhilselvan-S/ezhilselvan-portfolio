import type { ReactNode } from "react";
import { Star } from "@/components/brand/monogram";

/**
 * Contribution ledger: makes ownership explicit.
 * Rows: "I did" / "With my teammate" (or "Team") / "AI-assisted". Omit rows that don't apply.
 */
export function ContributionLedger({ rows, label = "Contribution ledger" }: { rows: { term: string; items: ReactNode[] }[]; label?: string }) {
  return (
    <div className="not-prose my-8 border border-line-strong bg-note" role="group" aria-label={label}>
      <p className="t-label border-b border-line-strong px-5 py-3 text-accent-strong">{label}</p>
      <dl>
        {rows.map((row, i) => (
          <div
            key={row.term}
            className={`grid gap-2 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6 ${i > 0 ? "border-t border-line-strong/40" : ""}`}
          >
            <dt className="t-label pt-1 text-ink">{row.term}</dt>
            <dd>
              <ul className="space-y-2 text-[1rem] leading-normal text-ink">
                {row.items.map((item, j) => (
                  <li key={j} className="relative pl-5">
                    <span aria-hidden="true" className="absolute left-0 top-[0.2em] text-[0.7em] text-accent">
                      ✦
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** "What this can't tell us": the limitations note. */
export function LimitsNote({ children, title = "What this can't tell us" }: { children: ReactNode; title?: string }) {
  return (
    <aside aria-label={title} className="my-8 border-l-2 border-line-strong bg-note px-5 py-5">
      <p className="t-label flex items-center gap-2 text-accent-strong">
        <Star className="h-3 w-3 text-accent" />
        {title}
      </p>
      <div className="mt-3 text-[1rem] leading-relaxed text-ink [&>p:last-child]:mb-0 [&>p]:mb-3">{children}</div>
    </aside>
  );
}

/** Margin note on desktop, inline note on smaller screens. Numbered automatically. */
export function Sidenote({ children }: { children: ReactNode }) {
  return (
    <span className="sidenote-ref">
      <span className="sidenote" role="note">
        <span className="sidenote-num" aria-hidden="true">
          Note
        </span>
        {children}
      </span>
    </span>
  );
}

/** Pull quote from Ezhilselvan's own published writing (verbatim only). */
export function PullQuote({ quote, cite, href }: { quote: string; cite: string; href?: string }) {
  return (
    <figure className="border-l-2 border-accent pl-5">
      <blockquote className="t-lede text-ink">
        <p>“{quote}”</p>
      </blockquote>
      <figcaption className="t-label mt-3 text-muted">
        {href ? (
          <a href={href} rel="noopener" className="link-quiet inline-flex min-h-8 items-center">
            {cite}
            <span className="sr-only"> (external site)</span>
          </a>
        ) : (
          cite
        )}
      </figcaption>
    </figure>
  );
}

export function StarDivider({ className = "", align = "center" }: { className?: string; align?: "center" | "start" }) {
  return (
    <div className={`flex ${align === "center" ? "justify-center" : "justify-start"} text-accent ${className}`} aria-hidden="true">
      <Star className="h-3.5 w-3.5" />
    </div>
  );
}
