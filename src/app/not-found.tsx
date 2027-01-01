import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />

      <main className="flex-1 w-full flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2563EB] dark:text-blue-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            404 · Page Not Found
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-4">
            Story or Resource Not Found
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-400 leading-[1.7] mb-8 max-w-md mx-auto">
            The article or directory entry you requested does not exist, has been archived, or was relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#2563EB] text-white dark:text-slate-900 text-sm font-heading font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/ai-hub"
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-heading font-semibold hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              Explore AI Hub
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
