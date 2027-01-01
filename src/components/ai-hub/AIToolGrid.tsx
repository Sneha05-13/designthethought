"use client";

import { useState, useMemo } from "react";
import { aiTools } from "@/data/aiTools";
import AIToolCard from "@/components/ai-hub/AIToolCard";
import { Search, X } from "lucide-react";

export default function AIToolGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    aiTools.forEach((tool) => {
      counts.set(tool.category, (counts.get(tool.category) || 0) + 1);
    });
    return [
      { label: "All", count: aiTools.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, []);

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return aiTools.filter((tool) => {
      const matchesSearch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q);

      const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
      const matchesFeatured = !featuredOnly || Boolean(tool.featured);

      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [search, activeCategory, featuredOnly]);

  const hasActiveFilters = search.trim() !== "" || activeCategory !== "All" || featuredOnly;

  return (
    <div>
      {/* Discovery Filter Bar */}
      <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search tools by name, category, or use case..."
              aria-label="Search AI tools"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              aria-pressed={featuredOnly}
              className={`px-4 py-2 rounded-full font-heading text-xs font-semibold border transition-all cursor-pointer ${
                featuredOnly
                  ? "bg-[#2563EB] border-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                  : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400"
              }`}
            >
              Featured Picks Only
            </button>
            <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200/80 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => setActiveCategory(cat.label)}
              className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.label
                  ? "bg-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setFeaturedOnly(false);
              }}
              className="ml-auto font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <AIToolCard key={tool.slug} {...tool} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-xs font-semibold text-[#2563EB] dark:text-blue-300 mb-3">
            No Matches
          </span>
          <p className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1">
            No matching AI tools found
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 max-w-md mx-auto">
            Try clearing your keyword search or switching back to all tool categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
              setFeaturedOnly(false);
            }}
            className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-xs font-semibold shadow-sm shadow-blue-600/20 transition-colors cursor-pointer"
          >
            Show All {aiTools.length} Tools
          </button>
        </div>
      )}
    </div>
  );
}
