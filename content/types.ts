/**
 * Content model and publication-status rules.
 *
 * Every fact-bearing item carries a `status`
 * and a `source` describing where the fact comes from. Only `user-confirmed` and
 * `source-supported` items may be rendered. `publishable()` throws during render/build
 * if anything else reaches a page, and `scripts/content-guard.ts` checks the same rules
 * before every build.
 */

export type Status =
  | "user-confirmed"
  | "source-supported"
  | "needs-verification"
  | "do-not-publish"
  | "todo";

export const PUBLISHABLE_STATUSES: readonly Status[] = ["user-confirmed", "source-supported"];

export interface Sourced {
  status: Status;
  /** Where the fact comes from, e.g. "Owner's confirmed brief §6". */
  source: string;
}

export interface ExternalLinkItem extends Sourced {
  label: string;
  href: string;
}

export interface Entry extends Sourced {
  /** Two-digit journal number, e.g. "01". */
  no: string;
  slug: string;
  title: string;
  /** One-sentence question used as the lede. */
  question: string;
  /** Homepage card copy (factual, first person). */
  summary: string;
  fields: string[];
  /** Short ownership label for index rows, e.g. "Individual research". */
  ownership: string;
  role: string;
  team: string;
  period: string;
  periodShort: string;
  org?: string;
  context: string;
  tools: string[];
  /** Section anchors and labels, in order (the eight-part framework). */
  sections: { id: string; label: string }[];
  /** Internal cross-links shown at the end of the entry. */
  related: { label: string; href: string }[];
  links: ExternalLinkItem[];
  seoDescription: string;
}

/** Index row that is not a case study (e.g. Veritas → Experience page). */
export interface IndexExtra extends Sourced {
  no: string;
  title: string;
  fields: string[];
  ownership: string;
  periodShort: string;
  href: string;
}

export function isPublishable(item: Sourced): boolean {
  return PUBLISHABLE_STATUSES.includes(item.status);
}

/** Returns the item unchanged, or throws if its status forbids publication. */
export function publishable<T extends Sourced>(item: T, label: string): T {
  if (!isPublishable(item)) {
    throw new Error(
      `[content] "${label}" has status "${item.status}" and must not be published (source: ${item.source}).`,
    );
  }
  return item;
}

export function publishableAll<T extends Sourced>(items: readonly T[], label: string): T[] {
  return items.map((item, i) => publishable(item, `${label}[${i}]`));
}
