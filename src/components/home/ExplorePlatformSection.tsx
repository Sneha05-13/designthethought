import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Sparkles, Wrench } from "lucide-react";

export default function ExplorePlatformSection() {
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight">
            One place to explore, learn and create.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#64748B] dark:text-slate-400">
            Everything you need to take an idea a little further.
          </p>
        </div>

        {/* Asymmetric 4-Card Bento Grid (Each Card Distinct in Accent, Motif & Structure) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 1. TOOLS (Blue — 7 cols) */}
          <Link
            href="/developer-tools"
            className="lg:col-span-7 group rounded-3xl bg-[#E8F2FF] dark:bg-blue-950/40 border border-[#3478D4]/20 dark:border-blue-800/50 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#3478D4]/10"
          >
            <div className="max-w-sm">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 text-[#3478D4] flex items-center justify-center shadow-2xs mb-5">
                <Wrench className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#172033] dark:text-white mb-2">
                Tools
              </h3>
              <p className="text-sm sm:text-base text-[#2563B0] dark:text-blue-200 leading-relaxed mb-5">
                Useful tools that make everyday digital work easier.
              </p>
              <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#2563B0] dark:text-blue-300 group-hover:gap-3 transition-all">
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Distinct Mini Utility Strip Visual */}
            <div className="w-full sm:w-52 shrink-0 rounded-2xl bg-white/95 dark:bg-slate-900 border border-[#3478D4]/15 p-4 space-y-2 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#2563B0] dark:text-blue-300 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span>31 Browser Tools</span>
                <span>Offline</span>
              </div>
              {["JSON Formatter", "CSS Gradient", "SQL Validator"].map((item) => (
                <div
                  key={item}
                  className="px-2.5 py-1.5 rounded-lg bg-[#E8F2FF]/70 dark:bg-slate-800 text-xs font-medium text-[#172033] dark:text-slate-200 flex items-center justify-between"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3478D4]" />
                </div>
              ))}
            </div>
          </Link>

          {/* 2. LEARN (Mint — 5 cols) */}
          <Link
            href="/build-and-code"
            className="lg:col-span-5 group rounded-3xl bg-[#E5F7EF] dark:bg-emerald-950/35 border border-[#32966B]/20 dark:border-emerald-800/50 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#32966B]/10"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 text-[#32966B] flex items-center justify-center shadow-2xs">
                  <BookOpen className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900 text-[#1F7550] dark:text-emerald-300 text-[11px] font-heading font-semibold">
                  Guides &amp; Code
                </span>
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#172033] dark:text-white mb-2">
                Learn
              </h3>
              <p className="text-sm sm:text-base text-[#1F7550] dark:text-emerald-200 leading-relaxed mb-6">
                Practical guides and tutorials to help you understand and build.
              </p>
            </div>

            <div className="pt-4 border-t border-[#32966B]/15 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#1F7550] dark:text-emerald-300 group-hover:gap-3 transition-all">
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-[#1F7550]/80 dark:text-emerald-400">
                Web · Python · AI
              </span>
            </div>
          </Link>

          {/* 3. PRODUCTS (Lavender — 5 cols) */}
          <Link
            href="/#featured-products"
            className="lg:col-span-5 group rounded-3xl bg-[#F2EAFE] dark:bg-purple-950/35 border border-[#9665C9]/20 dark:border-purple-800/50 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#9665C9]/10"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 text-[#9665C9] flex items-center justify-center shadow-2xs">
                  <Layers className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex -space-x-2" aria-hidden="true">
                  <span className="w-6 h-6 rounded-lg bg-white border border-[#9665C9]/30" />
                  <span className="w-6 h-6 rounded-lg bg-[#9665C9]/20 border border-[#9665C9]/30" />
                </div>
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#172033] dark:text-white mb-2">
                Products
              </h3>
              <p className="text-sm sm:text-base text-[#7443A8] dark:text-purple-200 leading-relaxed mb-6">
                Ready-to-use templates and resources for your next project.
              </p>
            </div>

            <div className="pt-4 border-t border-[#9665C9]/15 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#7443A8] dark:text-purple-300 group-hover:gap-3 transition-all">
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-[#7443A8]/80 dark:text-purple-400">
                Starters &amp; Kits
              </span>
            </div>
          </Link>

          {/* 4. AI & DESIGN (Peach — 7 cols) */}
          <Link
            href="/ai-hub"
            className="lg:col-span-7 group rounded-3xl bg-[#FFF0E5] dark:bg-orange-950/35 border border-[#E28B4D]/25 dark:border-orange-800/50 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E28B4D]/10"
          >
            <div className="max-w-sm">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 text-[#E28B4D] flex items-center justify-center shadow-2xs mb-5">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#172033] dark:text-white mb-2">
                AI &amp; Design
              </h3>
              <p className="text-sm sm:text-base text-[#A8561C] dark:text-orange-200 leading-relaxed mb-5">
                Explore AI tools, creative workflows and emerging possibilities.
              </p>
              <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#A8561C] dark:text-orange-300 group-hover:gap-3 transition-all">
                <span>Explore Resources</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Distinct Mini AI & Design Directory Preview */}
            <div className="w-full sm:w-56 shrink-0 rounded-2xl bg-white/95 dark:bg-slate-900 border border-[#E28B4D]/20 p-4 space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#A8561C] dark:text-orange-300 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span>AI &amp; Design Studio</span>
                <span>Curated</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["ChatGPT", "Claude", "Canva AI", "Cursor"].map((tool) => (
                  <div
                    key={tool}
                    className="px-2.5 py-2 rounded-lg bg-[#FFF0E5]/80 dark:bg-slate-800 text-[11px] font-semibold text-[#172033] dark:text-slate-200 text-center"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
