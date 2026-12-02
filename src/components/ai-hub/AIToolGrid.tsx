"use client";

import { useState } from "react";
import { aiTools } from "@/data/aiTools";
import AIToolCard from "@/components/ai-hub/AIToolCard";
import { Search } from "lucide-react";

const CATEGORIES = ["All", "Writing", "Design", "Image", "Video", "Coding", "Productivity", "Marketing", "Education"];

export default function AIToolGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTools = aiTools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="mb-10 space-y-5">
        <div className="relative max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-[#77746D]" />
          </div>
          <input
            type="text"
            placeholder="Search AI tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full pl-11 pr-4 py-3 border border-[#E7E3DB] dark:border-[#2B2924] rounded-[4px] bg-[#FFFFFF] dark:bg-[#1B1A17] text-[#252522] dark:text-[#F2EFE9] placeholder-[#77746D] focus:outline-hidden focus:border-[#C87550] transition-colors text-sm sm:text-base"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-1.5 rounded-[4px] font-heading text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === category
                  ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                  : "bg-[#FFFFFF] dark:bg-[#1B1A17] text-[#77746D] dark:text-[#A6A299] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <AIToolCard key={tool.slug} {...tool} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
          <p className="text-base text-[#77746D] dark:text-[#A6A299]">No tools found matching your search.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="mt-3 font-heading text-xs text-[#C87550] font-medium hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
