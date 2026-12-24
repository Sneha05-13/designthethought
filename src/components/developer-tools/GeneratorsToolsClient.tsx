"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Plus, Trash2 } from "lucide-react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  CssBoilerplateOptions,
  EnvPair,
  formatEnvPairs,
  generateCssBoilerplate,
  generateHtmlBoilerplate,
  generateJsBoilerplate,
  generateRandomDataset,
  generateUuidList,
  HtmlBoilerplateOptions,
  JsBoilerplateOptions,
  parseEnvText,
} from "@/lib/developer-tools/generatorTools";
import { MOCK_FIELD_TYPES, MockFieldTypeId } from "@/lib/developer-tools/mockJsonGenerator";

export function UuidGeneratorClient() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [withHyphens, setWithHyphens] = useState(true);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    setUuids(generateUuidList(5, false, true));
  }, []);

  const regenerate = (c = count, up = uppercase, hyph = withHyphens) => {
    setUuids(generateUuidList(c, up, hyph));
  };

  const copyOne = async (val: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Regenerate UUIDs"
        onPrimaryAction={() => regenerate()}
        onLoadExample={() => {
          setCount(5);
          setUppercase(false);
          setWithHyphens(true);
          regenerate(5, false, true);
        }}
        onClear={() => setUuids([])}
        copyText={uuids.join("\n")}
        copyLabel="Copy All"
        downloadContent={uuids.join("\n")}
        downloadFilename="uuids.txt"
      >
        <div className="flex flex-wrap items-center gap-3 pl-1">
          <label htmlFor="uuid-count" className="text-xs font-heading font-semibold">
            Count:
          </label>
          <input
            id="uuid-count"
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => {
              const next = Math.max(1, Math.min(100, Number(e.target.value) || 1));
              setCount(next);
              regenerate(next, uppercase, withHyphens);
            }}
            className="w-20 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />
          <label className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => {
                setUppercase(e.target.checked);
                regenerate(count, e.target.checked, withHyphens);
              }}
              className="accent-[#527D9D]"
            />
            <span>Uppercase</span>
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={withHyphens}
              onChange={(e) => {
                setWithHyphens(e.target.checked);
                regenerate(count, uppercase, e.target.checked);
              }}
              className="accent-[#527D9D]"
            />
            <span>Hyphens</span>
          </label>
        </div>
      </ToolActionBar>

      <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-4">
        {uuids.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#687A89] dark:text-[#9BB0C2]">
            Cleared. Click <strong>Regenerate UUIDs</strong> to create fresh RFC 4122 v4 identifiers.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto">
            {uuids.map((idVal, idx) => (
              <div
                key={`${idVal}-${idx}`}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs sm:text-[13px]"
              >
                <span className="truncate">{idVal}</span>
                <button
                  type="button"
                  onClick={() => void copyOne(idVal, idx)}
                  aria-label={`Copy UUID ${idx + 1}`}
                  className="p-1.5 rounded hover:bg-[#E5F1FA] dark:hover:bg-[#172837] text-[#527D9D] shrink-0 cursor-pointer"
                >
                  {copiedIdx === idx ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const INITIAL_ENV_PAIRS: EnvPair[] = [
  { key: "NEXT_PUBLIC_APP_NAME", value: "Design The Thought" },
  { key: "NEXT_PUBLIC_BASE_URL", value: "http://localhost:3000" },
  { key: "LOG_LEVEL", value: "info" },
  { key: "GREETING_BANNER", value: "Hello # Developer Toolkit" },
];

export function EnvFormatterClient({ exampleInput }: { exampleInput: string }) {
  const [pairs, setPairs] = useState<EnvPair[]>(INITIAL_ENV_PAIRS);
  const [importText, setImportText] = useState("");
  const [sortAlpha, setSortAlpha] = useState(false);

  const formattedEnv = formatEnvPairs(pairs, sortAlpha);

  const handleImport = (raw: string) => {
    const parsed = parseEnvText(raw);
    if (parsed.length > 0) {
      setPairs(parsed);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 p-3.5 rounded-[6px] border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200">
        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong>Security reminder:</strong> Never paste real production API secrets, private tokens, or database passwords into shared or public devices. Format non-sensitive template keys here and fill real secrets offline in your local terminal.
        </span>
      </div>

      <ToolActionBar
        primaryLabel="Format Pairs"
        onPrimaryAction={() => {
          if (importText.trim()) handleImport(importText);
        }}
        onLoadExample={() => {
          setImportText(exampleInput);
          handleImport(exampleInput);
        }}
        onClear={() => {
          setPairs([{ key: "", value: "" }]);
          setImportText("");
        }}
        copyText={formattedEnv}
        copyLabel="Copy .env"
        downloadContent={formattedEnv}
        downloadFilename=".env.example"
      >
        <label className="inline-flex items-center gap-2 text-xs font-heading font-semibold pl-1 cursor-pointer">
          <input
            type="checkbox"
            checked={sortAlpha}
            onChange={(e) => setSortAlpha(e.target.checked)}
            className="accent-[#527D9D]"
          />
          <span>Sort keys A–Z</span>
        </label>
      </ToolActionBar>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
                Key / Value Pairs
              </span>
              <button
                type="button"
                onClick={() => setPairs((p) => [...p, { key: "", value: "" }])}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Variable</span>
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {pairs.map((row, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={`Key ${idx + 1}`}
                    value={row.key}
                    onChange={(e) =>
                      setPairs((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, key: e.target.value } : item))
                      )
                    }
                    placeholder="KEY_NAME"
                    className="w-5/12 h-8 px-2.5 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                  />
                  <input
                    type="text"
                    aria-label={`Value ${idx + 1}`}
                    value={row.value}
                    onChange={(e) =>
                      setPairs((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item))
                      )
                    }
                    placeholder="value"
                    className="w-7/12 h-8 px-2.5 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPairs((prev) =>
                        prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                      )
                    }
                    aria-label="Remove variable"
                    className="p-1 text-[#687A89] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="env-import-box" className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
                Import Existing .env Text
              </label>
              <button
                type="button"
                onClick={() => handleImport(importText)}
                className="px-2.5 py-1 rounded bg-[#283D50] dark:bg-[#527D9D] text-white text-xs font-heading font-semibold cursor-pointer"
              >
                Import into Pairs
              </button>
            </div>
            <textarea
              id="env-import-box"
              rows={4}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={"PORT=3000\nSITE_TITLE=Design The Thought"}
              className="w-full p-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <CodePanel
            id="env-formatted-out"
            label="Formatted .env Output"
            value={formattedEnv}
            readOnly
            placeholder="Formatted KEY=VALUE lines will appear here..."
          />
        </div>
      </div>
    </div>
  );
}

const DEFAULT_RANDOM_FIELDS: Array<{ id: string; enabled: boolean; key: string; type: MockFieldTypeId }> = [
  { id: "f1", enabled: true, key: "name", type: "fullName" },
  { id: "f2", enabled: true, key: "email", type: "email" },
  { id: "f3", enabled: true, key: "phone", type: "phone" },
  { id: "f4", enabled: true, key: "score", type: "number" },
  { id: "f5", enabled: true, key: "createdDate", type: "date" },
  { id: "f6", enabled: true, key: "address", type: "address" },
  { id: "f7", enabled: true, key: "verified", type: "boolean" },
];

export function RandomDataGeneratorClient() {
  const [fields, setFields] = useState(DEFAULT_RANDOM_FIELDS);
  const [count, setCount] = useState(10);
  const [tab, setTab] = useState<"json" | "csv">("json");
  const [dataset, setDataset] = useState<{ json: string; csv: string }>({ json: "", csv: "" });
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Choose fields and record count, then export JSON or CSV locally.",
  });

  useEffect(() => {
    const res = generateRandomDataset(
      DEFAULT_RANDOM_FIELDS.map((f) => ({ key: f.key, type: f.type })),
      10
    );
    if (res.ok) {
      setDataset({ json: res.json, csv: res.csv });
    }
  }, []);

  const runGenerate = () => {
    const active = fields
      .filter((f) => f.enabled && f.key.trim())
      .map((f) => ({ key: f.key.trim(), type: f.type }));

    const res = generateRandomDataset(active, count);
    if (!res.ok) {
      setStatus({ tone: "error", title: "Cannot generate data", detail: res.message });
      return;
    }
    setDataset({ json: res.json, csv: res.csv });
    setStatus({
      tone: "success",
      title: "Sample dataset ready",
      detail: `Generated ${res.rowCount} records across ${active.length} fields in both JSON and CSV formats.`,
    });
  };

  const activeOutput = tab === "json" ? dataset.json : dataset.csv;

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Generate Random Data"
        onPrimaryAction={runGenerate}
        onLoadExample={() => {
          setFields(DEFAULT_RANDOM_FIELDS);
          setCount(10);
          runGenerate();
        }}
        onClear={() => {
          setDataset({ json: "", csv: "" });
          setStatus({ tone: "idle", title: "Cleared." });
        }}
        copyText={activeOutput}
        copyLabel={tab === "json" ? "Copy JSON" : "Copy CSV"}
        downloadContent={activeOutput}
        downloadFilename={tab === "json" ? "random-data.json" : "random-data.csv"}
        downloadMimeType={
          tab === "json" ? "application/json;charset=utf-8" : "text/csv;charset=utf-8"
        }
      >
        <div className="flex flex-wrap items-center gap-3 pl-1">
          <label htmlFor="rand-count" className="text-xs font-heading font-semibold">
            Records:
          </label>
          <input
            id="rand-count"
            type="number"
            min={1}
            max={200}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))}
            className="w-20 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />

          <div className="inline-flex rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden">
            {(["json", "csv"] as const).map((formatTab) => (
              <button
                key={formatTab}
                type="button"
                onClick={() => setTab(formatTab)}
                className={`px-3 py-1 text-xs font-heading font-bold uppercase cursor-pointer ${
                  tab === formatTab
                    ? "bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "bg-[#FFFFFF] dark:bg-[#15212C]"
                }`}
              >
                {formatTab}
              </button>
            ))}
          </div>
        </div>
      </ToolActionBar>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Field Selection
            </span>
            <button
              type="button"
              onClick={() =>
                setFields((p) => [
                  ...p,
                  {
                    id: `f-${Date.now()}`,
                    enabled: true,
                    key: `custom_${p.length + 1}`,
                    type: "text",
                  },
                ])
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Field</span>
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {fields.map((field) => (
              <div key={field.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  aria-label={`Include ${field.key}`}
                  checked={field.enabled}
                  onChange={(e) =>
                    setFields((prev) =>
                      prev.map((f) =>
                        f.id === field.id ? { ...f, enabled: e.target.checked } : f
                      )
                    )
                  }
                  className="accent-[#527D9D]"
                />
                <input
                  type="text"
                  aria-label={`Field key for ${field.key}`}
                  value={field.key}
                  onChange={(e) =>
                    setFields((prev) =>
                      prev.map((f) =>
                        f.id === field.id ? { ...f, key: e.target.value } : f
                      )
                    )
                  }
                  className="w-5/12 h-8 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                />
                <select
                  aria-label={`Type for ${field.key}`}
                  value={field.type}
                  onChange={(e) =>
                    setFields((prev) =>
                      prev.map((f) =>
                        f.id === field.id ? { ...f, type: e.target.value as MockFieldTypeId } : f
                      )
                    )
                  }
                  className="w-7/12 h-8 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                >
                  {MOCK_FIELD_TYPES.map((ft) => (
                    <option key={ft.id} value={ft.id}>
                      {ft.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <CodePanel
            id="random-data-out"
            label={`${tab.toUpperCase()} Output`}
            value={activeOutput}
            readOnly
            placeholder="Generated records will appear here..."
          />
        </div>
      </div>
    </div>
  );
}

const INITIAL_HTML_OPTS: HtmlBoilerplateOptions = {
  title: "My Web Page",
  description: "Clean semantic HTML5 starter template.",
  lang: "en",
  includeViewport: true,
  includeStylesheet: true,
  stylesheetHref: "styles.css",
  includeScript: true,
  scriptSrc: "main.js",
  includeLandmarks: true,
};

export function HtmlBoilerplateClient() {
  const [opts, setOpts] = useState<HtmlBoilerplateOptions>(INITIAL_HTML_OPTS);
  const code = generateHtmlBoilerplate(opts);

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Reset Template"
        onPrimaryAction={() => setOpts(INITIAL_HTML_OPTS)}
        onLoadExample={() => setOpts(INITIAL_HTML_OPTS)}
        onClear={() =>
          setOpts({
            title: "Document",
            description: "",
            lang: "en",
            includeViewport: true,
            includeStylesheet: false,
            stylesheetHref: "styles.css",
            includeScript: false,
            scriptSrc: "main.js",
            includeLandmarks: false,
          })
        }
        copyText={code}
        copyLabel="Copy HTML"
        downloadContent={code}
        downloadFilename="index.html"
        downloadMimeType="text/html;charset=utf-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
          <div>
            <label htmlFor="html-title" className="block text-xs font-heading font-semibold mb-1">
              Page Title
            </label>
            <input
              id="html-title"
              type="text"
              value={opts.title}
              onChange={(e) => setOpts((p) => ({ ...p, title: e.target.value }))}
              className="w-full h-9 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label htmlFor="html-desc" className="block text-xs font-heading font-semibold mb-1">
                Meta Description
              </label>
              <input
                id="html-desc"
                type="text"
                value={opts.description}
                onChange={(e) => setOpts((p) => ({ ...p, description: e.target.value }))}
                className="w-full h-9 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs"
              />
            </div>
            <div>
              <label htmlFor="html-lang" className="block text-xs font-heading font-semibold mb-1">
                Lang
              </label>
              <input
                id="html-lang"
                type="text"
                value={opts.lang}
                onChange={(e) => setOpts((p) => ({ ...p, lang: e.target.value }))}
                className="w-full h-9 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#DCE8F1] dark:border-[#24384A] text-xs font-heading font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={opts.includeViewport}
                onChange={(e) => setOpts((p) => ({ ...p, includeViewport: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <span>Include responsive viewport meta</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={opts.includeLandmarks}
                onChange={(e) => setOpts((p) => ({ ...p, includeLandmarks: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <span>Include semantic header, main &amp; footer</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                id="html-css-check"
                type="checkbox"
                checked={opts.includeStylesheet}
                onChange={(e) => setOpts((p) => ({ ...p, includeStylesheet: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <label htmlFor="html-css-check" className="cursor-pointer">
                Stylesheet:
              </label>
              <input
                type="text"
                aria-label="Stylesheet path"
                value={opts.stylesheetHref}
                onChange={(e) => setOpts((p) => ({ ...p, stylesheetHref: e.target.value }))}
                className="flex-1 h-7 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs font-normal"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                id="html-js-check"
                type="checkbox"
                checked={opts.includeScript}
                onChange={(e) => setOpts((p) => ({ ...p, includeScript: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <label htmlFor="html-js-check" className="cursor-pointer">
                Script (defer):
              </label>
              <input
                type="text"
                aria-label="Script path"
                value={opts.scriptSrc}
                onChange={(e) => setOpts((p) => ({ ...p, scriptSrc: e.target.value }))}
                className="flex-1 h-7 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs font-normal"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <CodePanel
            id="html-boilerplate-out"
            label="Generated HTML5 Template"
            value={code}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}

const INITIAL_CSS_OPTS: CssBoilerplateOptions = {
  includeReset: true,
  includeVariables: true,
  includeTypography: true,
  includeContainer: true,
  includeResponsive: true,
};

export function CssBoilerplateClient() {
  const [opts, setOpts] = useState<CssBoilerplateOptions>(INITIAL_CSS_OPTS);
  const code = generateCssBoilerplate(opts);

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Select All Sections"
        onPrimaryAction={() => setOpts(INITIAL_CSS_OPTS)}
        onLoadExample={() => setOpts(INITIAL_CSS_OPTS)}
        onClear={() =>
          setOpts({
            includeReset: false,
            includeVariables: false,
            includeTypography: false,
            includeContainer: false,
            includeResponsive: false,
          })
        }
        copyText={code}
        copyLabel="Copy CSS"
        downloadContent={code}
        downloadFilename="styles.css"
        downloadMimeType="text/css;charset=utf-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3 text-xs font-heading font-semibold">
          <span className="uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] block">
            Stylesheet Sections
          </span>
          {[
            { key: "includeReset" as const, label: "Box-sizing reset & zero body margin" },
            { key: "includeVariables" as const, label: ":root CSS custom properties" },
            { key: "includeTypography" as const, label: "System typography & fluid images" },
            { key: "includeContainer" as const, label: "Centered .container utility" },
            { key: "includeResponsive" as const, label: "Responsive grid & reduced motion" },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-2.5 p-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] cursor-pointer">
              <input
                type="checkbox"
                checked={opts[item.key]}
                onChange={(e) => setOpts((p) => ({ ...p, [item.key]: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>

        <div className="lg:col-span-8">
          <CodePanel
            id="css-boilerplate-out"
            label="Generated CSS Starter"
            value={code}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}

const INITIAL_JS_OPTS: JsBoilerplateOptions = {
  useStrict: true,
  includeDomReady: true,
  includeHelpers: true,
  includeEventListener: true,
  moduleExports: false,
};

export function JsBoilerplateClient() {
  const [opts, setOpts] = useState<JsBoilerplateOptions>(INITIAL_JS_OPTS);
  const code = generateJsBoilerplate(opts);

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Select Standard Starter"
        onPrimaryAction={() => setOpts(INITIAL_JS_OPTS)}
        onLoadExample={() => setOpts(INITIAL_JS_OPTS)}
        onClear={() =>
          setOpts({
            useStrict: false,
            includeDomReady: false,
            includeHelpers: false,
            includeEventListener: false,
            moduleExports: false,
          })
        }
        copyText={code}
        copyLabel="Copy JS"
        downloadContent={code}
        downloadFilename="main.js"
        downloadMimeType="application/javascript;charset=utf-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3 text-xs font-heading font-semibold">
          <span className="uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] block">
            Script Modules
          </span>
          {[
            { key: "useStrict" as const, label: "'use strict' directive (classic script)" },
            { key: "includeDomReady" as const, label: "DOMContentLoaded ready wrapper" },
            { key: "includeHelpers" as const, label: "Reusable debounce & formatCount helpers" },
            { key: "includeEventListener" as const, label: "Click event listener example" },
            { key: "moduleExports" as const, label: "ES module export statement" },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-2.5 p-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] cursor-pointer">
              <input
                type="checkbox"
                checked={opts[item.key]}
                onChange={(e) => setOpts((p) => ({ ...p, [item.key]: e.target.checked }))}
                className="accent-[#527D9D]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>

        <div className="lg:col-span-8">
          <CodePanel
            id="js-boilerplate-out"
            label="Generated JavaScript Starter"
            value={code}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}
