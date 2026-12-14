"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AITool } from "@/data/aiTools";
import type { AIBasicTopic } from "@/data/aiBasics";
import type { Guide } from "@/data/guides";

interface HomeAIExplorerProps {
  tools: AITool[];
  basics: AIBasicTopic[];
  guides: Guide[];
}

type ExplorerTab = "tools" | "basics" | "guides";

export default function HomeAIExplorer({ tools, basics, guides }: HomeAIExplorerProps) {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("tools");
  const [toolFilter, setToolFilter] = useState<string>("All");

  const toolCategories = useMemo(() => {
    const unique = Array.from(new Set(tools.map((t) => t.category)));
    return ["All", ...unique];
  }, [tools]);

  const visibleTools = useMemo(() => {
    if (toolFilter === "All") return tools.slice(0, 6);
    return tools.filter((t) => t.category === toolFilter).slice(0, 6);
  }, [tools, toolFilter]);

  const spotlightTool = tools.find((t) => t.featured) || tools[0];

  return (
    <div className="space-y-8">
      {/* Category & Mode Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#DCE8F1] dark:border-[#2C2B26]">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="AI Hub workspace preview">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tools"}
            onClick={() => setActiveTab("tools")}
            className={`px-4 py-2 font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors cursor-pointer ${
              activeTab === "tools"
                ? "bg-[#283D50] dark:bg-[#F4F9FD] text-[#F4F9FD] dark:text-[#283D50]"
                : "bg-[#F4F9FD] dark:bg-[#0F1821] text-[#77746D] dark:text-[#A6A39B] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#283D50] hover:text-[#283D50] dark:hover:text-[#F4F9FD]"
            }`}
          >
            AI Tools ({tools.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "basics"}
            onClick={() => setActiveTab("basics")}
            className={`px-4 py-2 font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors cursor-pointer ${
              activeTab === "basics"
                ? "bg-[#283D50] dark:bg-[#F4F9FD] text-[#F4F9FD] dark:text-[#283D50]"
                : "bg-[#F4F9FD] dark:bg-[#0F1821] text-[#77746D] dark:text-[#A6A39B] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#283D50] hover:text-[#283D50] dark:hover:text-[#F4F9FD]"
            }`}
          >
            AI Explained ({basics.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "guides"}
            onClick={() => setActiveTab("guides")}
            className={`px-4 py-2 font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors cursor-pointer ${
              activeTab === "guides"
                ? "bg-[#283D50] dark:bg-[#F4F9FD] text-[#F4F9FD] dark:text-[#283D50]"
                : "bg-[#F4F9FD] dark:bg-[#0F1821] text-[#77746D] dark:text-[#A6A39B] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#283D50] hover:text-[#283D50] dark:hover:text-[#F4F9FD]"
            }`}
          >
            Workflows ({guides.length})
          </button>
        </div>

        {activeTab === "tools" && (
          <div className="flex flex-wrap items-center gap-1.5">
            {toolCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setToolFilter(cat)}
                className={`px-3 py-1.5 font-heading text-xs font-semibold transition-colors cursor-pointer ${
                  toolFilter === cat
                    ? "bg-[#527D9D] text-white"
                    : "text-[#77746D] dark:text-[#A6A39B] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#527D9D] hover:text-[#283D50] dark:hover:text-[#F4F9FD]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Selective High-Contrast Editorial Highlight */}
        <div className="lg:col-span-4 space-y-6">
          {spotlightTool && (
            <div className="bg-[#283D50] dark:bg-[#0F1821] border border-[#283D50] dark:border-[#2C2B26] p-7 text-[#F4F9FD]">
              <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#527D9D] block mb-2">
                Featured Tool · {spotlightTool.category}
              </span>
              <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#F4F9FD] mb-3">
                {spotlightTool.name}
              </h3>
              <p className="text-sm text-[#DEDAD0] leading-[1.7] mb-5">
                {spotlightTool.whyUseful}
              </p>
              <div className="pt-4 border-t border-[#3B3A35] flex items-center justify-between text-xs">
                <span className="font-heading font-semibold text-[#A1A285]">
                  {spotlightTool.pricing}
                </span>
                <Link
                  href={`/ai-hub/tools/${spotlightTool.slug}`}
                  className="font-heading font-bold text-[#F4F9FD] hover:text-[#527D9D] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Read Review</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          <div className="p-6 bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#2C2B26]">
            <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#527D9D] block mb-2">
              Quick Navigation
            </span>
            <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.65] mb-4">
              Explore full feature breakdowns, real experiment logs, and step-by-step AI workflows.
            </p>
            <div className="flex flex-col gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold">
              <Link
                href="/ai-hub/tools"
                className="text-[#283D50] dark:text-[#F4F9FD] hover:text-[#527D9D] transition-colors inline-flex items-center justify-between py-1.5 border-b border-[#DCE8F1] dark:border-[#2C2B26]"
              >
                <span>All {tools.length} Evaluated Tools</span>
                <span>&rarr;</span>
              </Link>
              <Link
                href="/ai-hub/experiences"
                className="text-[#283D50] dark:text-[#F4F9FD] hover:text-[#527D9D] transition-colors inline-flex items-center justify-between py-1.5"
              >
                <span>Hands-On AI Experiments</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Text-First Dynamic Grid / Index */}
        <div className="lg:col-span-8">
          {activeTab === "tools" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleTools.map((tool, index) => (
                <Link
                  key={tool.slug}
                  href={`/ai-hub/tools/${tool.slug}`}
                  className="group bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#527D9D] p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#527D9D]">
                        0{index + 1} · {tool.category}
                      </span>
                      <span className="font-heading text-xs font-semibold text-[#527D9D]">
                        {tool.pricing}
                      </span>
                    </div>
                    <h4 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#F4F9FD] group-hover:text-[#527D9D] transition-colors mb-2">
                      {tool.name}
                    </h4>
                    <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.65] line-clamp-2 mb-4">
                      {tool.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE8F1] dark:border-[#2C2B26] flex items-center justify-between text-xs">
                    <span className="text-[#77746D] dark:text-[#A6A39B] truncate max-w-[190px]">
                      Best for: {tool.bestFor.split(",")[0]}
                    </span>
                    <span className="font-heading font-bold text-[#283D50] dark:text-[#F4F9FD] group-hover:text-[#527D9D] inline-flex items-center gap-1">
                      Review <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "basics" && (
            <div className="border-t border-[#283D50] dark:border-[#2C2B26] divide-y divide-[#DCE8F1] dark:divide-[#2C2B26]">
              {basics.slice(0, 6).map((topic, idx) => (
                <Link
                  key={topic.slug}
                  href={`/ai-hub/basics/${topic.slug}`}
                  className="group flex items-start justify-between gap-4 py-4 px-2 hover:bg-[#F4F9FD] dark:hover:bg-[#0F1821] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-heading text-sm font-bold text-[#527D9D] pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-heading text-[19px] font-bold text-[#283D50] dark:text-[#F4F9FD] group-hover:text-[#527D9D] group-hover:underline underline-offset-4 transition-colors">
                        {topic.title}
                      </h4>
                      <p className="text-sm text-[#77746D] dark:text-[#A6A39B] line-clamp-1 mt-1">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                  <span className="font-heading text-xs font-semibold text-[#527D9D] shrink-0 pt-1.5">
                    {topic.readTime} &rarr;
                  </span>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "guides" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {guides.map((guide, idx) => (
                <Link
                  key={guide.slug}
                  href={`/ai-hub/guides/${guide.slug}`}
                  className="group bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#2C2B26] hover:border-[#527D9D] p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#527D9D]">
                        0{idx + 1} · {guide.category}
                      </span>
                      <span className="font-heading text-xs text-[#77746D] dark:text-[#A6A39B]">
                        {guide.readTime}
                      </span>
                    </div>
                    <h4 className="font-heading text-[19px] font-bold text-[#283D50] dark:text-[#F4F9FD] group-hover:text-[#527D9D] transition-colors mb-2 leading-snug">
                      {guide.title}
                    </h4>
                    <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.65] line-clamp-2">
                      {guide.description}
                    </p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-[#DCE8F1] dark:border-[#2C2B26] font-heading text-xs font-bold text-[#283D50] dark:text-[#F4F9FD] group-hover:text-[#527D9D] inline-flex items-center gap-1">
                    Read workflow <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
