"use client";

import React from "react";

interface CodePanelProps {
  id: string;
  label: string;
  value: string;
  onChange?: (next: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  rows?: number;
  headerRight?: React.ReactNode;
}

export default function CodePanel({
  id,
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
  rows = 15,
  headerRight,
}: CodePanelProps) {
  const lineCount = value.length === 0 ? 0 : value.split(/\r\n|\r|\n/).length;
  const charCount = value.length;

  return (
    <div className="flex flex-col rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]"
        >
          {label}
        </label>
        <div className="flex items-center gap-3 text-[11px] font-mono text-[#687A89] dark:text-[#9BB0C2]">
          <span>{lineCount} lines</span>
          <span>·</span>
          <span>{charCount} chars</span>
          {headerRight}
        </div>
      </div>

      <textarea
        id={id}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        readOnly={readOnly}
        placeholder={placeholder}
        rows={rows}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className={`w-full flex-1 min-h-[300px] sm:min-h-[360px] p-4 font-mono text-[13px] leading-[1.6] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/55 dark:placeholder:text-[#9BB0C2]/45 resize-y border-0 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#527D9D] ${
          readOnly ? "cursor-text" : ""
        }`}
      />
    </div>
  );
}
