import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Globe, Sparkles } from "lucide-react";

export default function LearningPathsSection() {
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-xs font-heading font-semibold mb-3">
            Guided Tracks
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight">
            Learn something. Build something.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#64748B] dark:text-slate-400">
            Follow practical learning paths that take you from curiosity to your first working project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* PATH 1: Build Your First Website */}
          <Link
            href="/build-and-code"
            className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#32966B]/50 hover:shadow-lg hover:shadow-[#32966B]/10"
          >
            {/* Browser Window Visual Preview */}
            <div className="bg-[#E5F7EF] dark:bg-emerald-950/40 p-5 border-b border-slate-200/70 dark:border-slate-800">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#32966B]/20 shadow-2xs overflow-hidden">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#E28B4D]" />
                    <span className="w-2 h-2 rounded-full bg-[#32966B]" />
                    <span className="w-2 h-2 rounded-full bg-[#3478D4]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#1F7550] dark:text-emerald-300">
                    index.html
                  </span>
                </div>
                <div className="p-3.5 space-y-2.5">
                  <div className="h-3 w-2/3 rounded-full bg-[#172033]/85 dark:bg-slate-200/80" />
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="h-10 rounded-lg bg-[#E5F7EF] dark:bg-emerald-950/60 border border-[#32966B]/20 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-[#32966B]" aria-hidden="true" />
                    </div>
                    <div className="h-10 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                      <span className="font-mono text-[10px] font-semibold text-[#1F7550] dark:text-emerald-300">
                        flex-grid
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-[11px] font-heading font-semibold mb-3">
                  Developing Path · Web Basics
                </span>
                <h3 className="font-heading text-xl font-bold text-[#172033] dark:text-white group-hover:text-[#1F7550] dark:group-hover:text-emerald-400 mb-2 transition-colors">
                  Build Your First Website
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.68] mb-5">
                  Learn HTML, CSS, JavaScript and the basics of creating a website.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-heading font-bold text-[#1F7550] dark:text-emerald-400">
                <span>Explore Starter Resources</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </Link>

          {/* PATH 2: Your Journey Into React */}
          <Link
            href="/my-journey"
            className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#32966B]/50 hover:shadow-lg hover:shadow-[#32966B]/10"
          >
            {/* React-Inspired Component Tree Preview */}
            <div className="bg-[#E5F7EF] dark:bg-emerald-950/40 p-5 border-b border-slate-200/70 dark:border-slate-800">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#32966B]/20 p-4 space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#172033] dark:text-white">
                    <Code2 className="w-3.5 h-3.5 text-[#32966B]" aria-hidden="true" />
                    &lt;App /&gt;
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-[10px] font-semibold">
                    state: ready
                  </span>
                </div>
                <div className="pl-3 border-l-2 border-[#32966B]/30 space-y-2">
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[10px] text-[#64748B] dark:text-slate-300">
                    &lt;Header active=&quot;learn&quot; /&gt;
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#E5F7EF]/80 dark:bg-emerald-950/50 border border-[#32966B]/20 font-mono text-[10px] text-[#1F7550] dark:text-emerald-300">
                    &lt;Card props=&#123;data&#125; /&gt;
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-[11px] font-heading font-semibold mb-3">
                  Developing Path · Build Notes
                </span>
                <h3 className="font-heading text-xl font-bold text-[#172033] dark:text-white group-hover:text-[#1F7550] dark:group-hover:text-emerald-400 mb-2 transition-colors">
                  Your Journey Into React
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.68] mb-5">
                  Understand components, props, state and how to build interactive interfaces.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-heading font-bold text-[#1F7550] dark:text-emerald-400">
                <span>Read Build Logs &amp; Notes</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </Link>

          {/* PATH 3: Build With AI */}
          <Link
            href="/articles/how-to-use-ai-to-learn-python"
            className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#32966B]/50 hover:shadow-lg hover:shadow-[#32966B]/10"
          >
            {/* AI-Assisted Creative Workspace Visual */}
            <div className="bg-[#FFF0E5] dark:bg-orange-950/35 p-5 border-b border-slate-200/70 dark:border-slate-800">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#E28B4D]/25 p-4 space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#A8561C] dark:text-orange-300">
                    <Sparkles className="w-3.5 h-3.5 text-[#E28B4D]" aria-hidden="true" />
                    AI Assistant Flow
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-[10px] font-semibold">
                    Python + Guides
                  </span>
                </div>
                <div className="px-2.5 py-2 rounded-lg bg-[#FFF0E5]/70 dark:bg-slate-800 text-[11px] text-[#172033] dark:text-slate-200 font-medium">
                  &ldquo;Explain loops with a tiny budget tracker example.&rdquo;
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-[#64748B] dark:text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Prompts</span>
                  <span>&rarr;</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Practice</span>
                  <span>&rarr;</span>
                  <span className="px-2 py-0.5 rounded bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300">
                    Working Code
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E5F7EF] dark:bg-emerald-950/60 text-[#1F7550] dark:text-emerald-300 text-[11px] font-heading font-semibold mb-3">
                  Active Guides · AI &amp; Python
                </span>
                <h3 className="font-heading text-xl font-bold text-[#172033] dark:text-white group-hover:text-[#1F7550] dark:group-hover:text-emerald-400 mb-2 transition-colors">
                  Build With AI
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.68] mb-5">
                  Explore AI tools and learn how to use them effectively in real projects.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-heading font-bold text-[#1F7550] dark:text-emerald-400">
                <span>Start Learning With AI</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
