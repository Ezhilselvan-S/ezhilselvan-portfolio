import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LETTERS_PATH, MONOGRAM_VIEWBOX, STAR_PATH, SWOOSH_PATH } from "@/components/brand/marks";

export const OG_SIZE = { width: 1200, height: 630 };

// Satori needs TTF/OTF/WOFF (not WOFF2). Fontsource ships WOFF files; read at build time.
const fontDir = (pkg: string) => join(process.cwd(), "node_modules", "@fontsource", pkg, "files");

async function fonts() {
  const [serif, serifItalic, mono] = await Promise.all([
    readFile(join(fontDir("newsreader"), "newsreader-latin-400-normal.woff")),
    readFile(join(fontDir("newsreader"), "newsreader-latin-400-italic.woff")),
    readFile(join(fontDir("ibm-plex-mono"), "ibm-plex-mono-latin-500-normal.woff")),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Newsreader", data: serifItalic, weight: 400 as const, style: "italic" as const },
    { name: "Plex Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/** Brand social card: paper background, mono kicker, Newsreader title, monogram. */
export async function renderOgCard({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5EFE4",
          color: "#34382F",
          padding: "64px 72px",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "Plex Mono", fontSize: 22, letterSpacing: 3, color: "#795C46", textTransform: "uppercase" }}>
            {kicker}
          </div>
          <svg width="122" height="72" viewBox={MONOGRAM_VIEWBOX}>
            <path d={LETTERS_PATH} fill="#34382F" />
            <path d={SWOOSH_PATH} fill="#795C46" />
            <path d={STAR_PATH} fill="#795C46" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 34 ? 68 : 84, lineHeight: 1.05, letterSpacing: -1.5 }}>{title}</div>
          {subtitle ? (
            <div style={{ marginTop: 28, fontSize: 34, fontStyle: "italic", lineHeight: 1.3, color: "#4F5347", maxWidth: 940 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: "#34382F" }} />
          <div style={{ height: 3 }} />
          <div style={{ height: 1, background: "#34382F" }} />
          <div style={{ marginTop: 18, fontFamily: "Plex Mono", fontSize: 20, letterSpacing: 2, color: "#62655A", textTransform: "uppercase" }}>
            Ezhilselvan Haridoss · Economics · Data · Research
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
