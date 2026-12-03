import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/external-link";
import { about } from "@/content/home";
import { profiles, site } from "@/content/site";
import { publishable } from "@/content/types";
import { cricket, ezhilTalks, reading } from "@/content/writing";
import portrait from "@/public/images/portrait/about-portrait.jpg";
import portraitAlt from "@/public/images/portrait/about-portrait-alt.jpg";
import { Continue } from "@/components/journal/continue";
import { jsonLdScript, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Ezhilselvan Haridoss: Economics undergraduate at Shiv Nadar University Chennai with Data Science as a minor, Vijay Merchant Trophy cricketer for Pondicherry, and writer.",
  path: "/about",
});

export default function AboutPage() {
  const edu = publishable(site.education, "site.education");
  const c = publishable(cricket, "cricket");
  const r = publishable(reading, "reading");
  const t = publishable(ezhilTalks, "ezhilTalks");
  const a = publishable(about, "about");
  const langs = publishable(site.languages, "site.languages");

  return (
    <div className="wrap pt-14 pb-24 lg:pt-20 lg:pb-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(personJsonLd())} />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <header className="lg:col-span-7">
          <p className="t-label text-accent">About</p>
          <h1 className="t-h1 mt-4">{site.name}</h1>
          <div className="double-rule mt-6" aria-hidden="true" />
          <p className="t-lede mt-6">{site.tagline}</p>
          {a.paragraphs.map((p) => (
            <p key={p} className="t-body-lg mt-6 measure">
              {p}
            </p>
          ))}
          <p className="mt-8">
            <ExternalLink href={publishable(profiles.resume, "profiles.resume").href} className="link arrow-link inline-flex min-h-11 items-center">
              View my résumé (PDF)
            </ExternalLink>
          </p>
        </header>
        {/*
          Two frames from the same evening shoot: the original portrait stays primary;
          the alternate angle sits lower-left on a paper mat, overlapping the primary's corner.
        */}
        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto max-w-[460px] pb-[18%] sm:max-w-[520px] lg:mx-0 lg:ml-auto">
            <div className="ml-auto w-[78%] border border-line">
              <Image
                src={portrait}
                alt="Ezhilselvan Haridoss in a navy suit, outdoors in the evening"
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 400px, 78vw"
                placeholder="blur"
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[42%] border border-line-strong bg-paper p-1.5 shadow-[0_18px_36px_-24px_rgb(52_56_47_/_0.55)] sm:p-2">
              <Image
                src={portraitAlt}
                alt="Ezhilselvan Haridoss from another angle, looking to one side, in the same navy blazer and pink shirt"
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 220px, 42vw"
                placeholder="blur"
                className="h-auto w-full"
              />
            </div>
          </div>
          <figcaption className="t-label mt-4 text-muted lg:text-right">{site.name}</figcaption>
        </figure>
      </div>

      <section aria-labelledby="education-heading" className="mt-20">
        <h2 id="education-heading" className="t-label border-b border-ink pb-3">
          Education
        </h2>
        <div className="border-b border-line py-6 md:grid md:grid-cols-[10rem_1fr] md:gap-6">
          <p className="t-label pt-1 text-muted">{edu.period}</p>
          <div>
            <p className="t-h3">{edu.institution}</p>
            <p className="mt-1">{edu.degree}</p>
            <p className="mt-2 t-small text-ink-soft">
              CGPA {edu.cgpa} ({edu.cgpaNote})
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="interests-heading" className="mt-16">
        <h2 id="interests-heading" className="t-label border-b border-ink pb-3">
          What I&apos;m curious about
        </h2>
        <dl className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {a.interests.map((i) => (
            <div key={i.title} className="border-b border-line py-5">
              <dt className="font-serif text-[1.3125rem]">{i.title}</dt>
              <dd className="mt-1 t-small text-ink-soft">{i.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="beyond" aria-labelledby="beyond-heading" className="mt-16 scroll-mt-24">
        <h2 id="beyond-heading" className="t-label border-b border-ink pb-3">
          Beyond the classroom
        </h2>
        <div className="grid gap-x-6 md:grid-cols-3">
          <div className="border-b border-line py-6">
            <h3 className="t-h3">{c.title}</h3>
            <p className="mt-2 t-small text-ink-soft">{c.text}</p>
            <ul className="mt-3 space-y-1">
              {c.seasons.map((s) => (
                <li key={s.season} className="t-label text-ink">
                  {s.season} · {s.venue}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-b border-line py-6">
            <h3 className="t-h3">{t.name}</h3>
            <p className="mt-2 t-small text-ink-soft">{t.description}</p>
            <p className="mt-3">
              <ExternalLink href={t.link.href}>{t.handle}</ExternalLink>
            </p>
          </div>
          <div className="border-b border-line py-6">
            <h3 className="t-h3">{r.title}</h3>
            <p className="mt-2 t-small text-ink-soft">{r.text}</p>
            <p className="mt-3">
              <Link href="/writing" className="link arrow-link">
                My essays <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="languages-heading" className="mt-16">
        <h2 id="languages-heading" className="t-label border-b border-ink pb-3">
          Languages
        </h2>
        <p className="mt-5">{langs.items.join(" · ")}</p>
      </section>

      <Continue
        className="mt-20"
        items={[
          { href: "/work", kicker: "The journal", title: "Read the work" },
          { href: "/experience", kicker: "Experience", title: "Internships & leadership" },
          { href: "/writing", kicker: "Writing", title: "Essays & conversations" },
        ]}
      />
    </div>
  );
}
