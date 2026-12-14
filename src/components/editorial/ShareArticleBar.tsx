"use client";

import React, { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface ShareArticleBarProps {
  shareUrl: string;
  title: string;
}

export default function ShareArticleBar({ shareUrl, title }: ShareArticleBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#687A89] mr-1">
        Share Story:
      </span>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
      >
        X / Twitter
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#527D9D]" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
