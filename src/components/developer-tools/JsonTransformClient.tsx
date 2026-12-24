"use client";

import React, { useState } from "react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  formatByteCount,
  formatJson,
  JsonIndentOption,
  JsonStructureStats,
  minifyJson,
  validateJson,
} from "@/lib/developer-tools/jsonTools";

interface JsonTransformClientProps {
  mode: "formatter" | "validator" | "minifier";
  exampleInput: string;
  placeholder: string;
}

export default function JsonTransformClient({
  mode,
  exampleInput,
  placeholder,
}: JsonTransformClientProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState<JsonIndentOption>(2);
  const [validationStats, setValidationStats] = useState<JsonStructureStats | null>(null);
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Paste JSON below or load the example payload. Processing happens strictly in your browser.",
  });

  const runAction = (sourceText: string, nextIndent: JsonIndentOption = indent) => {
    if (mode === "formatter") {
      const res = formatJson(sourceText, nextIndent);
      if (!res.ok) {
        setOutput("");
        setStatus({
          tone: "error",
          title: "Invalid JSON syntax",
          detail: res.error.message,
          line: res.error.line,
          column: res.error.column,
          snippet: res.error.snippet,
        });
        return;
      }
      setOutput(res.output);
      setStatus({
        tone: "success",
        title: "Formatted cleanly",
        detail: `Root ${res.stats.rootType} · ${res.stats.topLevelCount} top-level entries · depth ${res.stats.maxDepth} · ${formatByteCount(res.outputBytes)}.`,
      });
      return;
    }

    if (mode === "minifier") {
      const res = minifyJson(sourceText);
      if (!res.ok) {
        setOutput("");
        setStatus({
          tone: "error",
          title: "Cannot minify invalid JSON",
          detail: res.error.message,
          line: res.error.line,
          column: res.error.column,
          snippet: res.error.snippet,
        });
        return;
      }
      const saved = Math.max(0, res.inputBytes - res.outputBytes);
      const pct =
        res.inputBytes > 0 ? Math.round((saved / res.inputBytes) * 100) : 0;
      setOutput(res.output);
      setStatus({
        tone: "success",
        title: "Minified successfully",
        detail: `Reduced from ${formatByteCount(res.inputBytes)} to ${formatByteCount(res.outputBytes)} (saved ${formatByteCount(saved)}, ${pct}%).`,
      });
      return;
    }

    const res = validateJson(sourceText);
    if (!res.ok) {
      setValidationStats(null);
      setStatus({
        tone: "error",
        title: "Invalid JSON",
        detail: res.error.message,
        line: res.error.line,
        column: res.error.column,
        snippet: res.error.snippet,
      });
      return;
    }

    setValidationStats(res.stats);
    setStatus({
      tone: "success",
      title: "Valid JSON (RFC 8259)",
      detail: `Root ${res.stats.rootType} with ${res.stats.topLevelCount} top-level items, ${res.stats.totalNodes} total nodes, max depth ${res.stats.maxDepth}.`,
    });
  };

  const handleLoadExample = () => {
    setInput(exampleInput);
    runAction(exampleInput);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setValidationStats(null);
    setStatus({
      tone: "idle",
      title: "Cleared.",
      detail: "Paste JSON to test or inspect locally.",
    });
  };

  const primaryLabel =
    mode === "formatter"
      ? "Format JSON"
      : mode === "minifier"
        ? "Minify JSON"
        : "Validate JSON";

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel={primaryLabel}
        onPrimaryAction={() => runAction(input)}
        onLoadExample={handleLoadExample}
        onClear={handleClear}
        copyText={mode === "validator" ? "" : output}
        copyLabel={mode === "formatter" ? "Copy Formatted JSON" : "Copy Minified JSON"}
      >
        {mode === "formatter" && (
          <div className="flex items-center gap-1.5 pl-1">
            <label
              htmlFor="json-indent-select"
              className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
            >
              Indent:
            </label>
            <select
              id="json-indent-select"
              value={String(indent)}
              onChange={(e) => {
                const raw = e.target.value;
                const nextIndent: JsonIndentOption =
                  raw === "tab" ? "tab" : raw === "4" ? 4 : 2;
                setIndent(nextIndent);
                if (input.trim()) {
                  runAction(input, nextIndent);
                }
              }}
              className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8] focus:outline-none focus:ring-2 focus:ring-[#527D9D]"
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tab">Tab</option>
            </select>
          </div>
        )}
      </ToolActionBar>

      <StatusBanner status={status} />

      {mode === "validator" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8">
            <CodePanel
              id="json-validator-input"
              label="JSON Input"
              value={input}
              onChange={setInput}
              placeholder={placeholder}
            />
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] h-full flex flex-col">
              <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]">
                  Validation Report
                </h2>
              </div>

              <div className="p-5 flex-1 space-y-4 text-sm">
                {validationStats ? (
                  <dl className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Syntax Status</dt>
                      <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                        Valid
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Root Type</dt>
                      <dd className="font-mono font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                        {validationStats.rootType}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Top-Level Items</dt>
                      <dd className="font-mono font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                        {validationStats.topLevelCount}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Total Nodes</dt>
                      <dd className="font-mono font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                        {validationStats.totalNodes}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Max Nesting Depth</dt>
                      <dd className="font-mono font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                        {validationStats.maxDepth}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-[#687A89] dark:text-[#9BB0C2]">Payload Size</dt>
                      <dd className="font-mono font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                        {formatByteCount(validationStats.bytes)}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] space-y-2 leading-relaxed">
                    <p>
                      Click <strong>Validate JSON</strong> to inspect syntax strictness, root type, depth, and node counts.
                    </p>
                    <p>
                      Empty strings, comments, single-quoted keys, and trailing commas are flagged with exact line and column positions.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <CodePanel
            id={`json-${mode}-input`}
            label="Input JSON"
            value={input}
            onChange={setInput}
            placeholder={placeholder}
          />
          <CodePanel
            id={`json-${mode}-output`}
            label={mode === "formatter" ? "Formatted Output" : "Minified Output"}
            value={output}
            readOnly
            placeholder={
              mode === "formatter"
                ? "Formatted JSON will appear here..."
                : "Single-line minified JSON will appear here..."
            }
          />
        </div>
      )}
    </div>
  );
}
