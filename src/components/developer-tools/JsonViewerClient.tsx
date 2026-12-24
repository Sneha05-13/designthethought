"use client";

import React, { useState } from "react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import JsonTreeView from "./JsonTreeView";
import { parseJsonWithDetails } from "@/lib/developer-tools/jsonTools";

interface JsonViewerClientProps {
  exampleInput: string;
  placeholder: string;
}

export default function JsonViewerClient({
  exampleInput,
  placeholder,
}: JsonViewerClientProps) {
  const [input, setInput] = useState("");
  const [parsedValue, setParsedValue] = useState<unknown>(undefined);
  const [hasParsed, setHasParsed] = useState(false);
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Paste JSON and click View Tree, or load the example payload.",
  });

  const renderTree = (sourceText: string) => {
    const res = parseJsonWithDetails(sourceText);
    if (!res.ok) {
      setHasParsed(false);
      setParsedValue(undefined);
      setStatus({
        tone: "error",
        title: "Cannot build JSON tree",
        detail: res.error.message,
        line: res.error.line,
        column: res.error.column,
        snippet: res.error.snippet,
      });
      return;
    }

    setParsedValue(res.value);
    setHasParsed(true);
    setStatus({
      tone: "success",
      title: "Tree ready",
      detail: `Root ${res.stats.rootType} · ${res.stats.totalNodes} nodes · max depth ${res.stats.maxDepth}.`,
    });
  };

  const handleLoadExample = () => {
    setInput(exampleInput);
    renderTree(exampleInput);
  };

  const handleClear = () => {
    setInput("");
    setParsedValue(undefined);
    setHasParsed(false);
    setStatus({
      tone: "idle",
      title: "Cleared.",
      detail: "Paste JSON to render an interactive collapsible tree.",
    });
  };

  const serializedForCopy = hasParsed ? JSON.stringify(parsedValue, null, 2) : "";

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="View Tree"
        onPrimaryAction={() => renderTree(input)}
        onLoadExample={handleLoadExample}
        onClear={handleClear}
        copyText={serializedForCopy}
        copyLabel="Copy Formatted JSON"
      />

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id="json-viewer-input"
          label="JSON Input"
          value={input}
          onChange={setInput}
          placeholder={placeholder}
        />

        {hasParsed ? (
          <JsonTreeView data={parsedValue} />
        ) : (
          <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col overflow-hidden min-h-[300px] sm:min-h-[360px]">
            <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]">
                Interactive JSON Tree
              </span>
            </div>
            <div className="flex-1 flex items-center justify-center p-8 text-center text-sm text-[#687A89] dark:text-[#9BB0C2]">
              Paste JSON on the left and click <strong>View Tree</strong> (or{" "}
              <strong>Load Example</strong>) to inspect nested objects, arrays, and types.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
