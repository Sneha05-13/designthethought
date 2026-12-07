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
      <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-[#7C8191]" />
            </div>
            <input
              type="text"
              placeholder="Search tools by name, category, or use case..."
              aria-label="Search AI tools"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-10 py-2.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF] transition-colors text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#7C8191] hover:text-[#161822] dark:hover:text-[#F5F6FA] cursor-pointer"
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
              className={`px-4 py-2 rounded-full font-heading text-xs font-bold border transition-colors cursor-pointer ${
                featuredOnly
                  ? "bg-[#2B4EFF] border-[#2B4EFF] text-white"
                  : "bg-[#F7F8FA] dark:bg-[#0E1016] border-[#DFE3EE] dark:border-[#252A3B] text-[#5E6270] dark:text-[#A9AEBE] hover:border-[#2B4EFF] hover:text-[#161822] dark:hover:text-[#F5F6FA]"
              }`}
            >
              Featured Picks Only
            </button>
            <span className="font-mono text-xs font-semibold text-[#5E6270] dark:text-[#A9AEBE]">
              {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B]">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => setActiveCategory(cat.label)}
              className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === cat.label
                  ? "bg-[#161822] dark:bg-[#F5F6FA] text-[#F7F8FA] dark:text-[#161822]"
                  : "bg-[#F7F8FA] dark:bg-[#0E1016] text-[#5E6270] dark:text-[#A9AEBE] border border-[#DFE3EE] dark:border-[#252A3B] hover:border-[#2B4EFF] hover:text-[#161822] dark:hover:text-[#F5F6FA]"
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
              className="ml-auto font-heading text-xs font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] hover:underline cursor-pointer"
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
        <div className="text-center py-16 px-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#2B4EFF] font-semibold block mb-2">
            Empty Result
          </span>
          <p className="font-heading text-lg font-bold text-[#161822] dark:text-[#F5F6FA] mb-1">
            No matching AI tools found
          </p>
          <p className="text-sm text-[#5E6270] dark:text-[#A9AEBE] mb-5 max-w-md mx-auto">
            Try clearing your keyword search or switching back to all tool categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
              setFeaturedOnly(false);
            }}
            className="px-5 py-2.5 rounded-full bg-[#161822] dark:bg-[#2B4EFF] text-white font-heading text-xs font-bold hover:bg-[#2B4EFF] transition-colors cursor-pointer"
          >
            Show All {aiTools.length} Tools
          </button>
        </div>
      )}
    </div>
  );
}
