import Link from "next/link";
import { EntryIndex } from "@/components/journal/entry-index";
import { StarDivider } from "@/components/journal/notes";
import { entries, indexExtras } from "@/content/entries";
import { publishableAll } from "@/content/types";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  const work = publishableAll(entries, "entries");
  const extras = publishableAll(indexExtras, "indexExtras");
  return (
    <div className="wrap pt-20 pb-28 lg:pt-28 lg:pb-36">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <p className="t-label text-accent">Error 404</p>
          <h1 className="t-h1 mt-4">This page isn&apos;t in the journal.</h1>
          <div className="double-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6 text-ink-soft">The link may be out of date, or the page may have moved.</p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link href="/" className="link arrow-link inline-flex min-h-11 items-center">
                Go to the homepage <span className="arrow ml-1" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link href="/work" className="link arrow-link inline-flex min-h-11 items-center">
                Browse the work <span className="arrow ml-1" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <a href="#contact" className="link arrow-link inline-flex min-h-11 items-center">
                Get in touch <span className="arrow ml-1" aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>
          <StarDivider className="mt-16" align="start" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <EntryIndex entries={work} extras={extras} heading="Or start with an entry" headingId="nf-index" compact />
        </div>
      </div>
    </div>
  );
}
