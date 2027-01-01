"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { PlatformResourceItem } from "@/data/platformCatalog";

interface HubResourceExplorerProps {
  items: PlatformResourceItem[];
  categories: readonly string[];
  eyebrow: string;
  heading: string;
  searchPlaceholder: string;
}

export default function HubResourceExplorer({
  items,
  categories,
  eyebrow,
  heading,
  searchPlaceholder,
}: HubResourceExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    categories.forEach((c) => counts.set(c, 0));
    items.forEach((item) => {
      counts.set(item.topic, (counts.get(item.topic) || 0) + 1);
    });
    return counts;
  }, [items, categories]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = selectedCategory === "All" || item.topic === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [items, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Header + Filter Controls */}
      <div className="p-5 sm:p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
              {eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
              {heading}
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-[#687A89] dark:text-[#9BB0C2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full h-10 pl-10 pr-9 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/70 focus:outline-none focus:border-[#527D9D] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#687A89] hover:text-[#283D50] dark:hover:text-[#EAF2F8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#DCE8F1] dark:border-[#24384A]">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-[6px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#283D50] dark:bg-[#527D9D] text-white"
                : "bg-[#F4F9FD] dark:bg-[#0F1821] text-[#687A89] dark:text-[#9BB0C2] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] hover:text-[#283D50] dark:hover:text-[#EAF2F8]"
            }`}
          >
            All ({items.length})
          </button>
          {categories.map((cat) => {
            const count = categoryCounts.get(cat) || 0;
            if (count === 0) return null;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(active ? "All" : cat)}
                className={`px-3.5 py-1.5 rounded-[6px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "bg-[#F4F9FD] dark:bg-[#0F1821] text-[#687A89] dark:text-[#9BB0C2] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] hover:text-[#283D50] dark:hover:text-[#EAF2F8]"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 editorial-card flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-3">
                  <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                    {item.topic}
                  </span>
                  <span>{item.badge}</span>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] leading-snug mb-2 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] line-clamp-3 mb-5">
                  {item.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs">
                <span className="font-mono text-[#687A89] dark:text-[#9BB0C2]">
                  {item.meta}
                </span>
                <span className="font-heading font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1 transition-colors">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-center">
          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] mb-3">
            No matching resources found for your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
