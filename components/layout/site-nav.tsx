"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav, site } from "@/content/site";

function isCurrent(pathname: string, href: string) {
  if (href.startsWith("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Primary navigation. Desktop: inline links. Mobile (<768px): a "Menu" button that opens
 * a full-height native <dialog> (focus trap, Esc to close, focus returned to the trigger).
 */
export function SiteNav() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close the sheet after navigating.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <nav aria-label="Primary" className="hidden md:block">
        <ul className="flex items-center gap-7">
          {nav.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`nav-link inline-flex min-h-11 items-center text-[0.9375rem] transition-colors duration-150 hover:text-accent-strong ${
                    current ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="t-label inline-flex min-h-11 items-center rounded-[2px] border border-line-strong px-4 md:hidden"
      >
        Menu
      </button>

      <dialog
        ref={dialogRef}
        className="menu-sheet md:hidden"
        aria-label="Site menu"
        onClose={() => triggerRef.current?.focus()}
      >
        <div className="wrap flex h-full flex-col py-5">
          <div className="flex items-center justify-between">
            <span className="t-label text-muted">Menu</span>
            <button
              type="button"
              onClick={close}
              className="t-label inline-flex min-h-11 items-center rounded-[2px] border border-line-strong px-4"
            >
              Close
            </button>
          </div>
          <div className="double-rule mt-5" aria-hidden="true" />
          <nav aria-label="Primary (mobile)" className="mt-6">
            <ul>
              {nav.map((item, i) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href} className="sheet-item" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current ? "page" : undefined}
                      className="ix ix-row flex min-h-14 items-baseline gap-4 border-b border-line py-3"
                    >
                      <span className="ix-no t-label-lg text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className={`ix-title t-h2 ${current ? "text-accent-strong" : ""}`}>{item.label}</span>
                      <span className="ix-arrow ix-arrow-dim ml-auto text-accent" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="sheet-item mt-auto pt-8 t-small text-ink-soft" style={{ "--i": nav.length } as React.CSSProperties}>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
