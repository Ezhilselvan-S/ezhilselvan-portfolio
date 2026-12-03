import type { Entry } from "@/content/types";

/** Mono key/value strip under a case-study title. */
export function MetaStrip({ entry }: { entry: Entry }) {
  const items: [string, string][] = [
    ["Role", entry.role],
    ["Team", entry.team],
    ["Period", entry.period],
    ...(entry.org ? ([["Organisation", entry.org]] as [string, string][]) : []),
    ["Context", entry.context],
    ["Fields", entry.fields.join(" · ")],
    ["Tools", entry.tools.join(" · ")],
  ];
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="t-label text-muted">{k}</dt>
          <dd className="mt-1 text-[0.9375rem] leading-snug text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
