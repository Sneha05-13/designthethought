"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export interface ToolStatusState {
  tone: "idle" | "success" | "error";
  title: string;
  detail?: string;
  line?: number | null;
  column?: number | null;
  snippet?: string | null;
}

interface StatusBannerProps {
  status: ToolStatusState;
}

export default function StatusBanner({ status }: StatusBannerProps) {
  if (status.tone === "idle") {
    return (
      <div
        role="status"
        className="flex items-start gap-2.5 px-4 py-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2]"
      >
        <Info className="w-4 h-4 text-[#527D9D] dark:text-[#7DAAC9] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <span className="font-semibold text-[#283D50] dark:text-[#EAF2F8]">
            {status.title}
          </span>
          {status.detail && <span className="ml-1.5">{status.detail}</span>}
        </div>
      </div>
    );
  }

  if (status.tone === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-2.5 px-4 py-3 rounded-[6px] border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200"
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <span className="font-heading font-bold">{status.title}</span>
          {status.detail && <p className="mt-0.5 text-xs opacity-90">{status.detail}</p>}
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 px-4 py-3 rounded-[6px] border border-rose-200 dark:border-rose-800/70 bg-rose-50/80 dark:bg-rose-950/30 text-xs sm:text-sm text-rose-900 dark:text-rose-200"
    >
      <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-heading font-bold">{status.title}</span>
          {status.line ? (
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60">
              Line {status.line}
              {status.column ? `, Col ${status.column}` : ""}
            </span>
          ) : null}
        </div>
        {status.detail && <p className="mt-1 text-xs leading-relaxed">{status.detail}</p>}
        {status.snippet && (
          <code className="mt-2 block font-mono text-[11px] px-2.5 py-1.5 rounded bg-white/80 dark:bg-black/30 border border-rose-200 dark:border-rose-800/60 overflow-x-auto whitespace-pre">
            {status.snippet}
          </code>
        )}
      </div>
    </div>
  );
}
