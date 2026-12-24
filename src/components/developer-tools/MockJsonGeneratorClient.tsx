"use client";

import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  generateMockJson,
  MAX_MOCK_RECORD_COUNT,
  MOCK_FIELD_TYPES,
  MOCK_SCHEMA_PRESETS,
  MockFieldTypeDefinition,
  MockSchemaPreset,
} from "@/lib/developer-tools/mockJsonGenerator";

interface MockJsonGeneratorClientProps {
  exampleInput: string;
  placeholder: string;
}

const DEFAULT_RECORD_COUNT = 5;
const QUICK_COUNTS = [5, 10, 25, 50, 100];

export default function MockJsonGeneratorClient({
  exampleInput,
  placeholder,
}: MockJsonGeneratorClientProps) {
  const [schemaText, setSchemaText] = useState(exampleInput);
  const [activePresetId, setActivePresetId] = useState<string>("users");
  const [recordCountInput, setRecordCountInput] = useState<string>(
    String(DEFAULT_RECORD_COUNT)
  );
  const [indent, setIndent] = useState<2 | 4 | "compact">(2);
  const [wrapperKey, setWrapperKey] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail:
      "Pick a preset schema, click field types to customize, or write your own JSON structure.",
  });

  useEffect(() => {
    const initial = generateMockJson({
      schemaText: exampleInput,
      count: DEFAULT_RECORD_COUNT,
      indent: 2,
    });
    if (initial.ok) {
      setOutput(initial.output);
    }
  }, [exampleInput]);

  const runGeneration = (
    nextSchema: string,
    nextCountRaw: string = recordCountInput,
    nextIndent: 2 | 4 | "compact" = indent,
    nextWrapper: string = wrapperKey
  ) => {
    const parsedCount = Number(nextCountRaw.trim());
    const res = generateMockJson({
      schemaText: nextSchema,
      count: parsedCount,
      indent: nextIndent,
      wrapperKey: nextWrapper,
    });

    if (!res.ok) {
      setOutput("");
      setStatus({
        tone: "error",
        title: "Invalid schema or settings",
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
      title: "Mock JSON generated",
      detail: `${res.recordCount} ${res.recordCount === 1 ? "record" : "records"} · ${res.fieldCount} schema fields · ${res.formattedBytesLabel}.`,
    });
  };

  const handleSelectPreset = (preset: MockSchemaPreset) => {
    const formattedSchema = JSON.stringify(preset.schema, null, 2);
    setActivePresetId(preset.id);
    setSchemaText(formattedSchema);
    runGeneration(formattedSchema, recordCountInput, indent, wrapperKey);
  };

  const handleInsertFieldType = (fieldDef: MockFieldTypeDefinition) => {
    setActivePresetId("custom");
    try {
      const current = JSON.parse(schemaText);
      if (current && typeof current === "object" && !Array.isArray(current)) {
        const obj = { ...(current as Record<string, unknown>) };
        let keyName = fieldDef.defaultKey;
        let idx = 2;
        while (Object.prototype.hasOwnProperty.call(obj, keyName)) {
          keyName = `${fieldDef.defaultKey}${idx++}`;
        }
        obj[keyName] = fieldDef.id;
        const nextSchema = JSON.stringify(obj, null, 2);
        setSchemaText(nextSchema);
        runGeneration(nextSchema, recordCountInput, indent, wrapperKey);
        return;
      }
    } catch {
      // Fall back to starter object when current editor text is empty or invalid JSON
    }

    const fallbackSchema = JSON.stringify({ [fieldDef.defaultKey]: fieldDef.id }, null, 2);
    setSchemaText(fallbackSchema);
    runGeneration(fallbackSchema, recordCountInput, indent, wrapperKey);
  };

  const handleLoadExample = () => {
    setActivePresetId("users");
    setRecordCountInput(String(DEFAULT_RECORD_COUNT));
    setIndent(2);
    setWrapperKey("");
    setSchemaText(exampleInput);
    runGeneration(exampleInput, String(DEFAULT_RECORD_COUNT), 2, "");
  };

  const handleClear = () => {
    setActivePresetId("custom");
    setSchemaText("");
    setOutput("");
    setRecordCountInput(String(DEFAULT_RECORD_COUNT));
    setWrapperKey("");
    setStatus({
      tone: "idle",
      title: "Reset.",
      detail: "Choose a preset or enter a custom JSON schema to generate mock data.",
    });
  };

  return (
    <div className="space-y-4">
      {/* Ready-Made Presets Bar */}
      <div className="p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] shrink-0">
          Schema Presets
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {MOCK_SCHEMA_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3 py-1.5 rounded-[6px] border text-xs font-heading font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Action & Generation Settings Bar */}
      <ToolActionBar
        primaryLabel="Generate Mock JSON"
        onPrimaryAction={() => runGeneration(schemaText)}
        onLoadExample={handleLoadExample}
        onClear={handleClear}
        copyText={output}
        copyLabel="Copy JSON"
        downloadContent={output}
        downloadFilename={`mock-${activePresetId || "custom"}-${recordCountInput || "data"}.json`}
        downloadMimeType="application/json;charset=utf-8"
      >
        <div className="flex flex-wrap items-center gap-3 pl-1">
          <div className="flex items-center gap-1.5">
            <label
              htmlFor="mock-record-count"
              className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
            >
              Records:
            </label>
            <input
              id="mock-record-count"
              type="number"
              min={1}
              max={MAX_MOCK_RECORD_COUNT}
              value={recordCountInput}
              onChange={(e) => setRecordCountInput(e.target.value)}
              className="w-20 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8] focus:outline-none focus:ring-2 focus:ring-[#527D9D]"
            />
            <div className="hidden sm:flex items-center gap-1">
              {QUICK_COUNTS.map((presetCount) => (
                <button
                  key={presetCount}
                  type="button"
                  onClick={() => {
                    const nextVal = String(presetCount);
                    setRecordCountInput(nextVal);
                    if (schemaText.trim()) {
                      runGeneration(schemaText, nextVal, indent, wrapperKey);
                    }
                  }}
                  className={`px-2 py-1 rounded-[4px] text-[11px] font-mono border transition-colors cursor-pointer ${
                    recordCountInput === String(presetCount)
                      ? "border-[#527D9D] bg-[#E5F1FA] dark:bg-[#172837] text-[#283D50] dark:text-[#EAF2F8] font-bold"
                      : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#687A89] dark:text-[#9BB0C2] hover:border-[#A9CCE5]"
                  }`}
                >
                  {presetCount}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <label
              htmlFor="mock-output-indent"
              className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
            >
              Format:
            </label>
            <select
              id="mock-output-indent"
              value={String(indent)}
              onChange={(e) => {
                const raw = e.target.value;
                const nextIndent: 2 | 4 | "compact" =
                  raw === "compact" ? "compact" : raw === "4" ? 4 : 2;
                setIndent(nextIndent);
                if (schemaText.trim()) {
                  runGeneration(schemaText, recordCountInput, nextIndent, wrapperKey);
                }
              }}
              className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8]"
            >
              <option value="2">Pretty (2 spaces)</option>
              <option value="4">Pretty (4 spaces)</option>
              <option value="compact">Minified</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label
              htmlFor="mock-wrapper-key"
              className="text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
            >
              Root Key:
            </label>
            <input
              id="mock-wrapper-key"
              type="text"
              value={wrapperKey}
              onChange={(e) => setWrapperKey(e.target.value)}
              placeholder="Optional (e.g. data)"
              className="w-32 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/55 focus:outline-none focus:ring-2 focus:ring-[#527D9D]"
            />
          </div>
        </div>
      </ToolActionBar>

      <StatusBanner status={status} />

      {/* Split Schema Editor & Output Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-4">
          <CodePanel
            id="mock-schema-input"
            label="Custom JSON Schema"
            value={schemaText}
            onChange={(val) => {
              setActivePresetId("custom");
              setSchemaText(val);
            }}
            placeholder={placeholder}
          />

          {/* Interactive Built-In Field Type Picker */}
          <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]">
                Built-In Field Types (Click to Add)
              </h2>
              <span className="font-mono text-[11px] text-[#687A89] dark:text-[#9BB0C2]">
                {MOCK_FIELD_TYPES.length} types · Nested objects supported
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MOCK_FIELD_TYPES.map((field) => (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => handleInsertFieldType(field)}
                  title={`Insert "${field.defaultKey}": "${field.id}"`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#527D9D] hover:bg-[#E5F1FA] dark:hover:bg-[#172837] text-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
                  <span className="font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                    {field.label}
                  </span>
                  <span className="font-mono text-[10px] text-[#687A89] dark:text-[#9BB0C2]">
                    {field.id}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <CodePanel
          id="mock-json-output"
          label="Generated Mock JSON Preview"
          value={output}
          readOnly
          placeholder="Click Generate Mock JSON to preview realistic sample data..."
          rows={20}
        />
      </div>
    </div>
  );
}
