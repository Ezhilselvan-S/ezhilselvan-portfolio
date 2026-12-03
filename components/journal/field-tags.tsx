/** Mono uppercase field tags: "PHILOSOPHY · ECONOMICS · DATA". Plain text, not controls. */
export function FieldTags({ fields, className = "" }: { fields: readonly string[]; className?: string }) {
  return (
    <span className={`t-label text-ink-soft ${className}`}>
      <span className="sr-only">Fields: </span>
      {fields.join(" · ")}
    </span>
  );
}
