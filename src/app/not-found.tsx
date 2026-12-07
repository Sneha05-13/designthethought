import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <Navbar />

      <main className="flex-1 w-full flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full text-center rounded-[28px] bg-[#D4DBE6] dark:bg-[#111622] border border-[#BDC7D8] dark:border-[#242C40] p-8 sm:p-12 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.16)]">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
            404 · Page Not Found
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight mb-4">
            Story or Resource Not Found
          </h1>

          <p className="text-base text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] mb-8 max-w-md mx-auto">
            The article or directory entry you requested does not exist, has been archived, or was relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#161822] dark:bg-[#F5F6FA] text-white dark:text-[#161822] text-sm font-heading font-semibold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/ai-hub"
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-[#161822] dark:text-[#F5F6FA] text-sm font-heading font-semibold hover:border-[#2B4EFF] hover:text-[#2B4EFF] transition-colors"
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
