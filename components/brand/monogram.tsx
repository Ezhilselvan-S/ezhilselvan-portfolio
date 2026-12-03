import { LETTERS_PATH, MONOGRAM_VIEWBOX, STAR_24, STAR_PATH, SWOOSH_PATH } from "./marks";

/** Inline EH monogram. Decorative by default; pass `title` to make it meaningful. */
export function Monogram({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={MONOGRAM_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={LETTERS_PATH} fill="currentColor" />
      <path d={SWOOSH_PATH} className="fill-accent" />
      <path d={STAR_PATH} className="fill-accent" />
    </svg>
  );
}

/** The four-point star glyph used as a section divider and list marker. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d={STAR_24} fill="currentColor" />
    </svg>
  );
}
