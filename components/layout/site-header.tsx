import Link from "next/link";
import { Monogram } from "@/components/brand/monogram";
import { site } from "@/content/site";
import { SiteNav } from "./site-nav";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only-focusable fixed left-4 top-3 z-50 rounded-[2px] bg-ink px-4 py-2 text-paper"
    >
      Skip to content
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper no-print">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-ink" aria-label={`${site.name}, home`}>
          <Monogram className="h-7 w-auto" />
          <span className="hidden font-serif text-[1.0625rem] tracking-[-0.005em] sm:inline">{site.name}</span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
