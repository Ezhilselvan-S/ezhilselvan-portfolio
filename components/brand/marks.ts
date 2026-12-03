/**
 * EH monogram, redrawn as vector geometry from the original logo artwork
 * (high-contrast serif E and H, a bronze swoosh crossing them, and a four-point star).
 * Single source for the inline header mark and the generated files in public/brand/.
 * viewBox: 0 0 68 40
 */

export const MONOGRAM_VIEWBOX = "0 0 68 40";

/** Letterforms (ink). Thick stems, hairline arms and bracket-free serifs. */
export const LETTERS_PATH = [
  // E: stem, top/bottom serifs, arms with terminal serifs
  "M5 6h11v1.4h-2.6V32.6H16V34H5v-1.4h2.6V7.4H5z",
  "M13.4 6H25v6.2h-1.3c-.4-2.9-1.6-4.8-5-4.8h-5.3z",
  "M13.4 19.2h5.4c1.6 0 2.3-.9 2.6-2.6h1.2v7h-1.2c-.3-1.8-1-2.6-2.6-2.6h-5.4z",
  "M13.4 34H26l.8-7h-1.3c-.8 3.6-2.4 5.6-6.2 5.6h-5.9z",
  // H: two stems with serifs and a hairline crossbar
  "M28 6h10.4v1.4h-2.2V32.6h2.2V34H28v-1.4h2.2V7.4H28z",
  "M44.6 6H55v1.4h-2.2V32.6H55V34H44.6v-1.4h2.2V7.4h-2.2z",
  "M36.2 19.3h10.6v1.5H36.2z",
].join(" ");

/** Swoosh (earth brown): a tapering crescent rising left to right across the letters. */
export const SWOOSH_PATH = "M1 37.2C17 28.4 38 21.2 60.5 17.6 38.6 22.8 18.2 29.6 1 37.2z";

/** Four-point star (earth brown), also used alone as the section glyph. */
export const STAR_PATH = "M63.5 9.5l1.05 3.45L68 14l-3.45 1.05L63.5 18.5l-1.05-3.45L59 14l3.45-1.05z";

/** Standalone star in a 0 0 24 24 box. */
export const STAR_24 = "M12 1.5l2.33 8.17L22.5 12l-8.17 2.33L12 22.5l-2.33-8.17L1.5 12l8.17-2.33z";

export const INK = "#34382F";
export const EARTH = "#795C46";
export const PAPER = "#F5EFE4";
