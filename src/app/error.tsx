"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}

export default function RootSegmentError({ error, retry, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
    } else if (typeof reset === "function") {
      reset();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex items-center justify-center bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 py-16">
      <div className="max-w-lg w-full text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2563EB] dark:text-blue-400 mb-4">
          Temporary Load Error
        </span>

        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Unable to Render This Page
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-[1.7] mb-6">
          Something interrupted loading this view. Try recovering below or reload the page to fetch
          the latest version.
        </p>

        {error.digest && (
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mb-6">
            Error reference: {error.digest}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRetry}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-sm font-heading font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-heading font-semibold hover:border-[#2563EB] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-[#2563EB] dark:text-blue-400 text-sm font-heading font-semibold hover:underline"
          >
            Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
