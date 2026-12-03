import type { MetadataRoute } from "next";
import { entries } from "@/content/entries";
import { SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/experience", "/writing", "/about"];
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...entries.map((e) => ({
      url: `${SITE_URL}/work/${e.slug}`,
      changeFrequency: "yearly" as const,
      priority: e.no === "01" ? 0.9 : 0.8,
    })),
  ];
}
