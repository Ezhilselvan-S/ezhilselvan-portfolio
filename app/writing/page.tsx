import { EssayCard } from "@/components/content/cards";
import { PullQuote } from "@/components/journal/notes";
import Link from "next/link";
import { Continue } from "@/components/journal/continue";
import { ExternalLink } from "@/components/ui/external-link";
import { veritas } from "@/content/experience";
import { publishable, publishableAll } from "@/content/types";
import { essays, ezhilTalks } from "@/content/writing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Writing & Ideas",
  description:
    "Essays on Substack and Medium about discipline, growth and everyday choices, plus ezhil.talks on Instagram and Veritas: The SNUC Podcast.",
  path: "/writing",
});

export default function WritingPage() {
  const list = publishableAll(essays, "essays");
  const talks = publishable(ezhilTalks, "ezhilTalks");
  const v = publishable(veritas, "veritas");
  const featured = list[0];

  return (
    <div className="wrap pt-14 pb-24 lg:pt-20 lg:pb-32">
      <header className="max-w-[60ch]">
        <p className="t-label text-accent">Writing</p>
        <h1 className="t-h1 mt-4">Writing &amp; Ideas</h1>
        <div className="double-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6">
          Essays on discipline, growth and everyday choices, plus a podcast and a personal content project.
        </p>
      </header>

      {featured ? (
        <div className="mt-14 max-w-[44rem]">
          <PullQuote quote={featured.quote} cite={`${featured.title} · ${featured.platform}`} href={featured.href} />
        </div>
      ) : null}

      <section aria-labelledby="essays-heading" className="mt-16">
        <h2 id="essays-heading" className="t-label border-b border-ink pb-3">
          Essays
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {list.map((e) => (
            <EssayCard key={e.title} essay={e} />
          ))}
        </div>
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-6">
        <section aria-labelledby="talks-heading">
          <h2 id="talks-heading" className="t-label border-b border-ink pb-3">
            {talks.name}
          </h2>
          <p className="t-label mt-5 text-muted">
            {talks.platform} · {talks.handle}
          </p>
          <p className="mt-3 measure">{talks.description}</p>
          <p className="mt-4">
            <ExternalLink href={talks.link.href}>Follow {talks.handle} on Instagram</ExternalLink>
          </p>
        </section>
        <section id="conversations" aria-labelledby="conversations-heading" className="scroll-mt-24">
          <h2 id="conversations-heading" className="t-label border-b border-ink pb-3">
            Conversations
          </h2>
          <p className="t-label mt-5 text-muted">YouTube · {v.name}</p>
          <p className="mt-3 measure">
            {v.name} is a student-led podcast that I co-founded and host, built on three pillars: information and
            communication, connecting like-minded minds, and exploring the unexplored sides of people.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <ExternalLink href={v.link.href}>Watch Veritas on YouTube</ExternalLink>
            <Link href="/experience#veritas" className="link arrow-link">
              Team &amp; role <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      </div>

      <Continue
        className="mt-20"
        items={[
          { href: "/about", kicker: "About", title: "Who's writing" },
          { href: "/work/the-good-life-project", kicker: "Nº 01", title: "The Good Life Project" },
          { href: "/experience#veritas", kicker: "Leadership", title: "Veritas: The SNUC Podcast" },
        ]}
      />
    </div>
  );
}
