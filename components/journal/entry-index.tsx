import Link from "next/link";
import type { Entry, IndexExtra } from "@/content/types";
import { FieldTags } from "./field-tags";

type Row = Pick<Entry, "no" | "title" | "fields" | "ownership" | "periodShort"> & { href: string };

export function EntryRow({ row, compact = false, order }: { row: Row; compact?: boolean; order?: number }) {
  return (
    <li
      className={order !== undefined ? "rise-fade" : undefined}
      style={order !== undefined ? ({ "--i": order } as React.CSSProperties) : undefined}
    >
      <Link href={row.href} className="ix ix-row block border-b border-line py-4">
        <span className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-3">
          <span className="ix-no t-label-lg text-accent">Nº {row.no}</span>
          <span>
            <span className={`ix-title block font-serif ${compact ? "text-[1.1875rem] leading-snug" : "t-h3"} text-ink`}>
              {row.title}
            </span>
            <span className="mt-1.5 block">
              <FieldTags fields={row.fields} />
            </span>
            <span className="t-label mt-1 block text-muted">
              {row.ownership} · {row.periodShort}
            </span>
          </span>
          <span className="ix-arrow ix-arrow-dim text-accent" aria-hidden="true">
            →
          </span>
        </span>
      </Link>
    </li>
  );
}

/** Table-of-contents style index of journal entries (+ optional extra rows). */
export function EntryIndex({
  entries,
  extras = [],
  heading,
  headingId,
  compact = false,
  animate = false,
}: {
  entries: Entry[];
  extras?: IndexExtra[];
  heading?: string;
  headingId?: string;
  compact?: boolean;
  /** Stagger the rows in on first paint (homepage hero only). */
  animate?: boolean;
}) {
  const rows: Row[] = [
    ...entries.map((e) => ({ ...e, href: `/work/${e.slug}` })),
    ...extras.map((x) => ({ ...x })),
  ];
  return (
    <div>
      {heading ? (
        <h2 id={headingId} className={`t-label border-b border-ink pb-3 text-ink ${animate ? "rise-fade" : ""}`} style={animate ? ({ "--i": 2 } as React.CSSProperties) : undefined}>
          {heading}
        </h2>
      ) : null}
      <ol aria-labelledby={headingId}>
        {rows.map((row, i) => (
          <EntryRow key={row.no} row={row} compact={compact} order={animate ? 3 + i : undefined} />
        ))}
      </ol>
    </div>
  );
}
