import Link from "next/link";
import { Continue } from "@/components/journal/continue";
import { Reveal } from "@/components/ui/reveal";
import { entries } from "@/content/entries";
import { method } from "@/content/home";
import { publishableAll } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Three journal entries: an individual research project on philosophy and wellbeing data, and two internships in social-media analytics and credit-risk modelling.",
  path: "/work",
});

export default function WorkPage() {
  const work = publishableAll(entries, "entries");
  return (
    <div className="wrap pt-14 pb-24 lg:pt-20 lg:pb-32">
      <header className="max-w-[60ch]">
        <p className="t-label text-accent">The journal</p>
        <h1 className="t-h1 mt-4">Work</h1>
        <div className="double-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6 text-ink">
          Three entries: an individual research project and two internships, each organised around a question.
        </p>
      </header>

      <section aria-labelledby="entries-heading" className="mt-14">
        <h2 id="entries-heading" className="sr-only">
          Entries
        </h2>
        <ol className="border-t border-ink">
          {work.map((e) => (
            <li key={e.slug} className="ix ix-row grid gap-3 border-b border-line py-8 md:grid-cols-[5rem_1fr_14rem] md:gap-6">
              <span className="ix-no t-label-lg text-accent">Nº {e.no}</span>
              <div>
                <h3 className="t-h2">
                  <Link href={`/work/${e.slug}`} className="ix-link ix-title">
                    {e.title}
                  </Link>
                </h3>
                <p className="mt-3 font-serif text-[1.1875rem] italic leading-snug text-ink">{e.question}</p>
                <p className="mt-3 measure text-ink-soft">{e.summary}</p>
              </div>
              <div className="md:text-right">
                <span className="t-label block text-ink-soft">{e.fields.join(" · ")}</span>
                <span className="t-label mt-2 block text-muted">
                  {e.ownership} · {e.periodShort}
                </span>
                <span className="ix-arrow ix-arrow-dim mt-3 block text-[1.25rem] text-accent" aria-hidden="true">
                  →
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Reveal className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-6">
        <section aria-labelledby="approach-heading" className="lg:col-span-6">
          <h2 id="approach-heading" className="t-label border-b border-ink pb-3">
            {method.heading}
          </h2>
          <ol>
            {method.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-2 border-b border-line py-5">
                <span className="t-label-lg pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-[1.3125rem] leading-snug">{s.title}</span>
                  <span className="mt-1 block t-small text-ink-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="ai-heading" className="lg:col-span-5 lg:col-start-8">
          <h2 id="ai-heading" className="t-label border-b border-ink pb-3">
            How I use AI tools
          </h2>
          <div className="mt-5 border-l-2 border-line-strong bg-note px-5 py-5 text-[1rem] leading-relaxed">
            <p>
              I use AI tools (Antigravity and Claude) to support pipeline execution and complex coding. Each entry
              states which parts were my own work, which were shared with a teammate, and which were AI-assisted.
            </p>
          </div>
        </section>
      </Reveal>

      <Continue
        className="mt-20"
        items={[
          { href: "/experience", kicker: "Experience", title: "Internships & leadership" },
          { href: "/writing", kicker: "Writing", title: "Essays & conversations" },
          { href: "/about", kicker: "About", title: "About me" },
        ]}
      />
    </div>
  );
}

