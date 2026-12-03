import Link from "next/link";
import { Monogram } from "@/components/brand/monogram";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="border-t border-line bg-paper">
      <div className="wrap flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="h-5 w-auto text-ink" />
          <p className="t-small text-ink-soft">
            © {year} {site.name}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav
              .filter((n) => !n.href.startsWith("#"))
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-quiet inline-flex min-h-11 items-center t-small text-ink-soft">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
        <p className="t-label text-muted">Set in Newsreader &amp; Hanken Grotesk</p>
      </div>
    </footer>
  );
}
