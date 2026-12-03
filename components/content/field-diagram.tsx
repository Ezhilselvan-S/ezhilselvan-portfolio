import { STAR_24 } from "@/components/brand/marks";

/**
 * Philosophy ↔ Economics ↔ Data diagram for The Good Life Project.
 * A conceptual diagram (no data). Always captioned as a diagram; never presented
 * as one of the project's Tableau dashboards.
 */
export function FieldDiagram({ size = "full" }: { size?: "full" | "compact" }) {
  const compact = size === "compact";
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 360 260"
        role="img"
        aria-labelledby="field-diagram-title field-diagram-desc"
        className={`h-auto w-full ${compact ? "max-w-[300px]" : "max-w-[440px]"}`}
      >
        <title id="field-diagram-title">Diagram: how the project connects three fields</title>
        <desc id="field-diagram-desc">
          Three labelled points (Philosophy at the top, Economics at the lower left and Data at the lower right) joined
          by lines. Philosophy to Data: classical texts analysed as data. Economics to Data: wellbeing survey statistics.
          Philosophy to Economics: the question of a good life. A star marks the project at the centre.
        </desc>
        {/* edges */}
        <g className="stroke-line-strong" strokeWidth="1" fill="none">
          <line x1="180" y1="44" x2="62" y2="212" />
          <line x1="180" y1="44" x2="298" y2="212" />
          <line x1="62" y1="212" x2="298" y2="212" />
        </g>
        <g className="stroke-line" strokeWidth="1" strokeDasharray="3 4">
          <line x1="180" y1="44" x2="180" y2="150" />
          <line x1="62" y1="212" x2="180" y2="150" />
          <line x1="298" y1="212" x2="180" y2="150" />
        </g>
        {/* nodes */}
        <g className="fill-paper stroke-ink" strokeWidth="1.25">
          <circle cx="180" cy="44" r="6" />
          <circle cx="62" cy="212" r="6" />
          <circle cx="298" cy="212" r="6" />
        </g>
        {/* centre star */}
        <path d={STAR_24} transform="translate(168 138)" className="fill-accent" />
        {/* node labels */}
        <g className="fill-ink" style={{ fontFamily: "var(--font-serif)" }} fontSize="19" textAnchor="middle">
          <text x="180" y="24">Philosophy</text>
          <text x="62" y="244">Economics</text>
          <text x="298" y="244">Data</text>
        </g>
        {/* edge labels */}
        {!compact ? (
          <g className="fill-ink-soft" style={{ fontFamily: "var(--font-mono)" }} fontSize="9.5" letterSpacing="0.06em">
            <text x="262" y="118" textAnchor="start">TEXTS AS DATA</text>
            <text x="98" y="118" textAnchor="end">THE GOOD LIFE</text>
            <text x="180" y="230" textAnchor="middle">WELLBEING STATISTICS</text>
          </g>
        ) : null}
      </svg>
      <figcaption className="t-label mt-3 text-muted">Diagram · how the project connects three fields</figcaption>
    </figure>
  );
}
