import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <Navbar />

      <main className="flex-1 w-full flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full text-center rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F1FA] dark:bg-[#172837] text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            404 · Page Not Found
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight mb-4">
            Story or Resource Not Found
          </h1>

          <p className="text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-8 max-w-md mx-auto">
            The article or directory entry you requested does not exist, has been archived, or was relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#283D50] dark:bg-[#EAF2F8] text-white dark:text-[#283D50] text-sm font-heading font-semibold hover:bg-[#527D9D] dark:hover:bg-[#527D9D] dark:hover:text-white transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/ai-hub"
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] text-sm font-heading font-semibold hover:border-[#527D9D] hover:text-[#527D9D] transition-colors"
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
