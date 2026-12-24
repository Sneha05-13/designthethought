export type GradientType = "linear" | "radial" | "conic";

export interface GradientStop {
  id: string;
  color: string;
  position: number; // 0..100
}

export interface GradientConfig {
  type: GradientType;
  angle: number; // 0..360
  radialShape: "circle" | "ellipse";
  stops: GradientStop[];
}

export function buildGradientCss(config: GradientConfig): {
  value: string;
  cssBlock: string;
} {
  const sorted = [...config.stops].sort((a, b) => a.position - b.position);
  const stopList = sorted.map((s) => `${s.color} ${s.position}%`).join(", ");

  let value = "";
  if (config.type === "linear") {
    value = `linear-gradient(${config.angle}deg, ${stopList})`;
  } else if (config.type === "radial") {
    value = `radial-gradient(${config.radialShape} at center, ${stopList})`;
  } else {
    value = `conic-gradient(from ${config.angle}deg at center, ${stopList})`;
  }

  return {
    value,
    cssBlock: `background: ${sorted[0]?.color || "#283D50"};\nbackground-image: ${value};`,
  };
}

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export function normalizeHex(input: string): string | null {
  const clean = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return (
      "#" +
      clean
        .split("")
        .map((c) => c + c)
        .join("")
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return "#" + clean.toUpperCase();
  }
  return null;
}

export function hexToRgb(hex: string): RgbColor | null {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  const num = parseInt(norm.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

export function hslToHex(hsl: HslColor): string {
  return rgbToHex(hslToRgb(hsl));
}

export type PaletteHarmony =
  | "analogous"
  | "monochromatic"
  | "complementary"
  | "triadic"
  | "random";

export interface PaletteSwatch {
  hex: string;
  rgb: string;
  hsl: string;
  locked: boolean;
}

export function buildSwatch(hex: string, locked = false): PaletteSwatch {
  const norm = normalizeHex(hex) || "#527D9D";
  const rgb = hexToRgb(norm)!;
  const hsl = rgbToHsl(rgb);
  return {
    hex: norm,
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    locked,
  };
}

export function generateHarmoniousPalette(
  harmony: PaletteHarmony,
  existing: PaletteSwatch[]
): PaletteSwatch[] {
  const baseHue = Math.floor(Math.random() * 360);
  const baseSat = 48 + Math.floor(Math.random() * 34);
  const baseLight = 40 + Math.floor(Math.random() * 24);

  const offsets =
    harmony === "analogous"
      ? [-32, -16, 0, 16, 32]
      : harmony === "complementary"
        ? [0, 0, 180, 180, 25]
        : harmony === "triadic"
          ? [0, 120, 240, 120, 240]
          : [0, 0, 0, 0, 0];

  const lightLevels =
    harmony === "monochromatic"
      ? [22, 36, 52, 68, 84]
      : harmony === "complementary"
        ? [baseLight - 14, baseLight + 18, baseLight, baseLight + 22, 88]
        : [baseLight - 12, baseLight, Math.min(82, baseLight + 14), baseLight - 4, 88];

  return Array.from({ length: 5 }, (_, idx) => {
    if (existing[idx]?.locked) {
      return existing[idx];
    }

    if (harmony === "random") {
      const h = Math.floor(Math.random() * 360);
      const s = 38 + Math.floor(Math.random() * 48);
      const l = 24 + Math.floor(Math.random() * 58);
      return buildSwatch(hslToHex({ h, s, l }), false);
    }

    const h = (baseHue + offsets[idx] + 360) % 360;
    const s = Math.max(18, Math.min(88, baseSat + (idx % 2 === 0 ? 4 : -6)));
    const l = Math.max(14, Math.min(92, lightLevels[idx]));
    return buildSwatch(hslToHex({ h, s, l }), false);
  });
}

function getRelativeLuminance({ r, g, b }: RgbColor): number {
  const channel = (v: number) => {
    const srgb = v / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export interface ContrastReport {
  ratio: number;
  ratioLabel: string;
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
  suggestedFgHex: string | null;
}

export function evaluateWcagContrast(fgHex: string, bgHex: string): ContrastReport | null {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (!fg || !bg) return null;

  const l1 = getRelativeLuminance(fg);
  const l2 = getRelativeLuminance(bg);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

  let suggestedFgHex: string | null = null;
  if (ratio < 4.5) {
    const bgLum = getRelativeLuminance(bg);
    const fgHsl = rgbToHsl(fg);
    const step = bgLum > 0.35 ? -3 : 3;
    let testL = fgHsl.l;
    for (let i = 0; i < 34; i++) {
      testL = Math.max(0, Math.min(100, testL + step));
      const candidateHex = hslToHex({ h: fgHsl.h, s: fgHsl.s, l: testL });
      const candidateRgb = hexToRgb(candidateHex)!;
      const candLum = getRelativeLuminance(candidateRgb);
      const candRatio =
        (Math.max(candLum, bgLum) + 0.05) / (Math.min(candLum, bgLum) + 0.05);
      if (candRatio >= 4.5) {
        suggestedFgHex = candidateHex;
        break;
      }
      if (testL === 0 || testL === 100) break;
    }
    if (!suggestedFgHex) {
      suggestedFgHex = bgLum > 0.35 ? "#111827" : "#F8FAFC";
    }
  }

  return {
    ratio,
    ratioLabel: `${ratio.toFixed(2)}:1`,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
    aaaLarge: ratio >= 4.5,
    suggestedFgHex,
  };
}

export interface ShadowLayer {
  id: string;
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number; // 0..1
  inset: boolean;
}

export function buildBoxShadowCss(layers: ShadowLayer[]): {
  value: string;
  cssBlock: string;
} {
  if (layers.length === 0) {
    return { value: "none", cssBlock: "box-shadow: none;" };
  }

  const parts = layers.map((layer) => {
    const rgb = hexToRgb(layer.color) || { r: 40, g: 61, b: 80 };
    const rgba = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(layer.opacity.toFixed(2))})`;
    return `${layer.inset ? "inset " : ""}${layer.x}px ${layer.y}px ${layer.blur}px ${layer.spread}px ${rgba}`;
  });

  const value = parts.join(",\n  ");
  return {
    value: parts.join(", "),
    cssBlock: `box-shadow: ${value};`,
  };
}

export interface FlexboxConfig {
  flexDirection: "row" | "row-reverse" | "column" | "column-reverse";
  justifyContent:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  alignItems: "stretch" | "flex-start" | "center" | "flex-end" | "baseline";
  flexWrap: "nowrap" | "wrap" | "wrap-reverse";
  alignContent:
    | "stretch"
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around";
  gap: number;
}

export function buildFlexboxCss(config: FlexboxConfig): string {
  return [
    ".flex-container {",
    "  display: flex;",
    `  flex-direction: ${config.flexDirection};`,
    `  justify-content: ${config.justifyContent};`,
    `  align-items: ${config.alignItems};`,
    `  flex-wrap: ${config.flexWrap};`,
    `  align-content: ${config.alignContent};`,
    `  gap: ${config.gap}px;`,
    "}",
  ].join("\n");
}

export interface BorderRadiusConfig {
  topLeft: number;
  topRight: number;
  bottomRight: number;
  bottomLeft: number;
  unit: "px" | "%";
}

export function buildBorderRadiusCss(config: BorderRadiusConfig): {
  value: string;
  cssBlock: string;
} {
  const { topLeft, topRight, bottomRight, bottomLeft, unit } = config;
  const allEqual =
    topLeft === topRight &&
    topRight === bottomRight &&
    bottomRight === bottomLeft;

  const value = allEqual
    ? `${topLeft}${unit}`
    : `${topLeft}${unit} ${topRight}${unit} ${bottomRight}${unit} ${bottomLeft}${unit}`;

  return {
    value,
    cssBlock: `border-radius: ${value};`,
  };
}
