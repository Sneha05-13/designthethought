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
      <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-1">
              {eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {heading}
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full h-11 pl-10 pr-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200/80 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400"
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
                className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400"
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
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 dtt-card flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 font-semibold">
                    {item.topic}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 leading-snug mb-2 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.68] line-clamp-3 mb-5">
                  {item.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {item.meta}
                </span>
                <span className="font-heading font-semibold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 transition-colors">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            No matching resources found for your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-xs font-semibold cursor-pointer shadow-sm shadow-blue-600/20"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
