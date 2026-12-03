/**
 * Content guard: runs before every build (`pnpm build` → `pnpm guard`).
 * Fails (exit 1) if publishable content breaks the factual or privacy rules
 * set by the site owner (confirmed brief and design approval, kept outside this repository).
 *
 *   node scripts/content-guard.ts
 */
import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLISHABLE_STATUSES, type Sourced } from "../content/types.ts";
import { entries, indexExtras } from "../content/entries.ts";
import { credential, internships, schoolLeadership, veritas } from "../content/experience.ts";
import { about, intro, method, questions } from "../content/home.ts";
import { contactProfiles, profiles, site } from "../content/site.ts";
import { cricket, essays, ezhilTalks, reading } from "../content/writing.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems: string[] = [];
const fail = (msg: string) => problems.push(msg);

// 1. Every rendered content item must have a publishable status.
const items: [string, Sourced][] = [
  ...entries.map((e) => [`entry ${e.slug}`, e] as [string, Sourced]),
  ...entries.flatMap((e) => e.links.map((l, i) => [`entry ${e.slug} link ${i}`, l] as [string, Sourced])),
  ...indexExtras.map((x) => [`indexExtra ${x.title}`, x] as [string, Sourced]),
  ...internships.map((x) => [`internship ${x.id}`, x] as [string, Sourced]),
  ["veritas", veritas],
  ["schoolLeadership", schoolLeadership],
  ["credential", credential],
  ["intro", intro],
  ["method", method],
  ["questions", questions],
  ["about", about],
  ["education", site.education],
  ["languages", site.languages],
  ...Object.entries(profiles).map(([k, v]) => [`profile ${k}`, v] as [string, Sourced]),
  ...contactProfiles.map((p) => [`contact ${p.label}`, p] as [string, Sourced]),
  ...essays.map((e) => [`essay ${e.title}`, e] as [string, Sourced]),
  ["ezhilTalks", ezhilTalks],
  ["cricket", cricket],
  ["reading", reading],
];
for (const [label, item] of items) {
  if (!PUBLISHABLE_STATUSES.includes(item.status)) fail(`${label}: status "${item.status}" is not publishable`);
  if (!item.source?.trim()) fail(`${label}: missing source`);
}

// 2. Identity strings must be exact.
if (site.name !== "Ezhilselvan Haridoss") fail(`site.name must be "Ezhilselvan Haridoss"`);
if (site.education.degree !== "B.Sc. Economics with Data Science as a minor") fail("degree wording changed");
if (site.education.cgpa !== "8.63" || site.education.cgpaNote !== "as of Semester 2") fail("CGPA wording changed");
if (site.tagline !== "Exploring ideas at the intersection of people, data and markets.") fail("tagline changed");
if (schoolLeadership.school !== "Stansford International Higher Secondary School, Puducherry") fail("school name changed");
if (schoolLeadership.detail !== "Elected with 738 votes · Grade 12" || schoolLeadership.year !== "2024") fail("School Pupil Leader facts changed");

// 3. Text rules across source files that render (content, app, components, lib).
const TEXT_DIRS = ["content", "app", "components", "lib", "mdx-components.tsx"];
const TEXT_EXT = new Set([".ts", ".tsx", ".mdx", ".md"]);
const SKIP = new Set(["content/types.ts", "content/CHANGELOG.md"]);

async function walk(p: string): Promise<string[]> {
  const full = join(root, p);
  const st = await readdir(full, { withFileTypes: true }).catch(() => null);
  if (!st) return [p];
  const out: string[] = [];
  for (const d of st) {
    const rel = join(p, d.name);
    if (d.isDirectory()) out.push(...(await walk(rel)));
    else if (TEXT_EXT.has(extname(d.name))) out.push(rel);
  }
  return out;
}

const banned: [RegExp, string][] = [
  [/\bexpert(s|ise)?\b/i, "inflated wording: expert"],
  [/\bmaster(ed|y of)\b/i, "inflated wording: mastered"],
  [/thought[- ]leader/i, "inflated wording: thought leader"],
  [/revolutionar/i, "inflated wording: revolutionary"],
  [/cutting[- ]edge/i, "inflated wording: cutting-edge"],
  [/\bleverag(e|ed|ing)\b/i, "inflated wording: leverage"],
  [/\bsynerg/i, "inflated wording: synergy"],
  [/world[- ]class/i, "inflated wording: world-class"],
  [/passionate about/i, "cliché: passionate about"],
  [/\[\[[A-Za-z]/, "unresolved [[ ]] placeholder"],
  [/\b(TODO|TBD|FIXME|lorem ipsum)\b/, "unresolved placeholder"],
  // Unsupported claims (public rules). Rules that would themselves reveal withheld facts live in
  // scripts/guard.private.json (git-ignored) and are added below when that file is present.
  [/structural bias|default probability|probability of default/i, "unsupported APSI claim"],
  [/recovered sales|statistically significant (lift|increase)/i, "unsupported APSI e-commerce claim"],
  [/Economics (and|&) Data Science|Economics with Data Science(?! as a minor)/, "degree wording must be 'Economics with Data Science as a minor'"],
  [/national[- ]level|national team|international cricket/i, "cricket representation must not be overstated"],
  [/Standford|Stanford International/i, "school name must be spelled 'Stansford International Higher Secondary School' (user-confirmed)"],
  // Privacy (Portfolio 2.0 Part 8): no personal mobile number in rendered sources.
  [/(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/, "personal mobile number must not be published"],
  [/linkedin\.com\/pulse/i, "unverified LinkedIn article"],
  [/github\.com/i, "no GitHub URL has been supplied"],
];

// Private rules: kept out of the repository because the patterns name withheld facts.
// Local builds load them; builds without the file (e.g. Vercel) run the public rules only.
const privateRulesPath = join(root, "scripts", "guard.private.json");
const privateRules = await readFile(privateRulesPath, "utf8")
  .then((t) => JSON.parse(t) as { pattern: string; flags: string; why: string }[])
  .catch(() => null);
if (privateRules) for (const r of privateRules) banned.push([new RegExp(r.pattern, r.flags), r.why]);

// Lines allowed to mention a pattern (e.g. the guard rules themselves or comments documenting exclusions).
const isCommentLine = (line: string) => /^\s*(\/\/|\*|\/\*|\{\/\*)/.test(line);

for (const dir of TEXT_DIRS) {
  for (const rel of await walk(dir)) {
    if (SKIP.has(rel)) continue;
    const text = await readFile(join(root, rel), "utf8");
    let inBlockComment = false;
    text.split("\n").forEach((line, i) => {
      const opens = /\/\*|\{\/\*/.test(line);
      const closes = /\*\/\}?/.test(line);
      if (opens && !closes) inBlockComment = true;
      const skipLine = inBlockComment || isCommentLine(line);
      if (closes) inBlockComment = false;
      if (skipLine) return;
      for (const [re, why] of banned) {
        if (re.test(line)) fail(`${rel}:${i + 1}: ${why}\n    ${line.trim().slice(0, 140)}`);
      }
    });
  }
}

// 4. Public assets: nothing confidential or raw.
async function listPublic(p = "public"): Promise<string[]> {
  const ents = await readdir(join(root, p), { withFileTypes: true });
  const out: string[] = [];
  for (const d of ents) {
    if (d.name.startsWith(".")) continue; // Finder/OS files (.DS_Store) are git-ignored, never deployed
    const rel = join(p, d.name);
    if (d.isDirectory()) out.push(...(await listPublic(rel)));
    else out.push(rel);
  }
  return out;
}
const ALLOWED_PUBLIC = /\.(svg|png|jpe?g|webp|avif|ico|txt)$/i;
for (const rel of await listPublic()) {
  if (!ALLOWED_PUBLIC.test(rel)) fail(`${rel}: file type not allowed in public/ (no PDFs, documents or datasets)`);
  if (/toeho|certificate|cert|dashboard|apsi|whatsapp|\.csv|\.docx|\.pdf/i.test(rel))
    fail(`${rel}: confidential, certificate, dashboard or un-renamed file in public/`);
}

if (problems.length) {
  console.error(`✗ Content guard found ${problems.length} problem(s):\n`);
  for (const p of problems) console.error(`  • ${p}`);
  process.exit(1);
}
console.log(
  `✓ Content guard passed (${items.length} content items, text rules and public/ assets checked; ` +
    `${privateRules ? `${privateRules.length} private rules loaded` : "private rules not present: public rules only"}).`,
);
