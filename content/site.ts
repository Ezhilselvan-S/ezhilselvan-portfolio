/**
 * Single source of truth for identity facts and external profiles.
 * Pages and components read from here; never repeat these strings elsewhere.
 *
 * Tracking parameters (utm_source, si, sharedUserId, lqvp) were removed from the
 * user-supplied URLs; the destinations are unchanged.
 */
import type { ExternalLinkItem } from "./types.ts";

/**
 * Production origin used for canonical URLs, sitemap and Open Graph.
 * A Vercel subdomain initially. Set SITE_URL in the Vercel project settings
 * to the real deployment URL (or a custom domain later); this is the only place to change.
 */
export const SITE_URL = (process.env.SITE_URL ?? "https://ezhilselvan-haridoss.vercel.app").replace(/\/$/, "");

export const site = {
  name: "Ezhilselvan Haridoss",
  tagline: "Exploring ideas at the intersection of people, data and markets.",
  // Hero eyebrow (user brief, Portfolio 2.0 Part 5). Replaces "A working journal · Chennai · 2026".
  kicker: "Curious by nature · Disciplined in practice · Always learning",
  location: "Chennai, India",
  email: "link2ezhil@gmail.com",
  education: {
    institution: "Shiv Nadar University Chennai",
    degree: "B.Sc. Economics with Data Science as a minor",
    period: "2025–2028",
    cgpa: "8.63",
    cgpaNote: "as of Semester 2",
    status: "user-confirmed",
    source: "Owner's confirmed brief §2",
  },
  languages: {
    items: ["English", "Tamil"],
    status: "source-supported",
    source: "Public LinkedIn profile",
  },
  description:
    "Ezhilselvan Haridoss is an Economics undergraduate at Shiv Nadar University Chennai, with Data Science as a minor. Exploring ideas at the intersection of people, data and markets.",
} as const;

export const profiles = {
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ezhilselvan-haridoss-16a57a35a",
    status: "user-confirmed",
    source: "Owner's confirmed brief §12",
  },
  instagram: {
    label: "Instagram",
    href: "https://www.instagram.com/ezhil.talks/",
    status: "user-confirmed",
    source: "Owner's confirmed brief §9, §12 (tracking parameters removed)",
  },
  veritas: {
    label: "Veritas on YouTube",
    href: "https://www.youtube.com/@snuc_veritas",
    status: "user-confirmed",
    source: "Owner's confirmed brief §6, §12 (tracking parameter removed)",
  },
  substack: {
    label: "Substack",
    href: "https://ezhilselvan.substack.com/p/youre-not-supposed-to-get-everything",
    status: "user-confirmed",
    source: "Owner's confirmed brief §10, §12",
  },
  medium: {
    label: "Medium",
    href: "https://medium.com/@link2ezhil/the-roi-of-personal-growth-0b4e74337ef1",
    status: "user-confirmed",
    source: "Owner's confirmed brief §10, §12 (sharing parameter removed)",
  },
  resume: {
    label: "Résumé (PDF)",
    href: "https://drive.google.com/file/d/1tRb671mLBM9qw7v4ChAbTPM5-02JQTRi/view",
    status: "user-confirmed",
    source: "User message, 3 Dec 2026 (Google Drive link; sharing parameter removed)",
  },
  coursera: {
    label: "Coursera credential",
    href: "https://coursera.org/share/996f612550ff6b908a41630b1496f354",
    status: "user-confirmed",
    source: "Owner's confirmed brief §11",
  },
} as const satisfies Record<string, ExternalLinkItem>;

/** Profiles shown in the contact band, in order. */
export const contactProfiles: ExternalLinkItem[] = [
  profiles.linkedin,
  profiles.instagram,
  profiles.veritas,
  profiles.substack,
  profiles.medium,
  profiles.resume,
];

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
] as const;
