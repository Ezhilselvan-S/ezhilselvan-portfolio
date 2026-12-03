/** Published writing, ezhil.talks and interests. Quotes are verbatim from the essays. */
import type { Sourced } from "./types.ts";
import { profiles } from "./site.ts";

export interface Essay extends Sourced {
  title: string;
  platform: string;
  date?: string;
  dateISO?: string;
  summary: string;
  quote: string;
  href: string;
}

export const essays: Essay[] = [
  {
    title: "You're Not Supposed to Get Everything Right",
    platform: "Substack",
    date: "1 December 2026",
    dateISO: "2026-12-01",
    // Subtitle as published.
    summary: "Why becoming a better version of yourself doesn't mean getting every single decision right.",
    quote: "Would the person I want to become make this choice?",
    href: profiles.substack.href,
    status: "user-confirmed",
    source: "Owner's confirmed brief §10; the published essay",
  },
  {
    title: "The ROI of Personal Growth",
    platform: "Medium",
    // Publication date not supplied: omitted.
    summary: "An essay on starting, small daily habits and consistency.",
    quote: "The most powerful project you'll ever work on is you.",
    href: profiles.medium.href,
    status: "user-confirmed",
    source: "Owner's confirmed brief §10; the published essay",
  },
];

export const ezhilTalks = {
  name: "ezhil.talks",
  handle: "@ezhil.talks",
  platform: "Instagram",
  description:
    "A personal content project on everyday habits that contribute to long-term growth, exploring ideas from philosophy and neuroscience.",
  short: "Everyday habits, philosophy and neuroscience",
  link: profiles.instagram,
  status: "user-confirmed",
  source: "Owner's confirmed brief §9; owner's project notes",
} as const;

export const cricket = {
  title: "Cricket",
  text: "Represented Pondicherry in the Vijay Merchant Trophy through the Cricket Association of Pondicherry.",
  seasons: [
    { season: "2022–23", venue: "Hyderabad" },
    { season: "2023–24", venue: "Vadodara" },
  ],
  status: "user-confirmed",
  source: "Owner's confirmed brief §7",
} as const;

export const reading = {
  title: "Reading",
  text: "Philosophy, including the Stoics, and books on habits and discipline.",
  status: "source-supported",
  source: "Essays cite Stoicism, Shiv Khera's You Can Win and James Clear's Atomic Habits; Good Life corpus",
} as const;
