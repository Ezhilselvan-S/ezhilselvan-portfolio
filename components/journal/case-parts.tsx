import Link from "next/link";
import type { ReactNode } from "react";
import type { Entry } from "@/content/types";

/** A numbered case-study section (one of the eight-part framework). Used inside MDX. */
export function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line pt-10 pb-6 first:border-t-0 first:pt-0">
      <h2 id={`${id}-h`} className="mb-6 flex items-baseline gap-4">
        <span className="t-label text-accent">{n}</span>
        <span className="t-h2">{title}</span>
      </h2>
      {children}
    </section>
  );
}

/** Sub-heading for a workstream inside a section (APSI). */
export function Workstream({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="mb-4 mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="t-label text-accent">{label}</span>
        <span className="font-serif text-[1.25rem] font-medium leading-snug">{title}</span>
      </h3>
      {children}
    </div>
  );
}

/** Definition list of method → purpose. */
export function MethodList({ items }: { items: { method: string; purpose: string }[] }) {
  return (
    <dl className="my-6 divide-y divide-line border-y border-line">
      {items.map((it) => (
        <div key={it.method} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-medium text-ink">{it.method}</dt>
          <dd className="text-[1rem] leading-relaxed text-ink-soft">{it.purpose}</dd>
        </div>
      ))}
    </dl>
  );
}

function PrevNextLink({ href, rel, kicker, title, align }: { href: string; rel?: string; kicker: React.ReactNode; title: string; align: "start" | "end" }) {
  return (
    <Link href={href} rel={rel} className={`ix ix-row block border-b border-line py-4 ${align === "end" ? "sm:text-right" : ""}`}>
      <span className="ix-no t-label text-muted">{kicker}</span>
      <span className="ix-title mt-1 block font-serif text-[1.25rem]">{title}</span>
    </Link>
  );
}

export function PrevNextEntry({ prev, next }: { prev?: Entry; next?: Entry }) {
  return (
    <nav aria-label="More entries" className="grid gap-4 border-t border-ink pt-6 sm:grid-cols-2">
      {prev ? (
        <PrevNextLink
          href={`/work/${prev.slug}`}
          rel="prev"
          align="start"
          kicker={<><span className="ix-arrow ix-arrow-back" aria-hidden="true">←</span> Previous entry · Nº {prev.no}</>}
          title={prev.title}
        />
      ) : (
        <PrevNextLink href="/work" align="start" kicker={<><span className="ix-arrow ix-arrow-back" aria-hidden="true">←</span> All work</>} title="Work index" />
      )}
      {next ? (
        <PrevNextLink
          href={`/work/${next.slug}`}
          rel="next"
          align="end"
          kicker={<>Next entry · Nº {next.no} <span className="ix-arrow" aria-hidden="true">→</span></>}
          title={next.title}
        />
      ) : (
        <PrevNextLink
          href="/experience"
          align="end"
          kicker={<>Experience & leadership <span className="ix-arrow" aria-hidden="true">→</span></>}
          title="Internships, Veritas and more"
        />
      )}
    </nav>
  );
}
