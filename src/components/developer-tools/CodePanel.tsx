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
    <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 overflow-hidden">
      <div className="px-4 py-2.5 bg-blue-50/60 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-slate-900 dark:text-slate-100"
        >
          {label}
        </label>
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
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
        className={`w-full flex-1 min-h-[300px] sm:min-h-[360px] p-4 font-mono text-[13px] leading-[1.6] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-600/55 dark:placeholder:text-slate-500 resize-y border-0 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2563EB] ${
          readOnly ? "cursor-text" : ""
        }`}
      />
    </div>
  );
}
