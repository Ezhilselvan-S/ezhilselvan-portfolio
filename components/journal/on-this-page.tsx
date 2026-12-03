"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Case-study contents.
 * - Desktop (lg+): sticky rail; an accent marker and a "03 / 08" counter show the section in view.
 * - Mobile: a sticky "Contents" bar under the header that names the current section and
 *   expands into the full list (native <details>, so it works without JavaScript).
 */
export function OnThisPage({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  const activeIndex = items.findIndex((i) => i.id === active);
  const current = activeIndex >= 0 ? items[activeIndex] : null;

  const list = (onPick?: (e: React.MouseEvent<HTMLAnchorElement>) => void) => (
    <ol className="border-l border-line">
      {items.map((item, i) => {
        const isActive = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onPick}
              aria-current={isActive ? "location" : undefined}
              className={`toc-item group flex min-h-10 items-baseline gap-3 py-1.5 pl-4 text-[0.9375rem] leading-snug transition-colors duration-200 hover:text-accent-strong ${
                isActive ? "text-ink" : "text-ink-soft"
              }`}
            >
              <span className={`t-label transition-colors duration-200 ${isActive ? "text-accent" : "text-muted group-hover:text-accent"}`}>
                {pad(i + 1)}
              </span>
              <span>{item.label}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details
        className="group/toc sticky top-16 z-30 -mx-5 mb-10 border-y border-line bg-paper/95 px-5 backdrop-blur-[2px] sm:-mx-8 sm:px-8 md:-mx-10 md:px-10 lg:hidden"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
          <span className="t-label text-ink">Contents</span>
          {current ? (
            <span className="min-w-0 truncate text-[0.9375rem] text-ink-soft">
              <span className="t-label mr-2 text-accent">
                {pad(activeIndex + 1)} / {pad(items.length)}
              </span>
              {current.label}
            </span>
          ) : null}
          <span aria-hidden="true" className="ml-auto text-accent transition-transform duration-200 group-open/toc:rotate-180">
            ▾
          </span>
        </summary>
        <nav aria-label="On this page" className="max-h-[60vh] overflow-y-auto pb-4 pt-1">
          {list((e) => {
            // Collapse the mobile list after a section is chosen.
            const details = e.currentTarget.closest("details");
            if (details) details.open = false;
          })}
        </nav>
      </details>
      <nav aria-label="On this page" className="sticky top-24 hidden lg:block">
        <p className="t-label mb-4 flex items-baseline justify-between text-muted">
          <span>On this page</span>
          <span className="text-accent" aria-hidden="true">
            {activeIndex >= 0 ? `${pad(activeIndex + 1)} / ${pad(items.length)}` : ""}
          </span>
        </p>
        {list()}
      </nav>
    </>
  );
}
