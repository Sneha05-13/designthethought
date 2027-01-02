import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCtaSection() {
  return (
    <section className="w-full bg-white dark:bg-slate-950 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E8F2FF] via-[#F2EAFE] to-[#E8F2FF] dark:from-slate-900 dark:via-blue-950/40 dark:to-purple-950/35 border border-[#3478D4]/20 dark:border-slate-800 px-6 py-12 sm:px-12 sm:py-16 text-center">
          {/* Subtle Decorative Geometric Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full bg-white/50 dark:bg-blue-500/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-12 w-52 h-52 rounded-full bg-[#9665C9]/15 dark:bg-purple-500/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-6 right-8 w-16 h-16 rounded-2xl border border-white/80 dark:border-slate-700/60 rotate-12"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute bottom-6 left-8 w-12 h-12 rounded-full border border-[#9665C9]/25 dark:border-purple-700/40"
          />

          <div className="relative max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/90 dark:bg-slate-900 text-[#2563B0] dark:text-blue-300 text-xs font-heading font-semibold mb-5 shadow-2xs">
              From Rough Idea to Working Design
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#172033] dark:text-white leading-[1.12] mb-4">
              Have an idea? Let&apos;s make it work.
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed mb-8">
              Find the tools, knowledge and resources to bring your next project to life.
            </p>

            <Link
              href="/tech-articles"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3478D4] hover:bg-[#2563B0] text-white font-heading text-sm font-semibold shadow-sm shadow-[#3478D4]/30 transition-all"
            >
              <span>Explore Design The Thought</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
