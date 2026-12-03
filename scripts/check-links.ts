/**
 * External link checker.
 *
 *   node scripts/check-links.ts
 *
 * Collects every external URL from content/ and checks it responds (2xx/3xx).
 * Some sites block automated requests (LinkedIn, Instagram, Medium, Coursera often return 403/429/999);
 * those are reported as "check manually" rather than failures.
 */
import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BOT_BLOCKING = /linkedin\.com|instagram\.com|medium\.com|coursera\.org/i;
const IGNORE = /schema\.org|w3\.org|vercel\.app|example\.com/i;

async function files(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const d of await readdir(join(root, dir), { withFileTypes: true })) {
    const rel = join(dir, d.name);
    if (d.isDirectory()) out.push(...(await files(rel)));
    else if ([".ts", ".tsx", ".mdx"].includes(extname(d.name))) out.push(rel);
  }
  return out;
}

const urls = new Set<string>();
for (const dir of ["content", "app", "components"]) {
  for (const f of await files(dir)) {
    const text = await readFile(join(root, f), "utf8");
    for (const m of text.matchAll(/https?:\/\/[^\s"'`)<>\]}]+/g)) {
      if (!IGNORE.test(m[0])) urls.add(m[0].replace(/[.,;]$/, ""));
    }
  }
}

let failed = 0;
for (const url of [...urls].sort()) {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      headers: { "user-agent": "Mozilla/5.0 (portfolio link check)" },
    });
    if (res.ok) console.log(`✓ ${res.status} ${url}`);
    else if (BOT_BLOCKING.test(url)) console.log(`? ${res.status} ${url}  (site blocks bots: check manually)`);
    else {
      failed++;
      console.log(`✗ ${res.status} ${url}`);
    }
  } catch (err) {
    if (BOT_BLOCKING.test(url)) console.log(`? ERR ${url}  (site blocks bots: check manually)`);
    else {
      failed++;
      console.log(`✗ ERR ${url}  ${(err as Error).message}`);
    }
  }
}
console.log(`\n${urls.size} URL(s) checked, ${failed} failure(s).`);
process.exit(failed ? 1 : 0);
