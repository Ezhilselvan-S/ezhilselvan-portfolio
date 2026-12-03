import { site } from "@/content/site";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = `${site.name}: ${site.tagline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({ kicker: "A working journal", title: site.name, subtitle: site.tagline });
}
