"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  Check,
  Copy,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Unlock,
} from "lucide-react";
import {
  BorderRadiusConfig,
  buildBorderRadiusCss,
  buildBoxShadowCss,
  buildFlexboxCss,
  buildGradientCss,
  buildSwatch,
  evaluateWcagContrast,
  FlexboxConfig,
  generateHarmoniousPalette,
  GradientConfig,
  GradientType,
  normalizeHex,
  PaletteHarmony,
  PaletteSwatch,
  ShadowLayer,
} from "@/lib/developer-tools/frontendTools";

function CopyCssButton({
  text,
  label = "Copy CSS",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

const INITIAL_GRADIENT: GradientConfig = {
  type: "linear",
  angle: 135,
  radialShape: "circle",
  stops: [
    { id: "stop-1", color: "#E5F1FA", position: 0 },
    { id: "stop-2", color: "#527D9D", position: 55 },
    { id: "stop-3", color: "#283D50", position: 100 },
  ],
};

export function CssGradientClient() {
  const [config, setConfig] = useState<GradientConfig>(INITIAL_GRADIENT);
  const { value, cssBlock } = buildGradientCss(config);

  const updateStop = (id: string, patch: { color?: string; position?: number }) => {
    setConfig((prev) => ({
      ...prev,
      stops: prev.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const addStop = () => {
    setConfig((prev) => ({
      ...prev,
      stops: [
        ...prev.stops,
        { id: `stop-${Date.now()}`, color: "#A9CCE5", position: 75 },
      ],
    }));
  };

  const removeStop = (id: string) => {
    if (config.stops.length <= 2) return;
    setConfig((prev) => ({
      ...prev,
      stops: prev.stops.filter((s) => s.id !== id),
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-5">
        <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]">
              Gradient Controls
            </span>
            <button
              type="button"
              onClick={() => setConfig(INITIAL_GRADIENT)}
              className="inline-flex items-center gap-1 text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] dark:text-[#9BB0C2] dark:hover:text-[#EAF2F8] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["linear", "radial", "conic"] as GradientType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setConfig((p) => ({ ...p, type }))}
                className={`py-2 px-3 rounded-[6px] border text-xs font-heading font-semibold capitalize cursor-pointer transition-colors ${
                  config.type === type
                    ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {config.type === "radial" ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                Shape:
              </span>
              {(["circle", "ellipse"] as const).map((shape) => (
                <button
                  key={shape}
                  type="button"
                  onClick={() => setConfig((p) => ({ ...p, radialShape: shape }))}
                  className={`px-3 py-1.5 rounded-[5px] border text-xs font-heading font-semibold capitalize cursor-pointer ${
                    config.radialShape === shape
                      ? "border-[#527D9D] bg-[#E5F1FA] dark:bg-[#172837] text-[#283D50] dark:text-[#EAF2F8]"
                      : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#687A89] dark:text-[#9BB0C2]"
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <div className="flex justify-between text-xs font-heading font-semibold mb-1.5">
                <label htmlFor="grad-angle">Angle</label>
                <span className="font-mono text-[#527D9D] dark:text-[#7DAAC9]">
                  {config.angle}deg
                </span>
              </div>
              <input
                id="grad-angle"
                type="range"
                min={0}
                max={360}
                value={config.angle}
                onChange={(e) =>
                  setConfig((p) => ({ ...p, angle: Number(e.target.value) }))
                }
                className="w-full accent-[#527D9D]"
              />
            </div>
          )}

          <div className="space-y-3 pt-2 border-t border-[#DCE8F1] dark:border-[#24384A]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-heading font-bold uppercase tracking-[0.06em] text-[#527D9D] dark:text-[#7DAAC9]">
                Color Stops
              </span>
              <button
                type="button"
                onClick={addStop}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold hover:border-[#527D9D] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Stop</span>
              </button>
            </div>

            {config.stops.map((stop, idx) => (
              <div
                key={stop.id}
                className="flex flex-wrap items-center gap-3 p-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
              >
                <input
                  type="color"
                  aria-label={`Color stop ${idx + 1}`}
                  value={stop.color}
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono text-xs w-16 uppercase">{stop.color}</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  aria-label={`Position for stop ${idx + 1}`}
                  value={stop.position}
                  onChange={(e) =>
                    updateStop(stop.id, { position: Number(e.target.value) })
                  }
                  className="flex-1 min-w-[100px] accent-[#527D9D]"
                />
                <span className="font-mono text-xs w-9 text-right">{stop.position}%</span>
                <button
                  type="button"
                  onClick={() => removeStop(stop.id)}
                  disabled={config.stops.length <= 2}
                  aria-label={`Remove stop ${idx + 1}`}
                  className="p-1 text-[#687A89] hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-5">
        <div
          className="h-60 sm:h-72 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] flex items-end p-5"
          style={{ backgroundImage: value }}
          aria-label="Live gradient preview"
        >
          <span className="px-2.5 py-1 rounded-[4px] bg-white/90 text-[#283D50] font-mono text-xs font-semibold">
            Live Preview
          </span>
        </div>

        <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Generated CSS
            </span>
            <CopyCssButton text={cssBlock} />
          </div>
          <pre className="!rounded-none !border-0 text-xs sm:text-[13px]">{cssBlock}</pre>
        </div>
      </div>
    </div>
  );
}

const INITIAL_PALETTE: PaletteSwatch[] = [
  buildSwatch("#283D50", false),
  buildSwatch("#527D9D", false),
  buildSwatch("#A9CCE5", false),
  buildSwatch("#D3E8F7", false),
  buildSwatch("#F4F9FD", false),
];

export function ColorPaletteClient() {
  const [harmony, setHarmony] = useState<PaletteHarmony>("analogous");
  const [swatches, setSwatches] = useState<PaletteSwatch[]>(INITIAL_PALETTE);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = () => {
    setSwatches((prev) => generateHarmoniousPalette(harmony, prev));
  };

  const toggleLock = (index: number) => {
    setSwatches((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, locked: !s.locked } : s))
    );
  };

  const copyValue = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      setCopiedKey(null);
    }
  };

  const paletteCss = `:root {\n${swatches
    .map((s, idx) => `  --color-${idx + 1}: ${s.hex}; /* ${s.hsl} */`)
    .join("\n")}\n}`;

  return (
    <div className="space-y-5">
      <div className="p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold hover:bg-[#527D9D] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Generate Palette</span>
          </button>

          <label htmlFor="palette-harmony" className="text-xs font-heading font-semibold pl-1">
            Harmony:
          </label>
          <select
            id="palette-harmony"
            value={harmony}
            onChange={(e) => setHarmony(e.target.value as PaletteHarmony)}
            className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading"
          >
            <option value="analogous">Analogous</option>
            <option value="monochromatic">Monochromatic</option>
            <option value="complementary">Complementary</option>
            <option value="triadic">Triadic</option>
            <option value="random">Random</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSwatches(INITIAL_PALETTE)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <CopyCssButton text={paletteCss} label="Copy CSS Variables" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {swatches.map((swatch, idx) => (
          <div
            key={idx}
            className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] overflow-hidden flex flex-col"
          >
            <div
              className="h-32 p-3 flex items-start justify-end"
              style={{ backgroundColor: swatch.hex }}
            >
              <button
                type="button"
                onClick={() => toggleLock(idx)}
                aria-label={swatch.locked ? `Unlock ${swatch.hex}` : `Lock ${swatch.hex}`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/90 text-[#283D50] text-[11px] font-heading font-semibold shadow-xs cursor-pointer"
              >
                {swatch.locked ? (
                  <>
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    <span>Locked</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-3 h-3" aria-hidden="true" />
                    <span>Lock</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-3.5 space-y-2 text-xs font-mono">
              {[
                { key: `hex-${idx}`, label: "HEX", val: swatch.hex },
                { key: `rgb-${idx}`, label: "RGB", val: swatch.rgb },
                { key: `hsl-${idx}`, label: "HSL", val: swatch.hsl },
              ].map((entry) => (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => copyValue(entry.val, entry.key)}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded bg-[#F4F9FD] dark:bg-[#0F1821] hover:bg-[#E5F1FA] dark:hover:bg-[#172837] text-left cursor-pointer"
                >
                  <span className="text-[#687A89] dark:text-[#9BB0C2]">{entry.label}</span>
                  <span className="truncate font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                    {copiedKey === entry.key ? "Copied!" : entry.val}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ColorContrastClient() {
  const [fgInput, setFgInput] = useState("#283D50");
  const [bgInput, setBgInput] = useState("#F4F9FD");

  const validFg = normalizeHex(fgInput) || "#283D50";
  const validBg = normalizeHex(bgInput) || "#F4F9FD";
  const report = evaluateWcagContrast(validFg, validBg);

  const badgeClass = (pass: boolean) =>
    pass
      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
      : "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 space-y-4">
        <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Color Selection
            </span>
            <button
              type="button"
              onClick={() => {
                setFgInput(validBg);
                setBgInput(validFg);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Swap</span>
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="contrast-fg" className="block text-xs font-heading font-semibold mb-1.5">
                Foreground (Text Color)
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  aria-label="Pick foreground color"
                  value={validFg}
                  onChange={(e) => setFgInput(e.target.value.toUpperCase())}
                  className="w-10 h-10 rounded cursor-pointer border border-[#DCE8F1]"
                />
                <input
                  id="contrast-fg"
                  type="text"
                  value={fgInput}
                  onChange={(e) => setFgInput(e.target.value)}
                  className="flex-1 h-10 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contrast-bg" className="block text-xs font-heading font-semibold mb-1.5">
                Background Color
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  aria-label="Pick background color"
                  value={validBg}
                  onChange={(e) => setBgInput(e.target.value.toUpperCase())}
                  className="w-10 h-10 rounded cursor-pointer border border-[#DCE8F1]"
                />
                <input
                  id="contrast-bg"
                  type="text"
                  value={bgInput}
                  onChange={(e) => setBgInput(e.target.value)}
                  className="flex-1 h-10 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {report && report.suggestedFgHex && (
            <div className="p-3.5 rounded-[6px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#E5F1FA] dark:bg-[#172837] space-y-2">
              <p className="text-xs text-[#283D50] dark:text-[#EAF2F8]">
                Contrast is below WCAG AA (4.5:1) for normal text. Suggested accessible foreground:{" "}
                <strong className="font-mono">{report.suggestedFgHex}</strong>
              </p>
              <button
                type="button"
                onClick={() => setFgInput(report.suggestedFgHex!)}
                className="px-3 py-1.5 rounded bg-[#283D50] dark:bg-[#527D9D] text-white text-xs font-heading font-semibold cursor-pointer"
              >
                Apply {report.suggestedFgHex}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 space-y-5">
        {report && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="col-span-2 sm:col-span-1 p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
              <div className="text-[11px] font-mono uppercase text-[#687A89] dark:text-[#9BB0C2]">
                Ratio
              </div>
              <div className="font-heading text-xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                {report.ratioLabel}
              </div>
            </div>
            {[
              { label: "AA Normal", ok: report.aaNormal },
              { label: "AA Large", ok: report.aaLarge },
              { label: "AAA Normal", ok: report.aaaNormal },
              { label: "AAA Large", ok: report.aaaLarge },
            ].map((item) => (
              <div
                key={item.label}
                className={`p-3.5 rounded-[8px] border ${badgeClass(item.ok)}`}
              >
                <div className="text-[11px] font-mono uppercase">{item.label}</div>
                <div className="font-heading text-base font-bold">
                  {item.ok ? "PASS" : "FAIL"}
                </div>
              </div>
            ))}
          </div>
        )}

        <div
          className="p-6 sm:p-8 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] space-y-3"
          style={{ backgroundColor: validBg, color: validFg }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.08em] opacity-80 block">
            Live Readability Preview
          </span>
          <h2 className="font-heading text-2xl font-bold leading-snug">
            Large Heading Sample (24px Bold)
          </h2>
          <p className="text-base leading-relaxed">
            Normal body text sample (16px). Good typography relies on clear contrast between text and background surfaces so visitors can read comfortably in bright daylight or dim rooms.
          </p>
        </div>
      </div>
    </div>
  );
}

const INITIAL_SHADOWS: ShadowLayer[] = [
  {
    id: "s-1",
    x: 0,
    y: 8,
    blur: 24,
    spread: -4,
    color: "#283D50",
    opacity: 0.14,
    inset: false,
  },
];

export function BoxShadowClient() {
  const [layers, setLayers] = useState<ShadowLayer[]>(INITIAL_SHADOWS);
  const [selectedId, setSelectedId] = useState<string>("s-1");
  const activeLayer = layers.find((l) => l.id === selectedId) || layers[0];
  const { value, cssBlock } = buildBoxShadowCss(layers);

  const updateActive = (patch: Partial<ShadowLayer>) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === activeLayer?.id ? { ...l, ...patch } : l))
    );
  };

  const addLayer = () => {
    const nextId = `s-${Date.now()}`;
    setLayers((prev) => [
      ...prev,
      { id: nextId, x: 0, y: 2, blur: 6, spread: 0, color: "#527D9D", opacity: 0.12, inset: false },
    ]);
    setSelectedId(nextId);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-4">
        <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Shadow Layers ({layers.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={addLayer}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Shadow</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLayers(INITIAL_SHADOWS);
                  setSelectedId("s-1");
                }}
                className="text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {layers.map((layer, idx) => (
              <div key={layer.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  className={`px-3 py-1 rounded text-xs font-heading font-semibold border cursor-pointer ${
                    layer.id === activeLayer?.id
                      ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                      : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
                  }`}
                >
                  Layer {idx + 1}
                </button>
                {layers.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove layer ${idx + 1}`}
                    onClick={() => {
                      const next = layers.filter((l) => l.id !== layer.id);
                      setLayers(next);
                      setSelectedId(next[0].id);
                    }}
                    className="p-1 text-[#687A89] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {activeLayer && (
            <div className="space-y-3 pt-2 border-t border-[#DCE8F1] dark:border-[#24384A]">
              {[
                { id: "sh-x", label: "Horizontal Offset (X)", min: -40, max: 40, val: activeLayer.x, key: "x" as const, unit: "px" },
                { id: "sh-y", label: "Vertical Offset (Y)", min: -40, max: 40, val: activeLayer.y, key: "y" as const, unit: "px" },
                { id: "sh-b", label: "Blur Radius", min: 0, max: 80, val: activeLayer.blur, key: "blur" as const, unit: "px" },
                { id: "sh-s", label: "Spread Radius", min: -25, max: 35, val: activeLayer.spread, key: "spread" as const, unit: "px" },
              ].map((ctrl) => (
                <div key={ctrl.id}>
                  <div className="flex justify-between text-xs font-heading font-semibold mb-1">
                    <label htmlFor={ctrl.id}>{ctrl.label}</label>
                    <span className="font-mono text-[#527D9D] dark:text-[#7DAAC9]">
                      {ctrl.val}{ctrl.unit}
                    </span>
                  </div>
                  <input
                    id={ctrl.id}
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    value={ctrl.val}
                    onChange={(e) =>
                      updateActive({ [ctrl.key]: Number(e.target.value) })
                    }
                    className="w-full accent-[#527D9D]"
                  />
                </div>
              ))}

              <div>
                <div className="flex justify-between text-xs font-heading font-semibold mb-1">
                  <label htmlFor="sh-op">Opacity</label>
                  <span className="font-mono text-[#527D9D] dark:text-[#7DAAC9]">
                    {Math.round(activeLayer.opacity * 100)}%
                  </span>
                </div>
                <input
                  id="sh-op"
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={activeLayer.opacity}
                  onChange={(e) =>
                    updateActive({ opacity: Number(e.target.value) })
                  }
                  className="w-full accent-[#527D9D]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    aria-label="Shadow color"
                    value={activeLayer.color}
                    onChange={(e) => updateActive({ color: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer border-0"
                  />
                  <span className="font-mono text-xs uppercase">{activeLayer.color}</span>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-heading font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeLayer.inset}
                    onChange={(e) => updateActive({ inset: e.target.checked })}
                    className="accent-[#527D9D]"
                  />
                  <span>Inset shadow</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-6 space-y-5">
        <div className="h-64 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex items-center justify-center p-8">
          <div
            className="w-48 h-28 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-center text-xs font-heading font-bold text-[#283D50] dark:text-[#EAF2F8]"
            style={{ boxShadow: value }}
          >
            Preview Surface
          </div>
        </div>

        <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Generated CSS
            </span>
            <CopyCssButton text={cssBlock} />
          </div>
          <pre className="!rounded-none !border-0 text-xs">{cssBlock}</pre>
        </div>
      </div>
    </div>
  );
}

const INITIAL_FLEX: FlexboxConfig = {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  alignContent: "flex-start",
  gap: 12,
};

export function FlexboxPlaygroundClient() {
  const [config, setConfig] = useState<FlexboxConfig>(INITIAL_FLEX);
  const [items, setItems] = useState<number[]>([1, 2, 3, 4]);
  const [selectedItem, setSelectedItem] = useState<number>(1);
  const cssCode = buildFlexboxCss(config);

  const addItem = () => {
    if (items.length >= 10) return;
    const nextNum = (items.length > 0 ? Math.max(...items) : 0) + 1;
    setItems((prev) => [...prev, nextNum]);
    setSelectedItem(nextNum);
  };

  const removeSelected = () => {
    if (items.length <= 1) return;
    const remaining = items.filter((n) => n !== selectedItem);
    setItems(remaining);
    setSelectedItem(remaining[0]);
  };

  const moveSelected = (dir: -1 | 1) => {
    const idx = items.indexOf(selectedItem);
    const targetIdx = idx + dir;
    if (idx < 0 || targetIdx < 0 || targetIdx >= items.length) return;
    const next = [...items];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setItems(next);
  };

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            id: "fb-dir",
            label: "flex-direction",
            value: config.flexDirection,
            options: ["row", "row-reverse", "column", "column-reverse"],
            onChange: (v: string) =>
              setConfig((p) => ({ ...p, flexDirection: v as FlexboxConfig["flexDirection"] })),
          },
          {
            id: "fb-jc",
            label: "justify-content",
            value: config.justifyContent,
            options: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"],
            onChange: (v: string) =>
              setConfig((p) => ({ ...p, justifyContent: v as FlexboxConfig["justifyContent"] })),
          },
          {
            id: "fb-ai",
            label: "align-items",
            value: config.alignItems,
            options: ["stretch", "flex-start", "center", "flex-end", "baseline"],
            onChange: (v: string) =>
              setConfig((p) => ({ ...p, alignItems: v as FlexboxConfig["alignItems"] })),
          },
          {
            id: "fb-fw",
            label: "flex-wrap",
            value: config.flexWrap,
            options: ["nowrap", "wrap", "wrap-reverse"],
            onChange: (v: string) =>
              setConfig((p) => ({ ...p, flexWrap: v as FlexboxConfig["flexWrap"] })),
          },
          {
            id: "fb-ac",
            label: "align-content",
            value: config.alignContent,
            options: ["stretch", "flex-start", "center", "flex-end", "space-between", "space-around"],
            onChange: (v: string) =>
              setConfig((p) => ({ ...p, alignContent: v as FlexboxConfig["alignContent"] })),
          },
        ].map((ctrl) => (
          <div key={ctrl.id}>
            <label htmlFor={ctrl.id} className="block text-xs font-mono font-semibold mb-1">
              {ctrl.label}
            </label>
            <select
              id={ctrl.id}
              value={ctrl.value}
              onChange={(e) => ctrl.onChange(e.target.value)}
              className="w-full h-9 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono"
            >
              {ctrl.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}

        <div>
          <div className="flex justify-between text-xs font-mono font-semibold mb-1.5">
            <label htmlFor="fb-gap">gap</label>
            <span className="text-[#527D9D] dark:text-[#7DAAC9]">{config.gap}px</span>
          </div>
          <input
            id="fb-gap"
            type="range"
            min={0}
            max={40}
            value={config.gap}
            onChange={(e) => setConfig((p) => ({ ...p, gap: Number(e.target.value) }))}
            className="w-full accent-[#527D9D]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addItem}
            disabled={items.length >= 10}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs font-heading font-semibold disabled:opacity-40 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Item</span>
          </button>
          <button
            type="button"
            onClick={() => moveSelected(-1)}
            className="px-2.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] text-xs font-heading font-semibold cursor-pointer"
          >
            Move Earlier
          </button>
          <button
            type="button"
            onClick={() => moveSelected(1)}
            className="px-2.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] text-xs font-heading font-semibold cursor-pointer"
          >
            Move Later
          </button>
          <button
            type="button"
            onClick={removeSelected}
            disabled={items.length <= 1}
            className="px-2.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] text-xs font-heading font-semibold text-rose-700 dark:text-rose-300 disabled:opacity-40 cursor-pointer"
          >
            Remove Selected
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setConfig(INITIAL_FLEX);
            setItems([1, 2, 3, 4]);
            setSelectedItem(1);
          }}
          className="text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] cursor-pointer"
        >
          Reset Stage
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 min-h-[260px] p-4 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#F4F9FD] dark:bg-[#0F1821]">
          <div
            className="w-full h-full min-h-[220px]"
            style={{
              display: "flex",
              flexDirection: config.flexDirection,
              justifyContent: config.justifyContent,
              alignItems: config.alignItems,
              flexWrap: config.flexWrap,
              alignContent: config.alignContent,
              gap: `${config.gap}px`,
            }}
          >
            {items.map((num, idx) => (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedItem(num)}
                className={`px-5 py-3 rounded-[6px] font-mono text-sm font-bold border transition-colors cursor-pointer ${
                  selectedItem === num
                    ? "bg-[#283D50] dark:bg-[#527D9D] text-white border-[#283D50]"
                    : "bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] border-[#DCE8F1] dark:border-[#24384A]"
                }`}
                style={{ minHeight: idx % 2 === 1 ? "58px" : "44px" }}
              >
                Item {num}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Generated Flexbox CSS
            </span>
            <CopyCssButton text={cssCode} />
          </div>
          <pre className="!rounded-none !border-0 text-xs flex-1">{cssCode}</pre>
        </div>
      </div>
    </div>
  );
}

const RADIUS_PRESETS: Array<{ label: string; cfg: BorderRadiusConfig }> = [
  { label: "Card (12px)", cfg: { topLeft: 12, topRight: 12, bottomRight: 12, bottomLeft: 12, unit: "px" } },
  { label: "Soft (24px)", cfg: { topLeft: 24, topRight: 24, bottomRight: 24, bottomLeft: 24, unit: "px" } },
  { label: "Pill", cfg: { topLeft: 99, topRight: 99, bottomRight: 99, bottomLeft: 99, unit: "px" } },
  { label: "Circle (50%)", cfg: { topLeft: 50, topRight: 50, bottomRight: 50, bottomLeft: 50, unit: "%" } },
  { label: "Leaf", cfg: { topLeft: 32, topRight: 4, bottomRight: 32, bottomLeft: 4, unit: "px" } },
];

export function BorderRadiusClient() {
  const [config, setConfig] = useState<BorderRadiusConfig>(RADIUS_PRESETS[0].cfg);
  const [linked, setLinked] = useState(false);
  const { value, cssBlock } = buildBorderRadiusCss(config);

  const updateCorner = (
    corner: "topLeft" | "topRight" | "bottomRight" | "bottomLeft",
    nextVal: number
  ) => {
    if (linked) {
      setConfig((p) => ({
        ...p,
        topLeft: nextVal,
        topRight: nextVal,
        bottomRight: nextVal,
        bottomLeft: nextVal,
      }));
    } else {
      setConfig((p) => ({ ...p, [corner]: nextVal }));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-4">
        <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-heading font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={linked}
                  onChange={(e) => setLinked(e.target.checked)}
                  className="accent-[#527D9D]"
                />
                <span>Link corners</span>
              </label>

              <select
                aria-label="Border radius unit"
                value={config.unit}
                onChange={(e) =>
                  setConfig((p) => ({ ...p, unit: e.target.value as "px" | "%" }))
                }
                className="h-7 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono"
              >
                <option value="px">px</option>
                <option value="%">%</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setConfig(RADIUS_PRESETS[0].cfg)}
              className="text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {RADIUS_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setConfig(p.cfg)}
                className="px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold hover:border-[#527D9D] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2 border-t border-[#DCE8F1] dark:border-[#24384A]">
            {[
              { id: "br-tl", label: "Top Left", key: "topLeft" as const, val: config.topLeft },
              { id: "br-tr", label: "Top Right", key: "topRight" as const, val: config.topRight },
              { id: "br-br", label: "Bottom Right", key: "bottomRight" as const, val: config.bottomRight },
              { id: "br-bl", label: "Bottom Left", key: "bottomLeft" as const, val: config.bottomLeft },
            ].map((c) => (
              <div key={c.id}>
                <div className="flex justify-between text-xs font-heading font-semibold mb-1">
                  <label htmlFor={c.id}>{c.label}</label>
                  <span className="font-mono text-[#527D9D] dark:text-[#7DAAC9]">
                    {c.val}{config.unit}
                  </span>
                </div>
                <input
                  id={c.id}
                  type="range"
                  min={0}
                  max={config.unit === "%" ? 50 : 120}
                  value={c.val}
                  onChange={(e) => updateCorner(c.key, Number(e.target.value))}
                  className="w-full accent-[#527D9D]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-5">
        <div className="h-64 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex items-center justify-center p-8">
          <div
            className="w-44 h-44 bg-[#D3E8F7] dark:bg-[#1E3346] border-2 border-[#527D9D] flex items-center justify-center font-mono text-xs font-bold text-[#283D50] dark:text-[#EAF2F8]"
            style={{ borderRadius: value }}
          >
            {value}
          </div>
        </div>

        <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Generated CSS
            </span>
            <CopyCssButton text={cssBlock} />
          </div>
          <pre className="!rounded-none !border-0 text-xs">{cssBlock}</pre>
        </div>
      </div>
    </div>
  );
}
