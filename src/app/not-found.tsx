import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full text-center">
          
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-3 inline-block">
            Status 404 • Missing Dispatch
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-neutral-950 dark:text-neutral-50 tracking-tight mb-4">
            Story or Resource Not Found
          </h1>

          <p className="font-serif italic text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8 max-w-md mx-auto">
            The dispatch or directory entry you requested does not exist, has been archived, or was relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/ai-hub"
              className="w-full sm:w-auto px-6 py-3 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#0E111A] text-neutral-900 dark:text-neutral-100 text-xs font-mono uppercase tracking-wider font-semibold hover:border-neutral-950 dark:hover:border-neutral-300 transition-colors"
            >
              Explore AI Hub Directory
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
