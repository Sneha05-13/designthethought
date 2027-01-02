import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ToolIcon from "@/components/developer-tools/ToolIcon";
import { developerTools, getToolHref } from "@/data/developerTools";

const FEATURED_TOOL_SLUGS = [
  "json-formatter",
  "css-gradient-generator",
  "color-palette-generator",
  "html-boilerplate-generator",
  "regex-tester",
  "json-to-csv",
] as const;

export default function PopularToolsSection() {
  const popularTools = FEATURED_TOOL_SLUGS.map((slug) =>
    developerTools.find((t) => t.slug === slug)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section className="w-full bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E8F2FF] dark:bg-blue-950/60 text-[#2563B0] dark:text-blue-300 text-xs font-heading font-semibold mb-3">
              Developer Utilities
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight">
              Small tools. Big time savers.
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#64748B] dark:text-slate-400">
              Useful utilities for your everyday development workflow.
            </p>
          </div>

          <Link
            href="/developer-tools"
            className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#2563B0] dark:text-blue-400 hover:underline shrink-0"
          >
            <span>Explore All Tools &rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTools.map((tool) => (
            <Link
              key={tool.slug}
              href={getToolHref(tool)}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3478D4]/50 hover:shadow-lg hover:shadow-[#3478D4]/10"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#E8F2FF] dark:bg-blue-950/60 text-[#3478D4] dark:text-blue-400 flex items-center justify-center group-hover:bg-[#3478D4] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E8F2FF] dark:bg-blue-950/60 text-[#2563B0] dark:text-blue-300 text-[11px] font-heading font-semibold">
                    {tool.category}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#172033] dark:text-white group-hover:text-[#2563B0] dark:group-hover:text-blue-400 mb-2 transition-colors">
                  {tool.name}
                </h3>

                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.68] line-clamp-2 mb-6">
                  {tool.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-heading font-bold text-[#2563B0] dark:text-blue-400">
                <span>Open Tool</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
