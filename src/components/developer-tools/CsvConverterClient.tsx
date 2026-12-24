"use client";

import React, { useState } from "react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  CsvDelimiter,
  csvToJson,
  jsonToCsv,
  NestedStrategy,
} from "@/lib/developer-tools/csvTools";

interface CsvConverterClientProps {
  mode: "json-to-csv" | "csv-to-json";
  exampleInput: string;
  placeholder: string;
}

export default function CsvConverterClient({
  mode,
  exampleInput,
  placeholder,
}: CsvConverterClientProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [csvDelimiter, setCsvDelimiter] = useState<CsvDelimiter>(",");
  const [autoDelimiter, setAutoDelimiter] = useState<CsvDelimiter | "auto">("auto");
  const [nestedStrategy, setNestedStrategy] = useState<NestedStrategy>("flatten");
  const [inferTypes, setInferTypes] = useState(false);

  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail:
      mode === "json-to-csv"
        ? "Paste a JSON array of objects and click Convert to CSV."
        : "Paste CSV text with a header row and click Convert to JSON.",
  });

  const runConversion = (
    sourceText: string,
    opts?: {
      delimiter?: CsvDelimiter;
      autoDelim?: CsvDelimiter | "auto";
      nested?: NestedStrategy;
      infer?: boolean;
    }
  ) => {
    if (mode === "json-to-csv") {
      const res = jsonToCsv(sourceText, {
        delimiter: opts?.delimiter ?? csvDelimiter,
        nestedStrategy: opts?.nested ?? nestedStrategy,
      });

      if (!res.ok) {
        setOutput("");
        setStatus({
          tone: "error",
          title: "JSON to CSV conversion failed",
          detail: res.message,
          line: res.line,
          column: res.column,
          snippet: res.snippet,
        });
        return;
      }

      setOutput(res.csv);
      setStatus({
        tone: "success",
        title: "CSV generated",
        detail: `${res.rowCount} data rows · ${res.columnCount} columns (${res.headers.slice(0, 6).join(", ")}${res.headers.length > 6 ? ", ..." : ""}).`,
      });
      return;
    }

    const res = csvToJson(sourceText, {
      delimiter: opts?.autoDelim ?? autoDelimiter,
      inferTypes: opts?.infer ?? inferTypes,
    });

    if (!res.ok) {
      setOutput("");
      setStatus({
        tone: "error",
        title: "CSV parsing failed",
        detail: res.message,
        line: res.line,
      });
      return;
    }

    const delimName =
      res.detectedDelimiter === "\t"
        ? "Tab"
        : res.detectedDelimiter === ";"
          ? "Semicolon"
          : "Comma";

    setOutput(res.json);
    setStatus({
      tone: "success",
      title: "JSON generated",
      detail: `${res.rowCount} objects · ${res.columnCount} columns · ${delimName}-separated.`,
    });
  };

  const handleLoadExample = () => {
    setInput(exampleInput);
    runConversion(exampleInput);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus({
      tone: "idle",
      title: "Cleared.",
      detail: "Paste new data or load the example input.",
    });
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel={mode === "json-to-csv" ? "Convert to CSV" : "Convert to JSON"}
        onPrimaryAction={() => runConversion(input)}
        onLoadExample={handleLoadExample}
        onClear={handleClear}
        copyText={output}
        copyLabel={mode === "json-to-csv" ? "Copy CSV" : "Copy JSON"}
        downloadContent={output}
        downloadFilename={mode === "json-to-csv" ? "converted-data.csv" : "converted-data.json"}
        downloadMimeType={
          mode === "json-to-csv"
            ? "text/csv;charset=utf-8"
            : "application/json;charset=utf-8"
        }
      >
        {mode === "json-to-csv" ? (
          <div className="flex flex-wrap items-center gap-3 pl-1">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="json-csv-delimiter"
                className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
              >
                Delimiter:
              </label>
              <select
                id="json-csv-delimiter"
                value={csvDelimiter}
                onChange={(e) => {
                  const next = e.target.value as CsvDelimiter;
                  setCsvDelimiter(next);
                  if (input.trim()) runConversion(input, { delimiter: next });
                }}
                className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8]"
              >
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;)</option>
                <option value="&#9;">Tab (\t)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="json-csv-nested"
                className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
              >
                Nested Objects:
              </label>
              <select
                id="json-csv-nested"
                value={nestedStrategy}
                onChange={(e) => {
                  const next = e.target.value as NestedStrategy;
                  setNestedStrategy(next);
                  if (input.trim()) runConversion(input, { nested: next });
                }}
                className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading text-[#283D50] dark:text-[#EAF2F8]"
              >
                <option value="flatten">Dot-Notation Flatten</option>
                <option value="json-string">JSON Stringify</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 pl-1">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="csv-json-delimiter"
                className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
              >
                Delimiter:
              </label>
              <select
                id="csv-json-delimiter"
                value={autoDelimiter}
                onChange={(e) => {
                  const next = e.target.value as CsvDelimiter | "auto";
                  setAutoDelimiter(next);
                  if (input.trim()) runConversion(input, { autoDelim: next });
                }}
                className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8]"
              >
                <option value="auto">Auto-detect</option>
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;)</option>
                <option value="&#9;">Tab (\t)</option>
              </select>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] cursor-pointer">
              <input
                type="checkbox"
                checked={inferTypes}
                onChange={(e) => {
                  const next = e.target.checked;
                  setInferTypes(next);
                  if (input.trim()) runConversion(input, { infer: next });
                }}
                className="rounded border-[#A9CCE5] text-[#527D9D] focus:ring-[#527D9D]"
              />
              <span>Auto-detect numbers &amp; booleans</span>
            </label>
          </div>
        )}
      </ToolActionBar>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id={`${mode}-input`}
          label={mode === "json-to-csv" ? "JSON Input" : "CSV Input"}
          value={input}
          onChange={setInput}
          placeholder={placeholder}
        />
        <CodePanel
          id={`${mode}-output`}
          label={mode === "json-to-csv" ? "CSV Output" : "JSON Output"}
          value={output}
          readOnly
          placeholder={
            mode === "json-to-csv"
              ? "RFC 4180 CSV rows will appear here..."
              : "Formatted JSON array will appear here..."
          }
        />
      </div>
    </div>
  );
}
