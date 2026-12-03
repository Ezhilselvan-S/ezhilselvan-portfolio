import { entries, getEntry } from "@/content/entries";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Journal entry by Ezhilselvan Haridoss";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry(slug);
  return renderOgCard({
    kicker: entry ? `Nº ${entry.no} · ${entry.fields.join(" · ")}` : "Journal entry",
    title: entry?.title ?? "Ezhilselvan Haridoss",
    subtitle: entry?.question,
  });
}
