import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full text-center bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-8 sm:p-12">
          
          <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-semibold text-[#C87550] mb-3 inline-block">
            404 · Page Not Found
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight mb-4">
            Story or Resource Not Found
          </h1>

          <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] mb-8 max-w-md mx-auto">
            The article or directory entry you requested does not exist, has been archived, or was relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] text-sm font-heading font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/ai-hub"
              className="w-full sm:w-auto px-6 py-3 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] text-sm font-heading font-semibold hover:border-[#C87550] transition-colors"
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
