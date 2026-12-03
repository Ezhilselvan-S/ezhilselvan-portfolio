import Link from "next/link";
import { ExperienceRow } from "@/components/content/cards";
import { Continue } from "@/components/journal/continue";
import { ExternalLink } from "@/components/ui/external-link";
import { credential, internships, schoolLeadership, veritas } from "@/content/experience";
import { site } from "@/content/site";
import { publishable, publishableAll } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience & Leadership",
  description:
    "Internships at TOEHO AI Technology and APSI Technologies, co-founding and hosting Veritas: The SNUC Podcast, student leadership and education.",
  path: "/experience",
});

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-16">
      <h2 id={`${id}-heading`} className="t-label border-b border-ink pb-3 text-ink">
        {label}
      </h2>
      {children}
    </section>
  );
}

export default function ExperiencePage() {
  const jobs = publishableAll(internships, "internships");
  const v = publishable(veritas, "veritas");
  const spl = publishable(schoolLeadership, "schoolLeadership");
  const cred = publishable(credential, "credential");
  const edu = publishable(site.education, "site.education");

  return (
    <div className="wrap pt-14 pb-24 lg:pt-20 lg:pb-32">
      <header className="max-w-[60ch]">
        <p className="t-label text-accent">Experience</p>
        <h1 className="t-h1 mt-4">Experience &amp; Leadership</h1>
        <div className="double-rule mt-6" aria-hidden="true" />
        <p className="t-lede mt-6">Internships, student leadership and learning.</p>
      </header>

      <Block id="internships" label="Internships">
        {jobs.map((job) => (
          <article
            key={job.id}
            id={job.id}
            className="ix ix-row scroll-mt-24 border-b border-line py-8 md:grid md:grid-cols-[10rem_1fr] md:gap-6"
          >
            <p className="ix-no t-label pt-1.5 text-muted">{job.periodShort}</p>
            <div>
              <h3 className="ix-title t-h3">{job.role}</h3>
              <p className="mt-1 text-ink-soft">
                {job.org} · <span className="t-small">{job.period}</span>
              </p>
              <p className="mt-4 measure">{job.summary}</p>
              <p className="mt-4">
                <Link href={job.entry.href} className="ix-link link">
                  Read entry Nº {job.entry.no} <span className="ix-arrow" aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </article>
        ))}
        <p className="t-small mt-5 text-ink-soft">Internship certificates are available on request.</p>
      </Block>

      <Block id="leadership" label="Leadership">
        <article id={v.id} className="scroll-mt-24 border-b border-line py-8 md:grid md:grid-cols-[10rem_1fr] md:gap-6">
          <p className="t-label pt-1.5 text-muted">Since {v.since}</p>
          <div>
            <h3 className="t-h3">{v.name}</h3>
            <p className="mt-1 text-ink-soft">{v.roles}</p>
            <p className="mt-4 measure">
              A student-led podcast at Shiv Nadar University Chennai, co-founded with {v.coFounder} and co-led with{" "}
              {v.coClubHead} (Co-Club Head). The team has {v.teamSize} members.
            </p>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div>
                <h4 className="t-label text-muted">Responsibilities</h4>
                <ul className="mt-3 space-y-2">
                  {v.responsibilities.map((r) => (
                    <li key={r} className="relative pl-5">
                      <span aria-hidden="true" className="absolute left-0 top-[0.25em] text-[0.7em] text-accent">
                        ✦
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="t-label text-muted">Three pillars</h4>
                <ol className="mt-3 space-y-2">
                  {v.pillars.map((p, i) => (
                    <li key={p} className="grid grid-cols-[2rem_1fr]">
                      <span className="t-label pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <ExternalLink href={v.link.href}>Watch Veritas on YouTube</ExternalLink>
              <Link href="/writing#conversations" className="link arrow-link">
                More in Writing &amp; ideas <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </article>
        <div id={spl.id} className="scroll-mt-24">
          <ExperienceRow period={spl.year} title={spl.role} org={spl.school} detail={spl.detail} />
        </div>
      </Block>

      <Block id="learning" label="Learning">
        <div id={cred.id} className="scroll-mt-24">
          <ExperienceRow
            period="Certificate"
            title={cred.title}
            org={cred.issuer}
            detail={`Completed on ${cred.platform}`}
            link={{ href: cred.link.href, external: true, label: "View credential" }}
          />
        </div>
      </Block>

      <Block id="education" label="Education">
        <article id="education" className="scroll-mt-24 border-b border-line py-8 md:grid md:grid-cols-[10rem_1fr] md:gap-6">
          <p className="t-label pt-1.5 text-muted">{edu.period}</p>
          <div>
            <h3 className="t-h3">{edu.institution}</h3>
            <p className="mt-1 text-ink">{edu.degree}</p>
            <p className="mt-3 t-small text-ink-soft">
              CGPA {edu.cgpa} ({edu.cgpaNote})
            </p>
            <p className="mt-4">
              <Link href="/work/the-good-life-project" className="link arrow-link">
                Course project: The Good Life Project (Nº 01) <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </article>
      </Block>

      <Continue
        className="mt-20"
        items={[
          { href: "/work", kicker: "The journal", title: "Read the work" },
          { href: "/writing", kicker: "Writing", title: "Essays & conversations" },
          { href: "/about", kicker: "About", title: "Beyond the classroom" },
        ]}
      />
    </div>
  );
}
