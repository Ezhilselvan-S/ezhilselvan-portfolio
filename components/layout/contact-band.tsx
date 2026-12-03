import { contactProfiles, site } from "@/content/site";
import { publishableAll } from "@/content/types";
import { CopyEmail } from "@/components/ui/copy-email";

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

/** Dark contact band, present on every page; target of the "Contact" nav item. */
export function ContactBand() {
  const profiles = publishableAll(contactProfiles, "contactProfiles");
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16 bg-band text-band-text">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-6 lg:py-28">
        <div className="lg:col-span-5">
          <p className="t-label text-band-accent">Contact</p>
          <h2 id="contact-heading" className="t-h2 mt-4">
            Get in touch
          </h2>
          <p className="mt-4 max-w-[40ch] text-band-text/90">For research, internship or collaboration enquiries:</p>
          <div className="mt-6 flex flex-col items-start gap-4">
            <a
              href={`mailto:${site.email}`}
              className="draw-underline inline-flex min-h-12 items-center break-all font-serif text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] text-band-text [--u-base:rgb(201_162_127_/_0.55)] hover:text-band-accent focus-visible:text-band-accent"
            >
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="t-label border-b border-band-text/30 pb-3 text-band-text/80">Elsewhere</h3>
          <ul aria-label="Profiles">
            {profiles.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  rel="noopener"
                  className="group flex min-h-14 items-baseline justify-between gap-4 border-b border-band-text/15 py-3 transition-colors duration-200 hover:border-band-accent/60 focus-visible:border-band-accent/60"
                >
                  <span className="font-serif text-[1.25rem] text-band-text transition-colors duration-200 group-hover:text-band-accent group-focus-visible:text-band-accent">
                    {p.label}
                  </span>
                  <span className="t-label flex items-baseline gap-2 text-band-text/85">
                    <span className="hidden sm:inline">{host(p.href)}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block text-band-accent transition-transform duration-200 ease-[var(--ease-journal)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-focus-visible:translate-x-[3px] group-focus-visible:-translate-y-[3px]"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="sr-only"> (external site)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
