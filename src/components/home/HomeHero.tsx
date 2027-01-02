import React from "react";
import Link from "next/link";
import { ArrowRight, Braces, Code2, Palette, Sparkles, Check } from "lucide-react";

const paletteSwatches = [
  { name: "Tools", hex: "#3478D4", bg: "bg-[#E8F2FF]", dot: "bg-[#3478D4]", text: "text-[#2563B0]" },
  { name: "Learn", hex: "#32966B", bg: "bg-[#E5F7EF]", dot: "bg-[#32966B]", text: "text-[#1F7550]" },
  { name: "Products", hex: "#9665C9", bg: "bg-[#F2EAFE]", dot: "bg-[#9665C9]", text: "text-[#7443A8]" },
  { name: "AI & Craft", hex: "#E28B4D", bg: "bg-[#FFF0E5]", dot: "bg-[#E28B4D]", text: "text-[#A8561C]" },
];

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-slate-950 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800">
      {/* Subtle Ambient Multi-Hue Studio Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-[#E8F2FF]/80 via-[#F2EAFE]/55 to-[#FFF0E5]/50 blur-3xl dark:from-blue-950/35 dark:via-purple-950/20 dark:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[260px] w-[360px] rounded-full bg-[#E5F7EF]/45 blur-3xl dark:bg-emerald-950/15"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Headline & CTAs */}
        <div className="lg:col-span-6 text-left">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-6">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#3478D4]" />
              <span className="w-2 h-2 rounded-full bg-[#32966B]" />
              <span className="w-2 h-2 rounded-full bg-[#9665C9]" />
              <span className="w-2 h-2 rounded-full bg-[#E28B4D]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#172033] dark:text-slate-200">
              AI · CODE · CRAFT
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#172033] dark:text-white mb-5">
            Turn Your Ideas{" "}
            <span className="whitespace-nowrap">Into Things</span>{" "}
            <span className="relative inline-block text-[#2563B0] dark:text-blue-400">
              That Work.
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-1 w-full h-2 rounded-full bg-[#E8F2FF] dark:bg-blue-950/80 -z-10"
              />
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-[1.7] max-w-xl mb-8">
            Discover useful tools, creative resources and practical guides to design,
            build and explore what&apos;s possible with technology.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <Link
              href="/developer-tools"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#3478D4] hover:bg-[#2563B0] text-white font-heading text-sm font-semibold shadow-sm shadow-[#3478D4]/25 transition-all"
            >
              <span>Explore Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/build-and-code"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#32966B]/60 hover:text-[#1F7550] dark:hover:text-emerald-400 text-[#172033] dark:text-white font-heading text-sm font-semibold transition-all"
            >
              <span>Start Learning</span>
            </Link>
          </div>

          <p className="text-xs font-medium text-[#64748B] dark:text-slate-400 flex flex-wrap items-center gap-2">
            <span className="font-heading font-semibold text-[#172033] dark:text-slate-200">
              From rough idea to working design.
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <span>Free browser utilities, honest AI guides &amp; open learning notes</span>
          </p>
        </div>

        {/* Right Column: Custom Interactive Creative Workspace Visual */}
        <div className="lg:col-span-6 relative">
          {/* Decorative Dotted Matrix Background */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-5 -right-5 w-40 h-40 rounded-3xl border border-dashed border-[#3478D4]/25 dark:border-blue-800/40 -z-0"
          />

          <div className="relative rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/90 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(23,32,51,0.16)]">
            {/* Workspace Top Chrome */}
            <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E28B4D]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#32966B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3478D4]" />
                <span className="ml-2 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                  studio / design-the-thought
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 font-mono text-[10px] font-semibold">
                Workspace Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              {/* Code / Editor Visual */}
              <div className="sm:col-span-7 rounded-2xl bg-[#172033] text-slate-100 p-4 border border-slate-800 font-mono text-[11px] leading-relaxed">
                <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2.5 mb-2.5 border-b border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-slate-200 font-semibold">
                    <Code2 className="w-3.5 h-3.5 text-[#3478D4]" aria-hidden="true" />
                    workflow.ts
                  </span>
                  <span>Ready</span>
                </div>
                <div className="space-y-1 overflow-hidden">
                  <p><span className="text-slate-500 mr-2">1</span><span className="text-sky-300">const</span> project = {"{"}</p>
                  <p><span className="text-slate-500 mr-2">2</span>  idea: <span className="text-emerald-300">&quot;Rough sketch&quot;</span>,</p>
                  <p><span className="text-slate-500 mr-2">3</span>  tools: [<span className="text-amber-300">&quot;JSON&quot;</span>, <span className="text-amber-300">&quot;CSS&quot;</span>],</p>
                  <p><span className="text-slate-500 mr-2">4</span>  shipped: <span className="text-purple-300">true</span></p>
                  <p><span className="text-slate-500 mr-2">5</span>{"}"};</p>
                </div>
              </div>

              {/* Small Developer Tool Preview Card */}
              <div className="sm:col-span-5 rounded-2xl bg-[#E8F2FF] dark:bg-blue-950/50 border border-[#3478D4]/25 dark:border-blue-800/60 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 text-[#3478D4] flex items-center justify-center shadow-2xs">
                      <Braces className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-900 text-[#2563B0] dark:text-blue-300 text-[10px] font-semibold">
                      <Check className="w-3 h-3" aria-hidden="true" /> Valid
                    </span>
                  </div>
                  <p className="font-heading text-xs font-bold text-[#172033] dark:text-white">
                    JSON Formatter
                  </p>
                  <p className="text-[11px] text-[#2563B0] dark:text-blue-300 mt-0.5">
                    Client-side · 0ms upload
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#3478D4]/15 font-mono text-[10px] text-[#2563B0] dark:text-blue-300">
                  {`{ "formatted": true }`}
                </div>
              </div>

              {/* Color Palette Preview */}
              <div className="sm:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#172033] dark:text-white">
                    <Palette className="w-3.5 h-3.5 text-[#9665C9]" aria-hidden="true" />
                    Palette System
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B]">WCAG Ready</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {paletteSwatches.map((swatch) => (
                    <div key={swatch.name} className="space-y-1">
                      <div className={`h-8 rounded-lg ${swatch.bg} border border-black/5 flex items-center justify-center`}>
                        <span className={`w-3 h-3 rounded-full ${swatch.dot}`} />
                      </div>
                      <span className="block font-mono text-[9px] text-[#64748B] dark:text-slate-400 truncate">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Small Creative Design & AI Craft Card */}
              <div className="sm:col-span-6 rounded-2xl bg-[#FFF0E5] dark:bg-orange-950/35 border border-[#E28B4D]/25 dark:border-orange-800/50 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#A8561C] dark:text-orange-300">
                    <Sparkles className="w-3.5 h-3.5 text-[#E28B4D]" aria-hidden="true" />
                    Creative AI &amp; UI Craft
                  </span>
                </div>
                <p className="text-[11px] text-[#172033]/85 dark:text-slate-300 leading-relaxed mb-3">
                  Combine prompt guides, component craft, and layout systems in one flow.
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-900 text-[#A8561C] dark:text-orange-300 text-[10px] font-semibold">
                    AI Hub
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F2EAFE] dark:bg-purple-950/60 text-[#7443A8] dark:text-purple-300 text-[10px] font-semibold">
                    Templates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
