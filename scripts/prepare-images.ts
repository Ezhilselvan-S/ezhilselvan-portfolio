/**
 * Prepares website derivatives from the ORIGINAL source files without modifying them.
 *
 *   pnpm images
 *
 * - Portraits: cropped, gently graded, resized, re-encoded as JPEG with ALL metadata
 *   stripped (sharp drops EXIF/ICC/XMP unless asked to keep it). next/image then serves
 *   AVIF/WebP variants at request time.
 * - Brand: writes eh-monogram.svg, eh-star.svg, favicon.svg and apple-touch-icon.png
 *   from the vector geometry in components/brand/marks.ts.
 *
 * Originals are read-only inputs. Outputs go to public/ only.
 */
import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  EARTH,
  INK,
  LETTERS_PATH,
  MONOGRAM_VIEWBOX,
  PAPER,
  STAR_24,
  STAR_PATH,
  SWOOSH_PATH,
} from "../components/brand/marks.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = (...p: string[]) => join(root, "public", ...p);

const portraits = [
  {
    // Formal studio headshot (689×886). 3:4 crop, used small on the homepage.
    output: "images/portrait/headshot.jpg",
    extract: { left: 12, top: 0, width: 664, height: 886 },
    resize: { width: 480, height: 640 },
    grade: null,
  },
  {
    // Outdoor evening portrait (3024×4032). 4:5 crop excluding the lamp post; About page.
    output: "images/portrait/about-portrait.jpg",
    extract: { left: 655, top: 1008, width: 2016, height: 2520 },
    resize: { width: 960, height: 1200 },
    // Gentle warm grade: soften saturation (greens), lift slightly, warm the channel balance.
    grade: { saturation: 0.86, brightness: 1.04, warm: { mult: [1.03, 1.0, 0.93], add: [3, 1, -2] } },
  },
  {
    // Alternate angle from the same evening shoot (1207×1600).
    // 3:4 crop that excludes the lamp post on the left; same grade as the About portrait.
    output: "images/portrait/about-portrait-alt.jpg",
    extract: { left: 235, top: 60, width: 960, height: 1280 },
    resize: { width: 600, height: 800 },
    grade: { saturation: 0.86, brightness: 1.04, warm: { mult: [1.03, 1.0, 0.93], add: [3, 1, -2] } },
  },
] as const;

/**
 * Where the original photos live is private: scripts/portraits.private.json (git-ignored) maps
 * { "sourcesDir": "<folder relative to this project>", "inputs": { "<output path>": "<original filename>" } }.
 * Without that file (e.g. on a fresh clone), portraits are skipped and the committed derivatives are kept.
 */
type PrivateSources = { sourcesDir: string; inputs: Record<string, string> };
const privateSources = await readFile(join(root, "scripts", "portraits.private.json"), "utf8")
  .then((t) => JSON.parse(t) as PrivateSources)
  .catch(() => null);

async function preparePortraits() {
  if (!privateSources) {
    console.log("• portraits skipped: scripts/portraits.private.json not present; committed derivatives kept");
    return;
  }
  const sources = resolve(root, privateSources.sourcesDir);
  for (const p of portraits) {
    const input = privateSources.inputs[p.output];
    const src = input ? join(sources, input) : "";
    // Originals are never moved or recreated by this script. If one is missing,
    // keep the existing derivative rather than failing.
    if (!input || !(await stat(src).catch(() => null))) {
      const kept = await stat(out(p.output)).catch(() => null);
      if (!kept) throw new Error(`Missing source and no existing derivative: ${p.output}`);
      console.log(`• ${p.output}: original not found; existing derivative kept`);
      continue;
    }
    let img = sharp(src).rotate().extract(p.extract).resize(p.resize.width, p.resize.height, { fit: "cover" });
    if (p.grade) {
      img = img
        .modulate({ saturation: p.grade.saturation, brightness: p.grade.brightness })
        .linear([...p.grade.warm.mult], [...p.grade.warm.add]);
    }
    const target = out(p.output);
    await mkdir(dirname(target), { recursive: true });
    // No .withMetadata(): EXIF, GPS, ICC and XMP are all discarded.
    await img.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(target);
    const { size } = await stat(target);
    console.log(`✓ ${p.output} (${Math.round(size / 1024)} KB)`);
  }
}

const monogramSvg = (opts: { background?: string; viewBox?: string; inner?: string } = {}) => {
  const vb = opts.viewBox ?? MONOGRAM_VIEWBOX;
  const bg = opts.background ? `<rect width="100%" height="100%" fill="${opts.background}"/>` : "";
  const body =
    opts.inner ??
    `<path d="${LETTERS_PATH}" fill="${INK}"/><path d="${SWOOSH_PATH}" fill="${EARTH}"/><path d="${STAR_PATH}" fill="${EARTH}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${bg}${body}</svg>\n`;
};

async function prepareBrand() {
  await mkdir(out("brand"), { recursive: true });
  const mark = `<path d="${LETTERS_PATH}" fill="${INK}"/><path d="${SWOOSH_PATH}" fill="${EARTH}"/><path d="${STAR_PATH}" fill="${EARTH}"/>`;

  await writeFile(out("brand", "eh-monogram.svg"), monogramSvg());
  await writeFile(
    out("brand", "eh-star.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${STAR_24}" fill="${EARTH}"/></svg>\n`,
  );

  // Square favicon: paper tile with the monogram centred (68×40 mark in an 80×80 box).
  const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="12" fill="${PAPER}"/><g transform="translate(6 20)">${mark}</g></svg>\n`;
  await writeFile(out("brand", "favicon.svg"), favicon);

  // Apple touch icon: 180×180 PNG, square (iOS applies its own rounding).
  const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${PAPER}"/><g transform="translate(8 21) scale(0.94)">${mark}</g></svg>`;
  await sharp(Buffer.from(appleSvg), { density: 400 }).resize(180, 180).png().toFile(out("brand", "apple-touch-icon.png"));
  console.log("✓ brand/eh-monogram.svg, eh-star.svg, favicon.svg, apple-touch-icon.png");
}

await preparePortraits();
await prepareBrand();
