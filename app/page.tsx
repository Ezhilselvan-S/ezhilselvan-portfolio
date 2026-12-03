import Image from "next/image";
import Link from "next/link";
import { FieldDiagram } from "@/components/content/field-diagram";
import { EssayCard, ExperienceRow, InternshipRow } from "@/components/content/cards";
import { EntryIndex } from "@/components/journal/entry-index";
import { FieldTags } from "@/components/journal/field-tags";
import { StarDivider } from "@/components/journal/notes";
import { ButtonLink } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Reveal } from "@/components/ui/reveal";
import { entries, indexExtras } from "@/content/entries";
import { credential, internships, schoolLeadership, veritas } from "@/content/experience";
import { intro, method, questions } from "@/content/home";
import { site } from "@/content/site";
import { publishable, publishableAll } from "@/content/types";
import { cricket, essays, ezhilTalks, reading } from "@/content/writing";
import headshot from "@/public/images/portrait/headshot.jpg";
import { jsonLdScript, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ description: site.description, path: "/" });

function SectionLabel({ id, children, more }: { id: string; children: React.ReactNode; more?: { href: string; label: string } }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
      <h2 id={id} className="t-label text-ink">
        {children}
      </h2>
      {more ? (
        <Link href={more.href} className="link arrow-link t-small inline-flex min-h-8 items-center">
          {more.label} <span className="arrow" aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const work = publishableAll(entries, "entries");
  const extras = publishableAll(indexExtras, "indexExtras");
  const edu = publishable(site.education, "site.education");
  const [goodLife, ...otherWork] = work;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(personJsonLd())} />

      {/* §1 Hero: The Open Notebook */}
      <section aria-labelledby="hero-name" className="wrap pt-12 pb-16 md:pt-20 lg:pt-24 lg:pb-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="t-label rise-fade flex flex-wrap items-center gap-x-2.5 gap-y-1 text-accent" style={{ "--i": 0 } as React.CSSProperties}>
              {site.kicker.split(" · ").map((part, i) => (
                <span key={part} className="inline-flex items-center gap-x-2.5">
                  {i > 0 ? (
                    <>
                      <span className="sr-only">·</span>
                      <span aria-hidden="true" className="text-[0.625rem] text-line-strong">
                        ✦
                      </span>
                    </>
                  ) : null}
                  {part}
                </span>
              ))}
            </p>
            <h1 id="hero-name" className="t-display mt-6 text-ink">
              <span className="rise block" style={{ "--i": 0 } as React.CSSProperties}>
                Ezhilselvan
              </span>
              <span className="rise block" style={{ "--i": 1 } as React.CSSProperties}>
                Haridoss
              </span>
            </h1>
            <p className="t-lede rise mt-8 max-w-[30ch] text-ink" style={{ "--i": 2 } as React.CSSProperties}>
              {site.tagline}
            </p>
            <p className="rise-fade mt-6 max-w-[48ch] text-ink-soft" style={{ "--i": 3 } as React.CSSProperties}>
              {edu.degree}, {edu.institution}. Projects in wellbeing research, multilingual social-media analysis and
              credit-risk modelling.
            </p>
            <div className="rise-fade mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ "--i": 4 } as React.CSSProperties}>
              <ButtonLink href={`/work/${goodLife?.slug}`}>
                Read Nº 01: The Good Life Project{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </ButtonLink>
              <Link href="/about" className="link arrow-link inline-flex min-h-11 items-center">
                About{" "}
                <span aria-hidden="true" className="arrow ml-1">
                  →
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <EntryIndex entries={work} extras={extras} heading="Index of entries" headingId="index-heading" compact animate />
          </div>
        </div>
        <div className="double-rule mt-16 lg:mt-20" aria-hidden="true" />
      </section>

      {/* §2 Introduction */}
      <section aria-labelledby="intro-heading" className="wrap pb-24 lg:pb-32">
        <StarDivider className="mb-12" />
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <figure className="md:col-span-3 lg:col-span-2">
            <div className="w-24 border border-line-strong bg-note p-1.5 md:w-full md:max-w-[168px]">
              <Image
                src={headshot}
                alt="Ezhilselvan Haridoss, formal portrait in a dark suit and red tie"
                sizes="(min-width: 768px) 168px, 96px"
                placeholder="blur"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="t-label mt-3 text-muted">{site.name}</figcaption>
          </figure>
          <div className="md:col-span-9 lg:col-span-7 lg:col-start-4">
            <p className="t-label text-accent">Introduction</p>
            <h2 id="intro-heading" className="t-h2 mt-3">
              {intro.heading}
            </h2>
            <p className="t-body-lg mt-6 measure">
              I&apos;m an undergraduate at {edu.institution} ({edu.period}; CGPA {edu.cgpa} {edu.cgpaNote}).{" "}
              {intro.paragraphs[0]}
            </p>
            <p className="t-body-lg mt-4 measure text-ink-soft">{intro.paragraphs[1]}</p>
            <p className="mt-6">
              <Link href="/about" className="link arrow-link">
                More about me <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* §3 Selected Work */}
      <section aria-labelledby="work-heading" className="wrap pb-24 lg:pb-32">
        <SectionLabel id="work-heading" more={{ href: "/work", label: "All work" }}>
          Selected work
        </SectionLabel>
        <ol>
          {goodLife ? (
            <li className="ix ix-row grid gap-10 border-b border-line py-12 lg:grid-cols-12 lg:gap-6">
              <article className="lg:col-span-7" aria-labelledby="w-01">
                <p className="ix-no t-label-lg text-accent">Nº {goodLife.no}</p>
                <h3 id="w-01" className="t-h1 mt-3">
                  <Link href={`/work/${goodLife.slug}`} className="ix-link ix-title">
                    {goodLife.title}
                  </Link>
                </h3>
                <p className="t-lede mt-5 text-ink">{goodLife.question}</p>
                <p className="t-label mt-5 text-muted">
                  Individual · course project · {goodLife.periodShort}
                </p>
                <p className="mt-4 measure text-ink-soft">{goodLife.summary}</p>
                <FieldTags fields={goodLife.fields} className="mt-5 block" />
                <p className="mt-6 text-accent" aria-hidden="true">
                  <span className="underline decoration-line-strong underline-offset-[3px]">Read the entry</span>{" "}
                  <span className="ix-arrow">→</span>
                </p>
              </article>
              <div className="flex items-center justify-center border border-line bg-surface p-8 transition-colors duration-200 lg:col-span-5">
                <FieldDiagram size="compact" />
              </div>
            </li>
          ) : null}
          {otherWork.map((e) => (
            <li key={e.slug} className="ix ix-row grid gap-4 border-b border-line py-10 lg:grid-cols-12 lg:gap-6">
              <article className="lg:col-span-8" aria-labelledby={`w-${e.no}`}>
                <p className="ix-no t-label-lg text-accent">Nº {e.no}</p>
                <h3 id={`w-${e.no}`} className="t-h2 mt-3">
                  <Link href={`/work/${e.slug}`} className="ix-link ix-title">
                    {e.title}
                  </Link>
                </h3>
                <p className="t-lede mt-4 text-[1.25rem] text-ink">{e.question}</p>
                <p className="mt-4 measure text-ink-soft">{e.summary}</p>
                <p className="mt-5 text-accent" aria-hidden="true">
                  <span className="underline decoration-line-strong underline-offset-[3px]">Read the entry</span>{" "}
                  <span className="ix-arrow">→</span>
                </p>
              </article>
              <div className="lg:col-span-4 lg:pt-10 lg:text-right">
                <FieldTags fields={e.fields} className="block" />
                <p className="t-label mt-2 text-muted">
                  {e.ownership} · {e.org?.replace(" Pvt. Ltd.", "")} · {e.periodShort}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* §4 Research & Thinking */}
      <Reveal className="wrap pb-24 lg:pb-32">
        <section aria-labelledby="method-heading" className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="method-heading" className="t-label border-b border-ink pb-3 text-ink">
              {method.heading}
            </h2>
            <ol className="mt-2">
              {method.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-2 border-b border-line py-5">
                  <span className="t-label-lg pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-[1.3125rem] leading-snug">{step.title}</span>
                    <span className="mt-1 block t-small text-ink-soft">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="t-label border-b border-ink pb-3 text-ink">{questions.heading}</h2>
            <ul className="mt-2">
              {questions.items.map((q) => (
                <li key={q.text}>
                  <Link href={q.href} className="ix ix-row flex items-baseline justify-between gap-4 border-b border-line py-5">
                    <span>
                      <span className="ix-title block font-serif text-[1.25rem] italic leading-snug">{q.text}</span>
                      <span className="ix-no t-label mt-2 block text-muted">{q.ref}</span>
                    </span>
                    <span aria-hidden="true" className="ix-arrow ix-arrow-dim text-accent">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* §5 Experience & Leadership */}
      <Reveal className="wrap pb-24 lg:pb-32">
        <section aria-labelledby="exp-heading">
          <SectionLabel id="exp-heading" more={{ href: "/experience", label: "Full details" }}>
            Experience &amp; leadership
          </SectionLabel>
          {publishableAll(internships, "internships").map((item) => (
            <InternshipRow key={item.id} item={item} />
          ))}
          <ExperienceRow
            period={veritas.sinceShort}
            title={veritas.roles}
            org={veritas.name}
            detail={`${veritas.teamSize}-member student team`}
            link={{
              href: "/experience#veritas",
              label: (
                <>
                  Details<span className="sr-only"> about Veritas</span>
                </>
              ),
            }}
          />
          <ExperienceRow
            period={schoolLeadership.year}
            title={schoolLeadership.role}
            org={schoolLeadership.school}
            detail={schoolLeadership.detail}
          />
          <ExperienceRow
            period="Certificate"
            title={credential.title}
            org={`${credential.issuer} (${credential.platform})`}
            link={{
              href: credential.link.href,
              external: true,
              label: (
                <>
                  Credential<span className="sr-only">: {credential.title}</span>
                </>
              ),
            }}
          />
        </section>
      </Reveal>

      {/* §6 Writing & Ideas */}
      <Reveal className="wrap pb-24 lg:pb-32">
        <section aria-labelledby="writing-heading">
          <SectionLabel id="writing-heading" more={{ href: "/writing", label: "Writing & ideas" }}>
            Writing &amp; ideas
          </SectionLabel>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {publishableAll(essays, "essays").map((essay) => (
              <EssayCard key={essay.title} essay={essay} />
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-5">
            <span className="font-serif text-[1.25rem]">{ezhilTalks.name}</span>
            <span className="text-ink-soft">{ezhilTalks.short}, on {ezhilTalks.platform}.</span>
            <ExternalLink href={ezhilTalks.link.href}>{ezhilTalks.handle}</ExternalLink>
          </p>
        </section>
      </Reveal>

      {/* §7 Beyond the Classroom */}
      <Reveal className="wrap pb-24 lg:pb-32">
        <section aria-labelledby="beyond-heading">
          <SectionLabel id="beyond-heading" more={{ href: "/about#beyond", label: "More about me" }}>
            Beyond the classroom
          </SectionLabel>
          <div className="mt-2 grid md:grid-cols-3 md:gap-6">
            <div className="border-b border-line py-6 md:border-b-0">
              <h3 className="t-h3">{cricket.title}</h3>
              <p className="mt-2 t-small text-ink-soft">
                Represented Pondicherry in the Vijay Merchant Trophy, {cricket.seasons.map((s) => s.season).join(" and ")}.
              </p>
            </div>
            <div className="border-b border-line py-6 md:border-b-0">
              <h3 className="t-h3">{ezhilTalks.name}</h3>
              <p className="mt-2 t-small text-ink-soft">A personal Instagram project on everyday habits, philosophy and neuroscience.</p>
            </div>
            <div className="py-6">
              <h3 className="t-h3">{reading.title}</h3>
              <p className="mt-2 t-small text-ink-soft">{reading.text}</p>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
