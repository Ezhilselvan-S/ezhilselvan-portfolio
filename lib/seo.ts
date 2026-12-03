import type { Metadata } from "next";
import { SITE_URL, profiles, site } from "@/content/site";

const DEFAULT_OG = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

/**
 * Per-page metadata with canonical URL and Open Graph / Twitter cards.
 * A page-level `openGraph` object replaces the parent's, so the default brand card is
 * referenced explicitly. Case studies pass their own generated card via `image`.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const og = image ? { ...DEFAULT_OG, ...image } : DEFAULT_OG;
  return {
    title: title ?? { absolute: `${site.name} · Economics, Data & Research` },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: title ? `${title} · ${site.name}` : site.name,
      description,
      locale: "en_IN",
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} · ${site.name}` : site.name,
      description,
      images: [og.url],
    },
  };
}

/** JSON-LD Person (Home, About). Only user-confirmed facts; no invented titles or credentials. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: SITE_URL,
    email: `mailto:${site.email}`,
    description: site.description,
    jobTitle: "Undergraduate student",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: site.education.institution,
    },
    address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
    knowsLanguage: site.languages.items,
    sameAs: [profiles.linkedin.href, profiles.instagram.href],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
