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
      <div className="mb-10 p-5 sm:p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-[#77746D]" />
            </div>
            <input
              type="text"
              placeholder="Search tools by name, category, or use case..."
              aria-label="Search AI tools"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-10 py-2.5 border border-[#E7E3DB] dark:border-[#2B2924] rounded-[4px] bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] placeholder-[#77746D] focus:outline-hidden focus:border-[#C87550] transition-colors text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#77746D] hover:text-[#252522] dark:hover:text-[#F2EFE9] cursor-pointer"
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
              className={`px-3.5 py-2 rounded-[4px] font-heading text-xs font-semibold border transition-colors cursor-pointer ${
                featuredOnly
                  ? "bg-[#C87550] border-[#C87550] text-white"
                  : "bg-[#F8F7F3] dark:bg-[#141412] border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
              }`}
            >
              Featured Picks Only
            </button>
            <span className="font-heading text-xs font-semibold text-[#5E5B54] dark:text-[#B5B1A8]">
              {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E7E3DB] dark:border-[#2B2924]">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => setActiveCategory(cat.label)}
              className={`px-3.5 py-1.5 rounded-[4px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === cat.label
                  ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                  : "bg-[#F8F7F3] dark:bg-[#141412] text-[#5E5B54] dark:text-[#B5B1A8] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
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
              className="ml-auto font-heading text-xs font-semibold text-[#C87550] hover:underline cursor-pointer"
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
        <div className="text-center py-16 px-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
          <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
            Empty Result
          </span>
          <p className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] mb-1">
            No matching AI tools found
          </p>
          <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] mb-5 max-w-md mx-auto">
            Try clearing your keyword search or switching back to all tool categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
              setFeaturedOnly(false);
            }}
            className="px-4 py-2 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors cursor-pointer"
          >
            Show All {aiTools.length} Tools
          </button>
        </div>
      )}
    </div>
  );
}
