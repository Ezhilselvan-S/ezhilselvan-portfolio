import Link from "next/link";
import type { Essay } from "@/content/writing";
import type { Internship } from "@/content/experience";

type RowLink = { href: string; label: React.ReactNode; external?: boolean };

/**
 * Ledger row: mono period on the left, role and organisation on the right.
 * With `link`, the whole row becomes one interactive surface (stretched link);
 * without it, the row is static text and gets no hover affordance.
 */
export function ExperienceRow({
  id,
  period,
  title,
  org,
  detail,
  link,
}: {
  id?: string;
  period: string;
  title: string;
  org?: string;
  detail?: string;
  link?: RowLink;
}) {
  return (
    <article
      id={id}
      className={`grid scroll-mt-24 gap-1 border-b border-line py-5 md:grid-cols-[10rem_1fr_auto] md:gap-6 ${link ? "ix ix-row" : ""}`}
    >
      <p className="ix-no t-label pt-1 text-muted">{period}</p>
      <div>
        <h3 className="ix-title text-[1.0625rem] font-medium leading-snug text-ink">
          {title}
          {org ? <span className="font-normal text-ink-soft"> · {org}</span> : null}
        </h3>
        {detail ? <p className="mt-1 t-small text-ink-soft">{detail}</p> : null}
      </div>
      {link ? (
        <div className="t-label pt-1 md:text-right">
          {link.external ? (
            <a href={link.href} rel="noopener" className="ix-link link">
              {link.label}
              <span aria-hidden="true" className="ix-arrow ix-arrow-out ml-1">
                ↗
              </span>
              <span className="sr-only"> (external site)</span>
            </a>
          ) : (
            <Link href={link.href} className="ix-link link">
              {link.label}
              <span aria-hidden="true" className="ix-arrow ml-1">
                →
              </span>
            </Link>
          )}
        </div>
      ) : null}
    </article>
  );
}

export function InternshipRow({ item }: { item: Internship }) {
  return (
    <ExperienceRow
      period={item.periodShort}
      title={item.role}
      org={item.org}
      link={{
        href: item.entry.href,
        label: (
          <>
            Nº {item.entry.no}
            <span className="sr-only">: read the case study</span>
          </>
        ),
      }}
    />
  );
}

/** Essay card: the whole card links to the essay on its platform. */
export function EssayCard({ essay }: { essay: Essay }) {
  return (
    <article className="ix flex h-full flex-col border border-line bg-surface p-6 sm:p-7">
      <p className="ix-no t-label text-muted">
        {essay.platform}
        {essay.date ? (
          <>
            {" · "}
            <time dateTime={essay.dateISO}>{essay.date}</time>
          </>
        ) : null}
      </p>
      <h3 className="ix-title t-h3 mt-3">{essay.title}</h3>
      <p className="mt-2 t-small text-ink-soft">{essay.summary}</p>
      <blockquote className="mt-5 border-l-2 border-accent pl-4 font-serif text-[1.1875rem] italic leading-snug text-ink">
        <p>“{essay.quote}”</p>
      </blockquote>
      <p className="mt-auto pt-6">
        <a href={essay.href} rel="noopener" className="ix-link link">
          Read on {essay.platform}
          <span aria-hidden="true" className="ix-arrow ix-arrow-out ml-1">
            ↗
          </span>
          <span className="sr-only"> (external site): {essay.title}</span>
        </a>
      </p>
    </article>
  );
}
