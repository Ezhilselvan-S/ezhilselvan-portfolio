import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetaStrip } from "@/components/journal/meta-strip";
import { OnThisPage } from "@/components/journal/on-this-page";
import { PrevNextEntry } from "@/components/journal/case-parts";
import { ExternalLink } from "@/components/ui/external-link";
import { entries, getAdjacent, getEntry } from "@/content/entries";
import { publishable, publishableAll } from "@/content/types";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return pageMetadata({
    title: `Nº ${entry.no} · ${entry.title}`,
    description: entry.seoDescription,
    path: `/work/${slug}`,
    image: { url: `/work/${slug}/opengraph-image`, alt: `Nº ${entry.no}: ${entry.title}` },
  });
}

export default async function EntryPage({ params }: Props) {
  const { slug } = await params;
  const found = getEntry(slug);
  if (!found) notFound();
  const entry = publishable(found, `entry:${slug}`);
  const links = publishableAll(entry.links, `entry:${slug}.links`);
  const { prev, next } = getAdjacent(slug);
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);

  return (
    <article className="wrap pt-10 pb-24 lg:pt-16 lg:pb-32">
      <div className="read-progress" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: entry.title, path: `/work/${entry.slug}` },
          ]),
        )}
      />
      <nav aria-label="Breadcrumb" className="t-label text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="link-quiet">
              Home
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li>
            <Link href="/work" className="link-quiet">
              Work
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            Nº {entry.no}
          </li>
        </ol>
      </nav>

      <header className="mt-10 lg:grid lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-10">
          <p className="t-label-lg text-accent">Nº {entry.no}</p>
          <h1 className="t-h1 mt-3">{entry.title}</h1>
          <div className="double-rule mt-6 max-w-[40rem]" aria-hidden="true" />
          <p className="t-lede mt-6 max-w-[46ch] text-ink">{entry.question}</p>
        </div>
        <div className="mt-10 lg:col-span-12">
          <MetaStrip entry={entry} />
        </div>
      </header>

      <div className="mt-12 lg:grid lg:grid-cols-12 lg:gap-6">
        {/* `contents` below lg so the mobile Contents bar can stick for the length of the entry. */}
        <div className="contents lg:col-span-3 lg:block xl:col-span-2">
          <OnThisPage items={entry.sections} />
        </div>
        <div className="has-margin prose-journal lg:col-span-9 xl:col-span-10">
          <Body />
          <footer className="not-prose mt-12 space-y-3 border-t border-line pt-6 text-[1rem]">
            <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="t-label text-muted">Related</span>
              {entry.related.map((r) => (
                <Link key={r.href} href={r.href} className="link arrow-link">
                  {r.label} <span className="arrow" aria-hidden="true">→</span>
                </Link>
              ))}
            </p>
            {links.length ? (
              <p>
                <span className="t-label mr-3 text-muted">Links</span>
                {links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
            ) : null}
          </footer>
        </div>
      </div>

      <div className="mt-16">
        <PrevNextEntry prev={prev} next={next} />
      </div>
    </article>
  );
}
