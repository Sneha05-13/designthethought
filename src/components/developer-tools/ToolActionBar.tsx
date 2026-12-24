"use client";

import React, { useState } from "react";
import { Check, Copy, Download, RotateCcw, Sparkles } from "lucide-react";

interface ToolActionBarProps {
  primaryLabel: string;
  onPrimaryAction: () => void;
  onLoadExample: () => void;
  onClear: () => void;
  copyText?: string;
  copyLabel?: string;
  downloadContent?: string;
  downloadFilename?: string;
  downloadMimeType?: string;
  children?: React.ReactNode;
}

export default function ToolActionBar({
  primaryLabel,
  onPrimaryAction,
  onLoadExample,
  onClear,
  copyText = "",
  copyLabel = "Copy Output",
  downloadContent,
  downloadFilename,
  downloadMimeType = "text/plain;charset=utf-8",
  children,
}: ToolActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(copyText);
      } else {
        const helper = document.createElement("textarea");
        helper.value = copyText;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!downloadContent || !downloadFilename) return;
    const blob = new Blob([downloadContent], { type: downloadMimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onPrimaryAction}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs sm:text-[13px] font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors cursor-pointer"
        >
          <span>{primaryLabel}</span>
        </button>

        <button
          type="button"
          onClick={onLoadExample}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
          <span>Load Example</span>
        </button>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2] hover:border-[#A9CCE5] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Clear</span>
        </button>

        {children}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {copyText.length > 0 && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#527D9D] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        )}

        {downloadContent && downloadFilename && (
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#527D9D] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
            <span>Download</span>
          </button>
        )}
      </div>
    </div>
  );
}
